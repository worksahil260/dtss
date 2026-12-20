import { Mail, MapPin, Phone } from "lucide-react";
import SocialIcon from "@/components/common/social-icon";
import Container from "@/components/common/container";
import SmartLink from "@/components/common/smart-link";
import { footerColumns, footerLegalLinks, siteInfo } from "@/config/site-data";
import Logo from "./logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="flex flex-col gap-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">{siteInfo.brandDescription}</p>
          <p className="max-w-xs text-sm font-semibold text-brand">{siteInfo.brandClosingLine}</p>
          <ul className="flex flex-col gap-2 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>
                {siteInfo.legalName}
                <br />
                {siteInfo.address}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {siteInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href={`mailto:${siteInfo.email}`} className="hover:text-white">
                {siteInfo.email}
              </a>
            </li>
          </ul>
          <ul className="flex flex-wrap gap-3">
            {siteInfo.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  // The icon is aria-hidden, so the accessible name has to live
                  // here — otherwise a screen reader announces four unlabelled
                  // links in a row.
                  aria-label={`DTSS on ${item.label}`}
                  title={item.label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-ink"
                >
                  <SocialIcon label={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h4 className="mb-4 text-sm font-semibold tracking-wide uppercase">{column.title}</h4>
            <ul className="flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {siteInfo.legalName} All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-5">
            {footerLegalLinks.map((link) => (
              <li key={link.label}>
                <SmartLink href={link.href} className="hover:text-white">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
