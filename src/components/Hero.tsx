import { profile } from "@/content/profile";
import { DocIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Hero() {
  const { links } = profile;
  // The résumé can be a local file or a hosted link (Drive, Dropbox). Only the
  // hosted case should open in a new tab.
  const resumeIsExternal = /^https?:\/\//.test(links.resume ?? "");

  return (
    <section className="py-20 sm:py-28">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        {profile.role} · {profile.location}
      </p>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {profile.name}
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        {profile.tagline}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <MailIcon />
          Get in touch
        </a>

        {links.resume && (
          <a
            href={links.resume}
            target={resumeIsExternal ? "_blank" : undefined}
            rel={resumeIsExternal ? "noreferrer noopener" : undefined}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <DocIcon />
            Résumé
          </a>
        )}

        <div className="flex items-center gap-1">
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="rounded-md p-2.5 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitHubIcon className="size-5" />
            </a>
          )}
          {links.linkedin && (
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="rounded-md p-2.5 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <LinkedInIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
