import { Mail, MapPin, Phone } from "lucide-react";
import { formatAddress, mapsUrl, siteConfig, whatsappUrl } from "@/content/site";
import { cn } from "@/lib/utils";
import { LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

/**
 * Verified contact channels. Anything not configured in content/site.ts or the
 * environment is omitted rather than shown as a placeholder.
 */
export function ContactDetails({ onDark, className }: { onDark?: boolean; className?: string }) {
  const { address, email, phone, linkedin, whatsapp } = siteConfig.contact;
  const item = cn(
    "flex items-start gap-3 text-[0.95rem] leading-relaxed",
    onDark ? "text-white/75" : "text-ink",
  );
  const icon = cn("mt-0.5 size-[18px] shrink-0", onDark ? "text-sky" : "text-blue");
  const link = cn(
    "underline-offset-4 hover:underline",
    onDark ? "hover:text-white" : "hover:text-navy",
  );

  return (
    <ul className={cn("flex flex-col gap-4", className)}>
      {address ? (
        <li className={item}>
          <MapPin className={icon} aria-hidden="true" />
          <address className="not-italic">
            <a href={mapsUrl(address)} target="_blank" rel="noopener noreferrer" className={link}>
              {address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">
                {address.locality} - {address.postalCode}
              </span>
            </a>
            <span className="sr-only">{formatAddress(address)}</span>
          </address>
        </li>
      ) : null}
      {email ? (
        <li className={item}>
          <Mail className={icon} aria-hidden="true" />
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>
        </li>
      ) : null}
      {phone ? (
        <li className={item}>
          <Phone className={icon} aria-hidden="true" />
          <a href={`tel:${phone.replace(/\s/g, "")}`} className={link}>
            {phone}
          </a>
        </li>
      ) : null}
      {whatsapp ? (
        <li className={item}>
          <WhatsAppIcon className={icon} />
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener noreferrer" className={link}>
            Message us on WhatsApp
          </a>
        </li>
      ) : null}
      {linkedin ? (
        <li className={item}>
          <LinkedInIcon className={icon} />
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            HireBridge360 on LinkedIn
          </a>
        </li>
      ) : null}
    </ul>
  );
}
