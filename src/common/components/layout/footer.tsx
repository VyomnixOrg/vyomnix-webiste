"use client";
import Link from "next/link";
import Image from "next/image";
import logoIcon from "@/app/icon.png";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/common/components/ui/container";
import { useScrollTo } from "@/common/hooks/use-scroll-to";
import { getIcon } from "@/lib/icons";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  NAV_ITEMS,
  SOCIAL_LINKS,
  CONTACT_INFO,
  CONTACT_PHONES,
  SERVICE_LINKS,
} from "@/common/constants/site";

export function Footer() {
  const scrollTo = useScrollTo();
  return (
    <footer className="site-footer" role="contentinfo">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              href="/"
              className="brand-lockup"
              aria-label={SITE_NAME + " home"}
            >
              <Image
                src={logoIcon}
                alt=""
                width={56}
                height={56}
                className="brand-symbol"
              />
              <span>{SITE_NAME}</span>
            </Link>
            <p>{SITE_TAGLINE}</p>
            <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
              https://vyomnix.com
            </a>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {Icon && (
                      <Icon width={18} height={18} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => scrollTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>What we do</h3>
            <ul>
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <button type="button" onClick={() => scrollTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Start a conversation</h3>
            <ul className="footer-contact">
              <li>
                <Mail size={17} aria-hidden="true" />
                <a href={"mailto:" + CONTACT_INFO.email}>
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <Phone size={17} aria-hidden="true" />
                <div className="footer-phone-numbers">
                  {CONTACT_PHONES.map((phone) => (
                    <a key={phone.href} href={phone.href}>
                      {phone.label}
                    </a>
                  ))}
                </div>
              </li>
              <li>
                <MapPin size={17} aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>Thoughtfully built in Nepal.</p>
        </div>
      </Container>
    </footer>
  );
}
