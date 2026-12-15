import { Section } from "@/components/ui/primitives";
import { education } from "@/data/experience";

const stack = [
  ["Languages", "TypeScript, Python, SQL"],
  ["Frontend", "Next.js, React, Tailwind"],
  ["Backend", "FastAPI, Supabase, SQLAlchemy"],
  ["Data", "PostgreSQL, Alembic"],
  ["Testing", "pytest, Vitest, Playwright"],
  ["Infra", "Vercel, GitHub"],
];

export function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="about-copy">
          <p>
            I’m working toward a {education.degree} at {education.institution}.
            The biggest thing CalTrack taught me is that adding a feature is the
            easy part. Making it behave alongside everything that’s already
            there (the state, the data relationships, the units, the edge
            cases) is the actual work. Sentinel pushed the same idea further: if
            a number can’t be backed up, it shouldn’t be on the screen.
          </p>
          <p>
            I care about the whole product: how it works, how it feels to use,
            and whether the pieces still make sense together after the tenth
            feature.
          </p>
        </div>
        <dl className="stack-list">
          {stack.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
