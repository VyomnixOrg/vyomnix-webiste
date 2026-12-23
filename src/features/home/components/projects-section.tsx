import { ProjectGallery } from "@/common/components/ui/project-gallery";
import { Container } from "@/common/components/ui/container";
import { SectionHeading } from "@/common/components/ui/section-heading";
import { ScrollReveal } from "@/common/components/motion";
import { PROJECTS, type Project } from "@/features/home/data/projects";

function ProjectPreview({ project }: { project: Project }) {
  if (project.screenshots?.length) {
    return (
      <ProjectGallery
        name={project.name}
        screenshots={project.screenshots}
        theme={project.id}
      />
    );
  }
  if (project.image) {
    return (
      <ProjectGallery
        name={project.name}
        theme={project.id}
        screenshots={[
          {
            src: project.image,
            alt: project.imageAlt ?? project.name,
            width: 1440,
            height: 1000,
            kind: "web",
          },
        ]}
      />
    );
  }

  return null;
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Our Projects"
      className="section-pad bg-muted/60"
    >
      <Container>
        <SectionHeading
          label="Our Projects"
          title="A Look at Our Work"
          description="From business websites to mobile apps, games, and our own CMS — explore a selection of the projects we build."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <ScrollReveal key={project.id} className="h-full">
              <article className="project-surface group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-md">
                <ProjectPreview project={project} />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <p className="text-sm font-medium text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-accent">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${project.name} categories`}
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-muted px-2.5 py-1 text-sm text-muted-foreground"
                      >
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
