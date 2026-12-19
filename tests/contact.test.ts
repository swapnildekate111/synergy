import test from "node:test";
import assert from "node:assert/strict";
import {
  CONTACT_LIMITS,
  chunkNotionRichText,
  createRateLimiter,
  validateAndSanitizeContact,
} from "../lib/contact.ts";

test("validateAndSanitizeContact accepts valid payloads and normalizes fields", () => {
  const result = validateAndSanitizeContact({
    name: "  Sarah Jenkins  ",
    email: " sarah@example.com ",
    company: "  Apex Logistics  ",
    country: "us",
    service: "ai",
    overview: "We need an internal automation workflow.",
    _gotcha: "",
  });

  assert.equal(result.ok, true);
  if (result.ok && !result.isHoneypot) {
    assert.equal(result.data.name, "Sarah Jenkins");
    assert.equal(result.data.email, "sarah@example.com");
    assert.equal(result.data.company, "Apex Logistics");
    assert.equal(result.data.countryName, "United States");
    assert.equal(result.data.serviceLabel, "AI & ML");
    assert.equal(result.data.overview, "We need an internal automation workflow.");
  }
});

test("validateAndSanitizeContact detects honeypot submissions", () => {
  const result = validateAndSanitizeContact({
    name: "Bot",
    email: "bot@spam.example",
    overview: "Buy cheap links now",
    _gotcha: "filled-by-bot",
  });

  assert.deepEqual(result, { ok: true, isHoneypot: true });
});

test("validateAndSanitizeContact rejects invalid inputs and non-string fields safely", () => {
  assert.equal(validateAndSanitizeContact(null).ok, false);
  assert.equal(validateAndSanitizeContact([]).ok, false);

  const missingName = validateAndSanitizeContact({
    name: "   ",
    email: "test@example.com",
    overview: "Valid overview text",
  });
  assert.equal(missingName.ok, false);

  const badEmail = validateAndSanitizeContact({
    name: "Alex",
    email: "not-an-email",
    overview: "Valid overview text",
  });
  assert.equal(badEmail.ok, false);

  const shortOverview = validateAndSanitizeContact({
    name: "Alex",
    email: "alex@example.com",
    overview: "Hi",
  });
  assert.equal(shortOverview.ok, false);

  // Non-string optional fields should not throw TypeError
  const weirdTypes = validateAndSanitizeContact({
    name: "Alex",
    email: "alex@example.com",
    company: 12345,
    country: { bad: true },
    service: "unknown-service",
    overview: "Valid overview text",
  });
  assert.equal(weirdTypes.ok, true);
  if (weirdTypes.ok && !weirdTypes.isHoneypot) {
    assert.equal(weirdTypes.data.company, "");
    assert.equal(weirdTypes.data.countryName, "Not specified");
    assert.equal(weirdTypes.data.serviceLabel, "Web Applications");
  }
});

test("chunkNotionRichText splits long text within Notion 2,000-character limit", () => {
  const longText = "a".repeat(4500);
  const chunks = chunkNotionRichText(longText);

  assert.equal(chunks.length, 3);
  assert.equal(chunks[0].text.content.length, CONTACT_LIMITS.notionRichTextChunkSize);
  assert.equal(chunks[1].text.content.length, CONTACT_LIMITS.notionRichTextChunkSize);
  assert.equal(chunks[2].text.content.length, 500);
  assert.equal(
    chunks.map((c) => c.text.content).join(""),
    longText
  );
});

test("createRateLimiter enforces sliding window and prunes expired keys", () => {
  const limiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: 2,
    maxTrackedKeys: 2,
  });

  assert.equal(limiter.isRateLimited("1.1.1.1", 1000), false);
  assert.equal(limiter.isRateLimited("1.1.1.1", 2000), false);
  assert.equal(limiter.isRateLimited("1.1.1.1", 3000), true);

  // After window expires, requests are allowed again and old keys are pruned
  assert.equal(limiter.isRateLimited("2.2.2.2", 1000), false);
  assert.equal(limiter.isRateLimited("3.3.3.3", 70_000), false);
  assert.equal(limiter.size(), 1);
  assert.equal(limiter.isRateLimited("1.1.1.1", 70_000), false);
});
