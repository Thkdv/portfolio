import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

/** Strips the scheme, www, and trailing slash so links read cleanly. */
function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function Contact() {
  const { links } = profile;

  return (
    <div className="max-w-xl">
      <p className="leading-relaxed text-muted">
        I&apos;m open to new opportunities and always happy to talk shop. The
        fastest way to reach me is email.
      </p>

      <ul className="mt-6 space-y-3">
        <li>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2.5 text-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <MailIcon className="size-4 shrink-0 text-muted" />
            {profile.email}
          </a>
        </li>
        {links.github && (
          <li>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 text-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitHubIcon className="size-4 shrink-0 text-muted" />
              {displayUrl(links.github)}
            </a>
          </li>
        )}
        {links.linkedin && (
          <li>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 text-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <LinkedInIcon className="size-4 shrink-0 text-muted" />
              {displayUrl(links.linkedin)}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
