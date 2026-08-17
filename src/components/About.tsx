import { education, profile, skills } from "@/content/profile";

export default function About() {
  return (
    <div className="space-y-10">
      <div className="max-w-xl space-y-4">
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      <div>
        <h3 className="mb-4 text-sm font-medium">Skills</h3>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {group.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {education.length > 0 && (
        <div>
          <h3 className="mb-4 text-sm font-medium">Education</h3>
          <ul className="space-y-4">
            {education.map((school) => (
              <li
                key={`${school.school}-${school.end}`}
                className="grid gap-x-8 gap-y-1 sm:grid-cols-[7.5rem_1fr]"
              >
                <p className="pt-0.5 font-mono text-xs text-muted sm:text-right">
                  {school.start} — {school.end}
                </p>
                <div>
                  <p className="text-sm font-medium">{school.degree}</p>
                  <p className="mt-0.5 text-sm text-muted">{school.school}</p>
                  {school.detail && (
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {school.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
