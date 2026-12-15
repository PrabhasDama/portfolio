import { PageTransition } from "@/components/ui/page-transition";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { BackLink, OutLink } from "@/components/ui/primitives";
import { SystemGraph } from "@/components/graph/system-graph";
import { SentinelSim } from "@/components/graph/sentinel-sim";
import { Checklist } from "@/components/ui/checklist";
import { Footer } from "@/components/sections/footer";

const pretty = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function ProjectCaseStudy({ project }: { project: Project }) {
  const written = project.sections.filter((section) => !section.placeholder);
  const pending = project.sections.filter((section) => section.placeholder);
  return (
    <PageTransition>
      <main id="main" className="page">
        <header className="page-header case-header">
          <BackLink href="/#work">All work</BackLink>
          <h1>{project.name}</h1>
          <p className="page-lede">{project.longDescription}</p>
          <dl className="case-facts">
            {project.category && (
              <div>
                <dt>Type</dt>
                <dd>{project.category}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            {project.links.live && (
              <div>
                <dt>Live</dt>
                <dd>
                  <OutLink href={project.links.live}>
                    {pretty(project.links.live)}
                  </OutLink>
                </dd>
              </div>
            )}
            {project.links.source && (
              <div>
                <dt>Source</dt>
                <dd>
                  <OutLink href={project.links.source}>
                    {pretty(project.links.source)}
                  </OutLink>
                </dd>
              </div>
            )}
            {project.visibility && (
              <div>
                <dt>Code</dt>
                <dd>{project.visibility}</dd>
              </div>
            )}
            {project.technologies.length > 0 && (
              <div className="case-facts-wide">
                <dt>Stack</dt>
                <dd>{project.technologies.join(", ")}</dd>
              </div>
            )}
          </dl>
        </header>

        <div className="case-layout">
          <nav className="case-toc" aria-label="Sections">
            <ul>
              {written.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="case-body">
            <section className="case-section">
              <h2>What it has</h2>
              <Checklist items={project.highlights} />
            </section>
            {written.map((section) => (
              <section key={section.id} id={section.id} className="case-section">
                <h2>{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {project.slug === "caltrack" && section.id === "problem" && (
                  <figure className="case-graph">
                    <SystemGraph label="How CalTrack’s modules connect" />
                    <figcaption>
                      A simplified model, not the production code. Click a module
                      to see what has to recompute when it changes.
                    </figcaption>
                  </figure>
                )}
                {project.slug === "sentinel" && section.id === "approach" && (
                  <figure className="case-graph">
                    <SentinelSim />
                    <figcaption>
                      Synthetic prices and simplified volatility and order flow;
                      the gate order and tier thresholds follow Sentinel’s rules.
                      Not real data and not a performance record.
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            {pending.length > 0 && (
              <section className="case-section case-pending">
                <h2>
                  {written.length ? "Still being written" : "Write-up in progress"}
                </h2>
                <p>
                  {written.length
                    ? "These parts of the story aren’t documented yet: "
                    : "I haven’t written this one up yet. It will cover "}
                  {pending.map((section) => section.title.toLowerCase()).join(", ")}
                  .
                </p>
              </section>
            )}
            <ProjectGallery project={project} />
            <p className="more-link">
              <Link href="/#work">Back to all work</Link>
            </p>
          </div>
        </div>
        <Footer />
      </main>
    </PageTransition>
  );
}
