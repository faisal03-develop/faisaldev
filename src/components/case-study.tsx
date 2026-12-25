import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { Footer, Header } from "./chrome";
import { DotField } from "./dot-field";

const WEIGHTS: [string, number, string][] = [
  ["Momentum", 30, "how fast mentions are growing"],
  ["Relevance", 25, "how close it is to your field"],
  ["Engagement", 20, "votes or searches, compared within one source"],
  ["Credibility", 15, "how reliable the sources are"],
  ["Novelty", 10, "how new the story is"],
];

export function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [first, ...others] = project.shots;

  return (
    <>
      <DotField />
      <Header />
      <section className={project.dots ? "wrap split title" : "wrap title"}>
        <div className="say">
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="actions">
            {project.links.map((l) => <a key={l.href} className="btn quiet" href={l.href}>{l.label}</a>)}
          </div>
        </div>
        {project.dots && <Dots {...project.dots} />}
      </section>

      <main className="solid">
        <div className="wrap study">
          {first && <Figure shot={first} priority />}
          <Facts facts={project.facts} />
          {project.flow && <Flow steps={project.flow} />}
          <div className="body">
            <div>
              {project.story.map((s) => (
                <section key={s.heading}>
                  <h2>{s.heading}</h2>
                  {s.text.map((t) => <p key={t}>{t}</p>)}
                  {s.heading === "A score you can check" && (
                    <ul className="weights">
                      {WEIGHTS.map(([name, pct, what]) => (
                        <li key={name}><b>{name}, {pct}%</b><i style={{ width: `${pct * 3}%` }} /><span>{what}</span></li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              {project.built && (
                <section>
                  <h2>What it includes</h2>
                  <dl className="built">{project.built.map((b) => <div key={b.title}><dt>{b.title}</dt><dd>{b.text}</dd></div>)}</dl>
                </section>
              )}
              <section>
                <h2>{project.role ? "Good to know" : "What it does not do"}</h2>
                <ul>{project.limits.map((l) => <li key={l}>{l}</li>)}</ul>
              </section>
            </div>
            <aside>
              <h2>Status</h2><p>{project.status}</p>
              {project.role && <><h2>My role</h2><p>{project.role}</p></>}
              {project.stack.length > 0 && <><h2>Built with</h2><ul className="plain">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul></>}
            </aside>
          </div>
          {others.length > 0 && <div className="pair">{others.map((s) => <Figure key={s.src} shot={s} />)}</div>}
          <p className="next">Next: <Link href={`/work/${next.slug}`}>{next.name}</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** A place on the page where the dots gather into a picture. */
export function Dots({ src, ratio, alt, pulse }: NonNullable<Project["dots"]> & { pulse?: boolean }) {
  return <div className="dots" data-dots={src} data-pulse={pulse ? "" : undefined} style={{ aspectRatio: ratio }} role="img" aria-label={alt} />;
}

export function Facts({ facts }: { facts: Project["facts"] }) {
  return <dl className="facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>;
}

export function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow" aria-label="How it works, start to finish">{steps.map((s) => <li key={s}>{s}</li>)}</ol>;
}

export function Figure({ shot: { caption, ...img }, priority }: { shot: Project["shots"][number]; priority?: boolean }) {
  return <figure><Image {...img} alt={img.alt} priority={priority} /><figcaption>{caption}</figcaption></figure>;
}
