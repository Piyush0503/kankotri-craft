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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8c5f18]">
            Couple &amp; Family Reviews
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#2b1e14] sm:text-5xl">
            Loved by Families Worldwide
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#5c4632] sm:text-base">
            From Gujarat to London and New Jersey, see how our digital Kankotri
            invitations delighted guests of every generation.
          </p>
        </motion.div>
      </div>

      {/* Infinite Smooth Marquee */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f5ecdc] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f5ecdc] to-transparent sm:w-32" />

        <div className="animate-marquee flex gap-6">
          {duplicated.map((review, index) => (
            <div
              key={`${review.name}-${index}`}
              className="w-[330px] shrink-0 rounded-3xl border border-[#8c5f18]/20 bg-[#fdf9f1]/95 p-6 shadow-[0_10px_28px_rgba(78,52,24,0.06)] backdrop-blur-md transition-colors hover:border-[#8c5f18]/50 sm:w-[390px]"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-[#b57a1c]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[#8c5f18]/30" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#2b1e14]/90">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#8c5f18]/15 pt-4">
                <div>
                  <div className="font-editorial text-lg font-semibold text-[#2b1e14]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#5c4632]">
                    {review.location}
                  </div>
                </div>
                <span className="rounded-full border border-[#8c5f18]/25 bg-[#f5ecdc] px-3 py-1 text-[10px] font-medium text-[#734912]">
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
