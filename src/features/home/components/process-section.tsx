import { Container } from "@/common/components/ui/container";
import { SectionHeading } from "@/common/components/ui/section-heading";
import { PROCESS_STEPS } from "@/features/home/data/process-steps";

export function ProcessSection() {
  return (
    <section id="process" className="section-pad" aria-label="Our process">
      <Container className="process-layout">
        <SectionHeading
          className="process-intro"
          label="How we work"
          title="A clear path from idea to impact."
          description="A considered process, shared milestones, and visibility at every stage. You always know what we’re building and why."
        />
        <ol className="delivery-list">
          {PROCESS_STEPS.map((step) => (
            <li key={step.step}>
              <span aria-hidden="true">
                {String(step.step).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
