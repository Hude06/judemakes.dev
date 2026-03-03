import { ProjectCard } from "@/components/site/project-card";
import { projects } from "@/lib/projects";

export function ProjectsGrid() {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-8 md:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Selected Work</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Built and running
          </h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
