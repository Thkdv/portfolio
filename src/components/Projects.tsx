import { projects, type Project } from "@/content/profile";
import { ArrowIcon, GitHubIcon } from "./icons";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium tracking-tight">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {project.name}
              <ArrowIcon className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>
          ) : (
            project.name
          )}
        </h3>

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${project.name} source code on GitHub`}
            className="shrink-0 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <GitHubIcon className="size-4" />
          </a>
        )}
      </div>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Projects() {
  // Featured projects get a full-width row; the rest pair up.
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {featured.map((project) => (
        <div key={project.name} className="sm:col-span-2">
          <ProjectCard project={project} />
        </div>
      ))}
      {rest.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </div>
  );
}
