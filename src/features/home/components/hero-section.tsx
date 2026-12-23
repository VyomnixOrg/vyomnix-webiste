"use client";
import Image from "next/image";
import { Container } from "@/common/components/ui/container";
import { Button } from "@/common/components/ui/button";
import { useScrollTo } from "@/common/hooks/use-scroll-to";
import type { VinyasHeroSection } from "@/common/types";

const CAPABILITIES = [
  "Custom software",
  "Web & mobile",
  "Cloud infrastructure",
  "Applied AI",
];

export function HeroSection({ content }: { content: VinyasHeroSection }) {
  const scrollTo = useScrollTo();
  return (
    <section id="hero" className="studio-hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              {content.tag}
            </p>
            <h1 id="hero-title">{content.title}</h1>
            <p className="hero-description">{content.subTitle}</p>
            <div className="hero-actions">
              <Button
                size="lg"
                type="button"
                className="hero-primary"
                onClick={() => scrollTo("contact")}
              >
                Let’s build something
              </Button>
              <button
                type="button"
                className="quiet-link"
                onClick={() => scrollTo("projects")}
              >
                Explore our work
              </button>
            </div>
            <p className="hero-location">
              Based in Nepal. Building for businesses everywhere.
            </p>
          </div>
          <div className="hero-product-wrap">
            <div className="hero-product">
              <div className="hero-product-top">
                <span>From our product studio</span>
                <span>Web + mobile</span>
              </div>
              <div className="hero-product-image">
                <Image
                  src="/projects/vinyas-live.png"
                  alt="Vinyas, the content management platform built by Vyomnix"
                  width={1440}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 90vw, 640px"
                />
              </div>
              <div className="hero-product-caption">
                <div>
                  <p className="hero-product-name">Vinyas</p>
                  <p>One workspace. Your website, kept current.</p>
                </div>
                <a
                  href="https://vinyas.vyomnix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore the product
                </a>
              </div>
            </div>
            <p className="hero-product-note">
              Thoughtfully designed. Built to work in the real world.
            </p>
          </div>
        </div>
        <div className="capability-strip" aria-label="Our capabilities">
          <span>Strategy to software.</span>
          {CAPABILITIES.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}
