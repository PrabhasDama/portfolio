import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { OutLink } from "@/components/ui/primitives";
import { SettlingName } from "@/components/ui/settling-name";
import { ProjectSwitcher } from "@/components/sections/project-switcher";

export function Intro() {
  const items = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    category: project.category,
    shortDescription: project.shortDescription,
    live: project.links.live,
    source: project.links.source,
    visibility: project.visibility,
  }));
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section className="intro" aria-labelledby="intro-title">
      <SettlingName id="intro-title" lines={[first, rest.join(" ")]} />
      <div className="intro-row">
        <p className="intro-where">
          Computer science student at Cal State Long Beach
        </p>
        <div className="intro-copy">
          <p className="intro-lede">
            I build software that has to stay correct while things change
            underneath it: a Bitcoin research terminal that would rather sit
            out than guess, and a nutrition app where one edit has to ripple
            through the whole week.
          </p>
          <ul className="intro-links">
            <li>
              <OutLink href={profile.links.github}>GitHub</OutLink>
            </li>
            <li>
              <OutLink href={profile.links.linkedin}>LinkedIn</OutLink>
            </li>
            <li>
              <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            </li>
            {profile.links.resume && (
              <li>
                <OutLink href={profile.links.resume}>Résumé</OutLink>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="intro-instrument">
        <ProjectSwitcher items={items} />
      </div>
    </section>
  );
}
