import { MessageCircle } from "lucide-react";
import { businessConfig } from "@/config/business";

export function FloatingWhatsApp() {
  const defaultMsg = encodeURIComponent(
    `Hi ${businessConfig.name}, I would like to ask about a car wash or detailing slot.`,
  );

  return (
    <a
      href={`https://wa.me/${businessConfig.whatsappNumber}?text=${defaultMsg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${businessConfig.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-bay-hairline)] bg-[var(--bg-bay)] px-4 text-sm font-medium text-[var(--text-bay-primary)] shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-white active:scale-[0.98]"
    >
      <MessageCircle className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
