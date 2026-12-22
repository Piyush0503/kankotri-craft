"use client";

import { motion } from "motion/react";
import {
  ExternalLink,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { KANKOTRI_PROJECTS } from "@/data/kankotri-data";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

export function FooterSection() {
  return (
    <footer id="contact" className="relative z-10 border-t border-[#e6c58f]/15 bg-[#0d0509] pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-[#e6c58f]/25 bg-gradient-to-br from-[#2b101e] via-[#1a0912] to-[#0f2a24]/60 p-8 text-center sm:p-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c58f]/30 bg-[#12070d]/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c58f]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Custom Commission</span>
          </span>

          <h2 className="font-editorial mt-4 text-3xl font-semibold text-[#fbf3ea] sm:text-5xl">
            Ready to Launch Your Royal Digital Kankotri?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#dfd0c0]/85 sm:text-base">
            Get a custom-designed, mobile &amp; tablet perfected wedding
            invitation website with your family rituals, music, and RSVP.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href="https://wa.me/?text=Hello!%20I%20would%20like%20to%20commission%20a%20Digital%20Kankotri%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2 rounded-full bg-gradient-to-r from-[#e6c58f] to-[#c99b52] px-7 py-3.5 text-sm font-semibold text-[#1a0912]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Discuss on WhatsApp</span>
            </MagneticButton>

            <MagneticButton
              href="mailto:hello@kankotricraft.studio?subject=Digital%20Kankotri%20Inquiry"
              className="gap-2 rounded-full border border-[#e6c58f]/35 bg-[#12070d]/70 px-7 py-3.5 text-sm font-medium text-[#fbf3ea] hover:border-[#e6c58f]/70"
            >
              <Mail className="h-4 w-4 text-[#e6c58f]" />
              <span>Send Email Inquiry</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Footer Columns */}
        <div className="grid gap-10 border-b border-[#e6c58f]/12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="font-editorial text-2xl font-semibold text-[#fbf3ea]">
              Kankotri<span className="text-[#e6c58f]">Craft</span>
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
          <span>
            © 2026 KankotriCraft Global Studio. All rights reserved.
          </span>
          <span>
            Design &amp; Developed by{" "}
            <strong className="font-semibold text-[#e6c58f]">
              Piyush Prajapati
            </strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
