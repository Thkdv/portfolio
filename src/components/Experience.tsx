import { experience } from "@/content/profile";

export default function Experience() {
  return (
    <ol className="space-y-10">
      {experience.map((job) => (
        <li
          key={`${job.company}-${job.start}`}
          className="grid gap-x-8 gap-y-2 sm:grid-cols-[7.5rem_1fr]"
        >
          <p className="pt-0.5 font-mono text-xs text-muted sm:text-right">
            {job.start} — {job.end}
          </p>

          <div>
            <h3 className="font-medium tracking-tight">
              {job.title}{" "}
              <span className="text-muted">· {job.company}</span>
            </h3>
            {job.location && (
              <p className="mt-0.5 text-sm text-muted">{job.location}</p>
            )}

            <ul className="mt-3 space-y-2">
              {job.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:size-1 before:rounded-full before:bg-accent"
                >
                  {highlight}
                </li>
              ))}
            </ul>

            {job.tech && job.tech.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {job.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
