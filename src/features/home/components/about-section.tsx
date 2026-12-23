"use client";
import { Container } from "@/common/components/ui/container";
import { ScrollReveal } from "@/common/components/motion";
import { CORE_PRINCIPLES } from "@/features/home/data/core-principles";
import { getIcon } from "@/lib/icons";
import type { VinyasAboutUs } from "@/common/types";

const PRINCIPLE_ICONS = ["shield", "code", "eye", "users"];
export function AboutSection({ content }: { content: VinyasAboutUs }) {
  const stats = [
    {
      value: String(content.projectDelivered) + "+",
      label: "Projects delivered",
    },
    { value: String(content.clientServed) + "+", label: "Clients served" },
    { value: String(content.clientRetention) + "%", label: "Client retention" },
  ];
  return (
    <section
      id="about"
      className="section-pad about-studio"
      aria-label="About Vyomnix"
    >
      <Container>
        <div className="about-layout">
          <ScrollReveal>
            <p className="eyebrow">The people behind the software</p>
            <h2>{content.title}</h2>
          </ScrollReveal>
          <ScrollReveal className="about-description">
            {content.description
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
          </ScrollReveal>
        </div>
        <ScrollReveal className="company-metrics">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </ScrollReveal>
        <div className="core-principles">
          {CORE_PRINCIPLES.map((principle, index) => {
            const Icon = getIcon(PRINCIPLE_ICONS[index]);
            return (
              <ScrollReveal key={principle.title} className="core-principle">
                {Icon && (
                  <Icon className="size-6 text-primary" strokeWidth={1.5} />
                )}
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
