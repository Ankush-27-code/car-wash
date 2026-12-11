"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { businessConfig } from "@/config/business";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    businessConfig.faqs[0]?.id ?? null,
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Common questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              Straight answers before you drive in
            </h2>
            <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
              Duration, apartment doorstep rules, wash chemistry, cancellation,
              and payment methods.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] lg:col-span-8">
            {businessConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className="px-5 sm:px-6">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[var(--text-primary)]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-[18px] w-[18px] shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pr-8 text-[14px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
