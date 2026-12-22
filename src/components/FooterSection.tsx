"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { HERITAGE_THEMES, KANKOTRI_PROJECTS } from "@/data/kankotri-data";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

interface SubmittedSummary {
  name: string;
  eventDate: string;
  theme: string;
}

export function FooterSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [theme, setTheme] = useState(HERITAGE_THEMES[0].name);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SubmittedSummary | null>(null);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          eventDate,
          theme,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data?.error || "Could not send inquiry. Please try again."
        );
        return;
      }

      setSuccessData({
        name,
        eventDate: eventDate || "Flexible",
        theme,
      });
      setName("");
      setEmail("");
      setEventDate("");
      setMessage("");
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-[#e6c58f]/15 bg-[#0d0509] pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top CTA & Email Inquiry Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-[#e6c58f]/25 bg-gradient-to-br from-[#2b101e] via-[#1a0912] to-[#0f2a24]/60 p-6 sm:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            {/* Left Copy & WhatsApp CTA */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c58f]/30 bg-[#12070d]/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c58f]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Custom Commission</span>
              </span>

              <h2 className="font-editorial mt-4 text-3xl font-semibold text-[#fbf3ea] sm:text-5xl">
                Ready to Launch Your Royal Digital Kankotri?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#dfd0c0]/85 sm:text-base">
                Get a custom-designed, mobile &amp; tablet perfected wedding
                invitation website with your family rituals, music, and RSVP.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="https://wa.me/?text=Hello!%20I%20would%20like%20to%20commission%20a%20Digital%20Kankotri%20website."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2 rounded-full bg-gradient-to-r from-[#e6c58f] to-[#c99b52] px-6 py-3 text-sm font-semibold text-[#1a0912]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Chat</span>
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive Email Query Form */}
            <form
              onSubmit={handleEmailSubmit}
              className="rounded-2xl border border-[#e6c58f]/20 bg-[#12070d]/75 p-5 backdrop-blur-md sm:p-6"
            >
              <h3 className="font-editorial text-2xl font-semibold text-[#fbf3ea]">
                Send an Email Query
              </h3>
              <p className="mt-1 text-xs text-[#dfd0c0]/75">
                Fill in your celebration details and our studio will respond to
                your inquiry shortly.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#e6c58f]/85"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Patel"
                    className="w-full rounded-xl border border-[#e6c58f]/20 bg-[#1d0b14] px-3.5 py-2.5 text-sm text-[#fbf3ea] placeholder:text-[#dfd0c0]/40 focus:border-[#e6c58f] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#e6c58f]/85"
                  >
                    Your Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#e6c58f]/20 bg-[#1d0b14] px-3.5 py-2.5 text-sm text-[#fbf3ea] placeholder:text-[#dfd0c0]/40 focus:border-[#e6c58f] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#e6c58f]/85"
                  >
                    Wedding Date
                  </label>
                  <input
                    id="inquiry-date"
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. Jan 2027"
                    className="w-full rounded-xl border border-[#e6c58f]/20 bg-[#1d0b14] px-3.5 py-2.5 text-sm text-[#fbf3ea] placeholder:text-[#dfd0c0]/40 focus:border-[#e6c58f] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-theme"
                    className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#e6c58f]/85"
                  >
                    Preferred Theme
                  </label>
                  <select
                    id="inquiry-theme"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full rounded-xl border border-[#e6c58f]/20 bg-[#1d0b14] px-3.5 py-2.5 text-sm text-[#fbf3ea] focus:border-[#e6c58f] focus:outline-none"
                  >
                    {HERITAGE_THEMES.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name} ({t.badge})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="inquiry-message"
                  className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#e6c58f]/85"
                >
                  Message / Requirements
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share couple names, events, or any custom motif requests..."
                  className="w-full rounded-xl border border-[#e6c58f]/20 bg-[#1d0b14] px-3.5 py-2.5 text-sm text-[#fbf3ea] placeholder:text-[#dfd0c0]/40 focus:border-[#e6c58f] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="mt-3 rounded-xl border border-rose-400/30 bg-rose-950/50 px-3 py-2 text-xs text-rose-200">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6c58f] to-[#c99b52] px-5 py-3 text-sm font-semibold text-[#1a0912] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Email Query</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Footer Columns */}
        <div className="grid gap-10 border-b border-[#e6c58f]/12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="font-editorial text-2xl font-semibold text-[#fbf3ea]">
              Kankotri <span className="text-[#e6c58f]">Crafts</span>
            </div>
            <p className="font-gujarati mt-1 text-xs text-[#e6c58f]/85">
              શુભમ ભવતુ • ડિજિટલ કંકોત્રી સ્ટુડિયો
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#dfd0c0]/75">
              Global digital wedding invitation studio crafting bespoke animated
              experiences rooted in Indian heritage.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c58f]">
              Live Concept Works
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dfd0c0]/80">
              {KANKOTRI_PROJECTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#e6c58f]"
                  >
                    <span>{p.title}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c58f]">
              Explore Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dfd0c0]/80">
              <li>
                <a
                  href="#works"
                  className="transition-colors hover:text-[#e6c58f]"
                >
                  Live Showcase
                </a>
              </li>
              <li>
                <a
                  href="#tablet-preview"
                  className="transition-colors hover:text-[#e6c58f]"
                >
                  Tablet &amp; Mobile View
                </a>
              </li>
              <li>
                <a
                  href="#theme-dna"
                  className="transition-colors hover:text-[#e6c58f]"
                >
                  Theme DNA &amp; Fonts
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-[#e6c58f]"
                >
                  Client Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#dfd0c0]/60 sm:flex-row">
          <span>© 2026 Kankotri Crafts. All rights reserved.</span>
          <span>
            Design &amp; Developed by{" "}
            <strong className="font-semibold text-[#e6c58f]">
              Piyush Prajapati
            </strong>
          </span>
        </div>
      </div>

      {/* Success Pop-up Modal */}
      <AnimatePresence>
        {successData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSuccessData(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#e6c58f]/35 bg-gradient-to-b from-[#28101c] to-[#12070d] p-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSuccessData(null)}
                className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e6c58f]/20 text-[#dfd0c0] transition-colors hover:bg-[#e6c58f]/15"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#e6c58f]/40 bg-[#e6c58f]/15 text-[#e6c58f]">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <p className="font-gujarati mt-4 text-sm text-[#e6c58f]">
                ॥ શુભમ ભવતુ ॥
              </p>
              <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#fbf3ea]">
                Email Sent Successfully!
              </h3>
              <p className="mt-2 text-sm text-[#dfd0c0]/85">
                Thank you,{" "}
                <strong className="text-[#fbf3ea]">{successData.name}</strong>.
                Your digital Kankotri inquiry has been delivered directly to our
                studio inbox.
              </p>

              <div className="mt-5 rounded-2xl border border-[#e6c58f]/18 bg-[#12070d]/70 p-4 text-left text-xs text-[#dfd0c0]/85">
                <div className="flex justify-between py-1">
                  <span className="text-[#e6c58f]/80">Wedding Date:</span>
                  <span className="font-medium text-[#fbf3ea]">
                    {successData.eventDate}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#e6c58f]/80">Selected Theme:</span>
                  <span className="font-medium text-[#fbf3ea]">
                    {successData.theme}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSuccessData(null)}
                className="mt-6 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#e6c58f] to-[#c99b52] px-6 py-3 text-sm font-semibold text-[#1a0912] transition-transform hover:scale-[1.02]"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
