import { businessConfig } from "@/config/business";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Why local drivers stay
            </p>
            <h2
              id="why-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              Built like a detailing workshop, not a roadside hose
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Hard borewell water, reused yellow sponges, and sticky dashboard
              sprays cause most swirl marks and faded trims. We fixed every step
              at the source.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {businessConfig.whyChooseUs.map((point) => (
              <div
                key={point.title}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
              >
                <div>
                  <span className="font-mono-tabular text-[13px] font-medium text-[var(--accent)]">
                    {point.metric}
                  </span>
                  <h3 className="mt-2 font-display text-[17px] font-medium text-[var(--text-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {point.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
