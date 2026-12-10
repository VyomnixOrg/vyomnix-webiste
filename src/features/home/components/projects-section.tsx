import Image from "next/image";
import { Globe, GraduationCap, Layers, Smartphone } from "lucide-react";
import { Container } from "@/common/components/ui/container";
import { SectionHeading } from "@/common/components/ui/section-heading";
import { ScrollReveal } from "@/common/components/motion";
import { PROJECTS, type Project } from "@/features/home/data/projects";
import { cn } from "@/common/utils";

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    const isPortrait = project.preview === "mobile" || project.preview === "workshop";

    return (
      <div
        className={cn(
          "relative h-56 overflow-hidden border-b border-border",
          project.preview === "mobile" ? "bg-[#100a26]" : "bg-secondary/50",
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.name}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "transition-transform duration-500 motion-safe:group-hover:scale-[1.03]",
            isPortrait ? "object-contain p-3" : "object-cover object-top",
          )}
        />
      </div>
    );
  }

  const isVinyas = project.preview === "vinyas";
  const Icon = isVinyas ? Layers : GraduationCap;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-56 flex-col items-center justify-center gap-4 border-b border-border px-6",
        isVinyas
          ? "bg-accent text-white"
          : "bg-gradient-to-br from-secondary via-white to-primary/10 text-primary",
      )}
    >
      <div
        className={cn(
          "flex size-14 items-center justify-center rounded-2xl border",
          isVinyas ? "border-white/20 bg-white/10" : "border-primary/15 bg-white",
        )}
      >
        <Icon className="size-7" strokeWidth={1.5} />
      </div>
      <div className="text-center">
        <p className="font-heading text-3xl font-bold tracking-tight">{project.name}</p>
        <p className={cn("mt-2 text-sm", isVinyas ? "text-white/70" : "text-muted-foreground")}>
          {isVinyas ? "CMS by Vyomnix" : "Education consultancy"}
        </p>
      </div>
      {isVinyas && (
        <div className="flex items-center gap-4 text-sm text-white/80">
          <span className="flex items-center gap-1.5"><Globe className="size-3.5" /> Web</span>
          <span className="flex items-center gap-1.5"><Smartphone className="size-3.5" /> Mobile</span>
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" aria-label="Our Projects" className="bg-muted/60 py-20 md:py-28">
      <Container>
        <SectionHeading
          label="Our Projects"
          title="A Look at Our Work"
          description="From business websites to mobile apps, games, and our own CMS — explore a selection of the projects we build."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ScrollReveal key={project.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
                <ProjectPreview project={project} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-medium text-primary">{project.category}</p>
                  <h3 className="mt-2 text-xl font-bold text-accent">{project.name}</h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} categories`}>
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-muted px-2.5 py-1 text-sm text-muted-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.linkLabel}: ${project.name} (opens in a new tab)`}
                      className="mt-6 w-fit rounded-sm text-sm font-semibold text-primary underline-offset-4 transition-colors hover:text-primary-hover hover:underline"
                    >
                      {project.linkLabel}
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
