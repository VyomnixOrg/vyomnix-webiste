import { Check } from "lucide-react";
import { Container } from "@/common/components/ui/container";
import { SectionHeading } from "@/common/components/ui/section-heading";
import { ScrollReveal } from "@/common/components/motion";
import { WHY_CHOOSE_ITEMS } from "@/features/home/data/why-choose";

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="section-pad bg-muted"
      aria-label="Why choose Vyomnix"
    >
      <Container>
        <SectionHeading
          label="Why Vyomnix"
          title="A partner for what comes next."
          description="Clear communication, considered engineering, and a team invested in the work from the first conversation to the next release."
        />
        <div className="partnership-grid">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <ScrollReveal key={item.number} className="partnership-card">
              <Check size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
