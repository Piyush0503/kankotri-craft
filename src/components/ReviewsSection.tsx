"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { CLIENT_REVIEWS } from "@/data/kankotri-data";

export function ReviewsSection() {
  const duplicated = [...CLIENT_REVIEWS, ...CLIENT_REVIEWS];

  return (
    <section
      id="reviews"
      className="relative z-10 overflow-hidden py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--site-accent)]">
            Couple &amp; Family Reviews
          </span>
          <h2 className="font-editorial mt-2.5 text-3xl font-semibold text-[var(--site-text)] sm:text-5xl">
            Loved by Families Worldwide
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--site-muted)] sm:text-base">
            From Gujarat to London and New Jersey, see how our digital Kankotri
            invitations delighted guests of every generation.
          </p>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--site-bg)] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--site-bg)] to-transparent sm:w-32" />

        <div className="animate-marquee flex gap-5">
          {duplicated.map((review, index) => (
            <div
              key={`${review.name}-${index}`}
              className="w-[330px] shrink-0 rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 transition-colors hover:border-[var(--site-border-strong)] sm:w-[390px]"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-[var(--site-accent)]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[var(--site-accent)]/30" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--site-text)]">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--site-border)] pt-4">
                <div>
                  <div className="font-editorial text-lg font-semibold text-[var(--site-text)]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[var(--site-muted)]">
                    {review.location}
                  </div>
                </div>
                <span className="rounded-full border border-[var(--site-border)] bg-[var(--site-surface-alt)] px-3 py-1 text-[10px] font-medium text-[var(--site-accent)]">
                  {review.template}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
