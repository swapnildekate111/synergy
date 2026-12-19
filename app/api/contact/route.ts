import { NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import {
  chunkNotionRichText,
  createRateLimiter,
  validateAndSanitizeContact,
} from "@/lib/contact";

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const rateLimiter = createRateLimiter({
  windowMs: RATE_LIMIT_WINDOW_MS,
  maxRequests: MAX_REQUESTS_PER_WINDOW,
});

function getClientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "anonymous"
  );
}

function isConfiguredSecret(value: string | undefined): value is string {
  return Boolean(value && value.trim().length > 0 && !value.includes("YOUR_"));
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);

    if (rateLimiter.isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many inquiries sent. Please wait a minute and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)) },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const validation = validateAndSanitizeContact(body);

    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    if (validation.isHoneypot) {
      console.warn("Honeypot triggered, dropping bot inquiry silently.");
      return NextResponse.json({ success: true, message: "Inquiry received." });
    }

    const { name, email, company, countryName, serviceLabel, overview } =
      validation.data;

    const notionApiKey = process.env.NOTION_API_KEY;
    const notionDatabaseId = process.env.NOTION_DATABASE_ID;

    if (isConfiguredSecret(notionApiKey) && isConfiguredSecret(notionDatabaseId)) {
      const notion = new Client({ auth: notionApiKey });

      await notion.pages.create({
        parent: {
          database_id: notionDatabaseId,
        },
        properties: {
          "Client Name": {
            title: [{ text: { content: name } }],
          },
          "Business Email": {
            email,
          },
          Company: {
            rich_text: [{ text: { content: company || "N/A" } }],
          },
          "Country / Region": {
            rich_text: [{ text: { content: countryName } }],
          },
          "Primary Need": {
            select: {
              name: serviceLabel,
            },
          },
          Status: {
            status: {
              name: "New",
            },
          },
          "Project Overview": {
            rich_text: chunkNotionRichText(overview),
          },
        },
      });

      return NextResponse.json({
        success: true,
        destination: "notion",
        message: "Inquiry saved successfully.",
      });
    }

    if (process.env.NODE_ENV === "production") {
      console.error(
        "Contact API misconfiguration: NOTION_API_KEY or NOTION_DATABASE_ID is not set."
      );
      return NextResponse.json(
        {
          error:
            "Contact service is temporarily unavailable. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    // Development-only local fallback
    console.info("Development contact inquiry received:", {
      name,
      email,
      company: company || "N/A",
      country: countryName,
      service: serviceLabel,
      overviewLength: overview.length,
    });

    return NextResponse.json({
      success: true,
      destination: "local_log",
      message: "Inquiry received successfully.",
    });
  } catch (error: unknown) {
    console.error("Failed to process contact inquiry:", error);
    return NextResponse.json(
      { error: "Unable to process your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
