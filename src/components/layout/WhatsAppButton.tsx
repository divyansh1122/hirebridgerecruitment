import { siteConfig, whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "./SocialIcons";

/** Floating WhatsApp button. Renders only when a verified business number is configured. */
export function WhatsAppButton() {
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;
  return (
    <a
      href={whatsappUrl(number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HireBridge360 on WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-[0_12px_28px_-10px_rgb(16_29_53/0.6)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
