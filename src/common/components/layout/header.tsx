"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logoIcon from "@/app/icon.png";
import { Menu, X, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "@/common/components/motion";
import { Container } from "@/common/components/ui/container";
import { Button } from "@/common/components/ui/button";
import {
  NAV_ITEMS,
  SITE_NAME,
  CONTACT_INFO,
  CONTACT_PHONES,
  SOCIAL_LINKS,
} from "@/common/constants/site";
import { useScrolled } from "@/common/hooks/use-scrolled";
import { useBodyScrollLock } from "@/common/hooks/use-body-scroll-lock";
import { useMediaQuery } from "@/common/hooks/use-media-query";
import { useScrollTo } from "@/common/hooks/use-scroll-to";
import { cn } from "@/common/utils";
import { getIcon } from "@/lib/icons";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrolled(10);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const scrollTo = useScrollTo();

  useBodyScrollLock(isMenuOpen && !isDesktop);

  const handleNavClick = (sectionId: string) => {
    scrollTo(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "site-header fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "border-b border-transparent bg-white/95"
      )}
    >
      <Container>
        <nav
          className="site-nav flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="brand-lockup relative z-50"
            aria-label={`${SITE_NAME} - Home`}
          >
            <Image
              src={logoIcon}
              alt=""
              width={48}
              height={48}
              className="brand-symbol"
              aria-hidden="true"
            />
            <span>{SITE_NAME}</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="cursor-pointer rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex">
            <Button
              size="sm"
              type="button"
              onClick={() => handleNavClick("contact")}
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="relative z-50 flex items-center justify-center rounded-md p-2 text-accent transition-colors hover:bg-muted lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && !isDesktop && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background/98 p-6 pt-24 backdrop-blur-md lg:hidden"
          >
            {/* Nav Links */}
            <div className="flex shrink-0 flex-col gap-4 px-4">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <button
                    type="button"
                    className="cursor-pointer font-heading text-2xl font-medium text-accent transition-colors hover:text-primary"
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.3,
                  delay: NAV_ITEMS.length * 0.05,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <Button
                  size="lg"
                  type="button"
                  className="mt-4 w-full justify-center"
                  onClick={() => handleNavClick("contact")}
                >
                  Get in Touch
                </Button>
              </motion.div>
            </div>

            {/* Divider */}
            <div className="my-6 h-px w-full shrink-0 bg-border" />

            {/* Bottom Contact Details */}
            <div className="mt-auto shrink-0 px-4 pb-8 space-y-6">
              <div className="space-y-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  <Mail className="size-4 text-primary" />
                  {CONTACT_INFO.email}
                </a>
                {CONTACT_PHONES.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    <Phone className="size-4 text-primary" />
                    {phone.label}
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = getIcon(social.icon);
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary transition-colors hover:bg-primary hover:text-white"
                      aria-label={social.label}
                    >
                      {Icon && <Icon className="size-4" />}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
