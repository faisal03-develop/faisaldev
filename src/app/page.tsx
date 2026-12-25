import Image from "next/image";
import Link from "next/link";
import { Dots, Facts, Figure } from "@/components/case-study";
import { Footer, Header } from "@/components/chrome";
import { CopyEmail } from "@/components/copy-email";
import { DotField } from "@/components/dot-field";
import { KhataDemo } from "@/components/khata-demo";
import { more, projects, type Project } from "@/content/projects";
import { certificates, experience, services, site } from "@/content/site";

const scenes = projects.filter((p) => p.dots);
const rest = projects.filter((p) => !p.dots);

export default function Home() {
  return (
    <>
      <DotField />
      <div className="hero">
        <Header />
        <section className="wrap split">
          <div className="say">
            <h1>I build web apps, and put AI to work inside them.</h1>
            <p>I’m Faisal Altaf, a full-stack developer in Lahore. Scroll, and the same stars will show you what I have made.</p>
            <div className="actions">
              <a className="btn" href="#work">See the work</a>
              <a className="btn quiet" href="#contact">Get in touch</a>
            </div>
          </div>
          <Dots src="/dots/brain.webp" ratio="880 / 732" alt="A brain drawn in stars, its folds opening into a glowing neural network" pulse />
        </section>
      </div>

      <main>
        <div id="work">{scenes.map((p) => <Scene key={p.slug} project={p} />)}</div>

        <section className="solid">
          <div className="wrap band">
            <h2>More work</h2>
            <ul className="index">
              {rest.map((p) => (
                <li key={p.slug}>
                  <h3><Link href={`/work/${p.slug}`}>{p.name}</Link></h3>
                  <p>{p.summary}</p>
                  <p className="small">{p.stack.slice(0, 4).join(", ")}</p>
                </li>
              ))}
              {more.map((p) => (
                <li key={p.name}>
                  <h3><a href={p.href}>{p.name}</a></h3>
                  <p>{p.text}</p>
                  <p className="small">{p.stack}. Opens GitHub.</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="services" className="wrap band">
            <h2>What I can do for you</h2>
            <ul className="services">
              {services.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p><p className="small">{s.tools}</p></li>)}
            </ul>
          </div>

          <div id="about" className="wrap band about">
            <Image src="/images/faisal.webp" alt="Faisal Altaf smiling with arms folded under strings of lights" width={900} height={1125} />
            <div>
              <h2>About me</h2>
              <p>
                I studied computer science at COMSATS and trained in both halves of what I do: web development and machine
                learning. Most of my projects sit where the two meet.
              </p>
              <p>
                I would rather show you a limit than hide it, so every case study here says what the project does not do. I
                speak English, Urdu and Hindi.
              </p>
              <table className="cv">
                <caption>Experience and education</caption>
                <tbody>
                  {experience.map((e) => <tr key={e.place}><th scope="row">{e.place}</th><td>{e.role}</td><td>{e.when}</td></tr>)}
                </tbody>
              </table>
              <h3>Certificates</h3>
              <ul className="plain">{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>
      </main>

      <section id="contact" className="contact wrap">
        <Dots src="/dots/name.webp" ratio="70 / 33" alt="Faisal Altaf, written in Urdu in stars" />
        <h2>Tell me what you are trying to build</h2>
        <p>A few lines are enough: what it should do, who will use it and when you need it. I’m in Lahore, five hours ahead of UTC.</p>
        <p className="email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        <div className="actions">
          <CopyEmail email={site.email} />
          <a className="btn quiet" href={site.linkedin}>LinkedIn</a>
          <a className="btn quiet" href={site.upwork}>Upwork</a>
        </div>
      </section>
      <Footer />
    </>
  );
}

function Scene({ project }: { project: Project }) {
  const live = project.links.find((l) => !l.href.includes("github.com"));
  return (
    <article className="scene">
      <div className="hold">
        <div className="wrap split">
          <div className="say">
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <p className="small">{project.role && `${project.role}. `}{project.status}</p>
            <div className="actions">
              <Link className="btn quiet" href={`/work/${project.slug}`}>Read the story<span className="sr"> of {project.name}</span></Link>
              {live && <a className="btn quiet" href={live.href}>{live.label}</a>}
            </div>
          </div>
          <Dots {...project.dots!} />
        </div>
      </div>
      <div className="wrap proof">
        {project.slug === "financebot"
          ? <KhataDemo />
          : <div className={project.layout === "pair" ? "pair" : undefined}>
              {project.shots.slice(0, project.layout === "pair" ? 2 : 1).map((s) => <Figure key={s.src} shot={s} />)}
            </div>}
        <Facts facts={project.facts} />
      </div>
    </article>
  );
}
