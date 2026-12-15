import Link from "next/link";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/primitives";
import { Checklist } from "@/components/ui/checklist";

export function SelectedWork() {
  return (
    <Section id="work" title="Work">
      <div className="work-list">
        {projects.map((project) => (
          <article key={project.slug} className="feature">
            <div className="feature-copy">
              <h3 className="feature-name">
                <Link href={`/projects/${project.slug}/`}>{project.name}</Link>
              </h3>
              <p className="feature-meta">
                {project.category}
                {project.year && <>, {project.year}</>}
              </p>
              <p className="feature-summary">{project.summary}</p>
              <p className="feature-links">
                <Link href={`/projects/${project.slug}/`}>
                  Read the case study
                </Link>
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noreferrer">
                    Open the live app
                  </a>
                )}
                {project.links.source && (
                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source
                  </a>
                )}
                {project.visibility && (
                  <span className="quiet">{project.visibility}</span>
                )}
              </p>
            </div>
            <div className="feature-facts">
              <Checklist items={project.highlights} />
              <p className="feature-stack">
                <span className="quiet">Stack</span>{" "}
                {project.technologies.join(", ")}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="more-link">
        <a href={profile.links.github} target="_blank" rel="noreferrer">
          More on GitHub
        </a>
      </p>
    </Section>
  );
}
