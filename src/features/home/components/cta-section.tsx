"use client";
import { Container } from "@/common/components/ui/container";
import { Button } from "@/common/components/ui/button";
import { useScrollTo } from "@/common/hooks/use-scroll-to";
import type { VinyasCtaSection } from "@/common/types";

export function CtaSection({ content }: { content: VinyasCtaSection }) {
  const scrollTo = useScrollTo();
  return (
    <section className="studio-cta" aria-label="Start a project">
      <Container>
        <div>
          <p className="eyebrow">Your next chapter</p>
          <h2>{content.title}</h2>
        </div>
        <div>
          <p>{content.subTitle}</p>
          <Button size="lg" type="button" onClick={() => scrollTo("contact")}>
            Tell us what you have in mind
          </Button>
        </div>
      </Container>
    </section>
  );
}
