"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCode,
  ShieldCheck,
} from "lucide-react";
import { COUNTRIES } from "@/data/countries";
import { CONTACT_LIMITS, SERVICE_OPTIONS } from "@/lib/contact";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  company: "",
  country: "US",
  service: SERVICE_OPTIONS[0].value,
  overview: "",
  _gotcha: "",
};

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json().catch(() => null)) as
        | { error?: string; success?: boolean }
        | null;

      if (!response.ok || !payload?.success) {
        setStatus("error");
        setErrorMessage(
          payload?.error ||
            "Something went wrong while sending your inquiry. Please try again."
        );
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to reach the server. Please check your connection and try again."
      );
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrorMessage("");
    setStatus("idle");
  };

  return (
    <section
      id="contact-inquiry"
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-12 lg:my-20 w-full"
    >
      <div className="rounded-[32px] sm:rounded-[36px] border-2 border-[#191a23] bg-[#f3f3f3] shadow-[0_6px_0_#1a1b24] p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Form Intro & Confidence Guarantee */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="px-4 py-1.5 rounded-[10px] bg-[#b9ff66] text-[#191a23] text-xl sm:text-2xl font-bold border-2 border-[#191a23] shadow-[0_3px_0_#1a1b24] w-fit mb-4">
                Let&apos;s Talk
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#191a23] leading-[1.18] mb-4">
                Let&apos;s build something that moves your business forward.
              </h2>

              <p className="text-base sm:text-lg text-[#47464b] mb-8 leading-relaxed">
                Tell me about your operational bottlenecks or the digital system you need.
                I&apos;ll review your requirements and get back to you with a clear, plain-English plan.
              </p>

              {/* Direct Contact Signals */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[12px] bg-[#191a23] text-[#b9ff66] flex items-center justify-center border-2 border-[#191a23] shadow-[0_2px_0_#1a1b24] flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-[#191a23]">
                    Personal reply within 24 business hours
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[12px] bg-[#191a23] text-[#b9ff66] flex items-center justify-center border-2 border-[#191a23] shadow-[0_2px_0_#1a1b24] flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-[#191a23]">
                    Mutual NDA available on request
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[12px] bg-[#191a23] text-[#b9ff66] flex items-center justify-center border-2 border-[#191a23] shadow-[0_2px_0_#1a1b24] flex-shrink-0">
                    <FileCode className="w-5 h-5" />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-[#191a23]">
                    Free initial project &amp; architecture review
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Freelancer Reassurance */}
            <div className="p-5 rounded-[20px] bg-[#b9ff66] border-2 border-[#191a23] shadow-[0_4px_0_#1a1b24] mt-2">
              <p className="text-sm font-bold text-[#191a23] leading-relaxed">
                &ldquo;You work directly with me from our first call to final launch—no account managers, handoffs, or sales reps.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Conversion Form */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border-2 border-[#191a23] p-6 sm:p-8 lg:p-9 shadow-[0_5px_0_#1a1b24]">
            {status === "success" ? (
              <div
                className="py-8 flex flex-col items-center text-center"
                role="status"
                aria-live="polite"
              >
                <div className="w-16 h-16 rounded-full bg-[#b9ff66] border-2 border-[#191a23] flex items-center justify-center shadow-[0_3px_0_#1a1b24] mb-4">
                  <CheckCircle2 className="w-9 h-9 text-[#191a23]" />
                </div>
                <h3 className="text-2xl font-bold text-[#191a23] mb-2">
                  Inquiry Received!
                </h3>
                <p className="text-sm sm:text-base text-[#47464b] max-w-md leading-relaxed mb-6">
                  Thank you, <span className="font-bold text-[#191a23]">{formData.name}</span>.
                  I&apos;ll personally review your requirements for{" "}
                  <span className="font-bold text-[#191a23]">{formData.company || "your project"}</span>{" "}
                  and reply to <span className="font-bold text-[#191a23]">{formData.email}</span> within 24 business hours.
                </p>

                <div className="p-4 rounded-xl bg-[#b9ff66]/20 border-2 border-[#191a23] text-xs font-bold text-[#191a23] max-w-md mb-6">
                  🔒 Your brief is confidential. Happy to sign a mutual NDA before we dive deeper.
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-[#191a23] text-white text-sm font-bold border-2 border-[#191a23] shadow-[0_3px_0_#1a1b24] hover:bg-[#b9ff66] hover:text-[#191a23] transition-all cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 relative">
                {/* Honeypot field for bot protection */}
                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0"
                  aria-hidden="true"
                />

                {status === "error" && errorMessage && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex items-start gap-3 p-4 rounded-[14px] bg-[#ffdad6] border-2 border-[#191a23] text-[#191a23] text-sm font-semibold shadow-[0_2px_0_#1a1b24]"
                  >
                    <AlertCircle className="w-5 h-5 text-[#ba1a1a] flex-shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="form-name"
                      className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="form-name"
                      name="name"
                      type="text"
                      required
                      maxLength={CONTACT_LIMITS.nameMax}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="form-email"
                      className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="form-email"
                      name="email"
                      type="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company / Organization (Optional) */}
                  <div>
                    <label
                      htmlFor="form-company"
                      className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                    >
                      Company / Organization (optional)
                    </label>
                    <input
                      id="form-company"
                      name="company"
                      type="text"
                      maxLength={CONTACT_LIMITS.companyMax}
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Apex Logistics or Solo Project"
                      className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all"
                    />
                  </div>

                  {/* Country / Region */}
                  <div>
                    <label
                      htmlFor="form-country"
                      className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                    >
                      Country / Region *
                    </label>
                    <select
                      id="form-country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all cursor-pointer"
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Primary Need */}
                <div>
                  <label
                    htmlFor="form-service"
                    className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                  >
                    Primary Need *
                  </label>
                  <select
                    id="form-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all cursor-pointer"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.formLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Overview */}
                <div>
                  <label
                    htmlFor="form-overview"
                    className="block text-xs sm:text-sm font-bold text-[#191a23] mb-1"
                  >
                    Project Overview / Operational Challenge *
                  </label>
                  <textarea
                    id="form-overview"
                    name="overview"
                    required
                    minLength={CONTACT_LIMITS.overviewMin}
                    maxLength={CONTACT_LIMITS.overviewMax}
                    rows={3}
                    value={formData.overview}
                    onChange={handleChange}
                    placeholder="Briefly describe what you're trying to solve, manual tools currently used, or target features..."
                    className="w-full px-4 py-3 rounded-[12px] bg-white border-2 border-[#191a23] text-[#191a23] text-sm font-medium focus:bg-[#fafaf7] focus:outline-none focus:shadow-[0_2px_0_#1a1b24] transition-all resize-y"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 rounded-[14px] bg-[#191a23] text-white text-base font-bold hover:bg-[#b9ff66] hover:text-[#191a23] transition-all duration-200 border-2 border-[#191a23] shadow-[0_5px_0_#1a1b24] hover:shadow-[0_2px_0_#1a1b24] hover:translate-y-[3px] active:translate-y-[5px] active:shadow-none flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {status === "submitting" ? "Sending Request..." : "Submit Project Inquiry"}
                    </span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>

                  <p className="text-xs text-[#77767c] text-center mt-3">
                    🔒 I respond personally within 24 business hours. No sales spam, ever.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
