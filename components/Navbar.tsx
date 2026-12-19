"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "#", sectionId: null },
  { name: "Services", href: "#services-catalog", sectionId: "services-catalog" },
  { name: "Solutions", href: "#solutions-catalog", sectionId: "solutions-catalog" },
  { name: "Ownership", href: "#ownership-section", sectionId: "ownership-section" },
  { name: "How It Works", href: "#how-it-works-section", sectionId: "how-it-works-section" },
  { name: "FAQs", href: "#faqs-section", sectionId: "faqs-section" },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("Home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (window.scrollY < 160) {
        setActiveSection("Home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionEntries = NAV_LINKS.filter(
      (link): link is (typeof NAV_LINKS)[number] & { sectionId: string } =>
        link.sectionId !== null
    );
    const elements: Array<{ name: string; el: HTMLElement }> = [];
    for (const entry of sectionEntries) {
      const el = document.getElementById(entry.sectionId);
      if (el) {
        elements.push({ name: entry.name, el });
      }
    }

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const match = elements.find((item) => item.el === visible[0].target);
          if (match) {
            setActiveSection(match.name);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    for (const item of elements) {
      observer.observe(item.el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleLinkClick = (name: string) => {
    setActiveSection(name);
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? "bg-[#fafaf7]/95 backdrop-blur-md shadow-[0_4px_0_#191a23]/10 border-b-2 border-[#191a23]"
            : "bg-[#fafaf7]/90 backdrop-blur-md border-b border-[#e2e2e2]"
        }`}
      >
        <div className="h-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="#"
            className="flex items-center gap-3 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191a23] focus-visible:ring-offset-2"
            onClick={() => handleLinkClick("Home")}
          >
            <div className="w-10 h-10 rounded-[10px] bg-[#191a23] border-2 border-[#191a23] flex items-center justify-center shadow-[0_3px_0_#1a1b24] group-hover:bg-[#b9ff66] transition-colors">
              <span className="text-sm font-black tracking-tight text-[#b9ff66] group-hover:text-[#191a23] transition-colors select-none">
                SD
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#191a23] whitespace-nowrap">
                Swapnil Dekate
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#77767c] -mt-1">
                Independent Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.name)}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-[15px] font-semibold transition-all py-1 border-b-2 ${
                    isActive
                      ? "text-[#191a23] border-[#191a23] font-bold"
                      : "text-[#47464b] border-transparent hover:text-[#191a23] hover:border-[#b9ff66]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop & Tablet Actions */}
          <div className="flex items-center gap-3">
            <a
              href="#contact-inquiry"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#191a23] text-white font-medium text-sm border-2 border-[#191a23] shadow-[0_4px_0_#1a1b24] hover:bg-[#b9ff66] hover:text-[#191a23] hover:shadow-[0_2px_0_#1a1b24] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-[#eeeeee] text-[#191a23] border-2 border-[#191a23] shadow-[0_2px_0_#1a1b24] hover:bg-[#b9ff66] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191a23]"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div id="mobile-navigation-menu" className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#191a23]/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="fixed top-20 left-0 right-0 bg-[#fafaf7] border-b-4 border-[#191a23] shadow-[0_8px_0_#1a1b24] p-6 transition-all duration-300">
            <div className="flex flex-col gap-4">
              <nav aria-label="Mobile" className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleLinkClick(link.name)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border-2 border-[#191a23] text-lg font-bold text-[#191a23] shadow-[0_3px_0_#1a1b24] hover:bg-[#b9ff66] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#47464b]" />
                  </a>
                ))}
              </nav>

              <div className="pt-2 flex flex-col gap-3">
                <a
                  href="#contact-inquiry"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-[#b9ff66] text-[#191a23] font-bold text-center border-2 border-[#191a23] shadow-[0_4px_0_#1a1b24] flex items-center justify-center gap-2"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <div className="text-center text-xs font-semibold text-[#77767c] pt-2">
                  Working remotely with clients • US • UK • Canada • EU • AU • UAE
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
