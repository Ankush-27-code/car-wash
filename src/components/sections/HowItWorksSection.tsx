import { businessConfig } from "@/config/business";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[var(--accent)]">
            How a visit runs
          </p>
          <h2
            id="how-heading"
            className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
          >
            Four steps from key drop to walkaround
          </h2>
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {businessConfig.howItWorks.map((item) => (
            <li
              key={item.step}
              className="flex flex-col border-t border-[var(--border-hairline)] pt-5"
            >
              <span className="font-mono-tabular text-[13px] font-medium text-[var(--accent)]">
                {item.step}
              </span>
              <h3 className="mt-2 font-display text-[17px] font-medium text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
