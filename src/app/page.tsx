import { Study } from "../components/Study";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  CodeXml,
  Braces,
  Workflow,
  PanelsTopLeft,
  Binary,
  ShieldCheck,
  Cpu,
  Boxes,
  GitBranch,
  FolderOpen,
} from "lucide-react";
import { Brand, Navigation, Art, Reveal, Action } from "../components/Motion";
import {
  sections,
  bio,
  interests,
  motto,
  secondary,
  links,
} from "../config/site";
import { work, profile, notes } from "../lib/feed";
import Link from "next/link";
import { Contact, Activity } from "../components/Connect";
export const revalidate = 3600;
import Image from "next/image";
const icons = [
  CodeXml,
  Braces,
  Workflow,
  PanelsTopLeft,
  Binary,
  ShieldCheck,
  Cpu,
  Boxes,
  GitBranch,
];
function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="blockSection">
      <div className="wrap">
        <Reveal>
          <div className="micro tag">{label}</div>
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
export default async function Page() {
  const [projects, stats, articles] = await Promise.all([
    work(),
    profile(),
    notes(),
  ]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <section id="home">
          <div className="wrap hero">
            <Art />
            <div className="copy">
              <div className="micro intro">
                <span />
                Independent Technology / Software / Systems
              </div>
              <h1 aria-label="Understand what's beneath.">
                {["Understand", "What's", "Beneath."].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </h1>
              <p>
                Independent software developer and technology enthusiast
                exploring software engineering, reverse engineering, and the
                deeper mechanisms of computing.
              </p>
              <div className="actions flex gap-4">
                <Action primary />
                <Action />
              </div>
            </div>
            <a className="scroll micro" href="#about">
              <ArrowDown size={18} />
              Scroll to explore
            </a>
          </div>
        </section>
        <Section
          id="about"
          label="01 / The Identity"
          title="Curiosity beyond the interface."
        >
          <div className="bio grid md:grid-cols-2 gap-9">
            <div>
              <p>{bio[0]}</p>
              <aside>
                {motto}
                <small>{secondary}</small>
              </aside>
            </div>
            <div>
              {bio.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Section>
        <Section
          id="expertise"
          label="02 / Areas of Interest"
          title="Exploring the underlying systems."
        >
          <div className="grid md:grid-cols-3">
            {interests.map(([name, text], i) => {
              const Icon = icons[i];
              return (
                <article key={name}>
                  <Icon strokeWidth={1.3} size={30} />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </Section>
        <Section
          id="projects"
          label="03 / Selected Work"
          title="Built through curiosity."
        >
          {projects.length ? (
            <div className="grid md:grid-cols-2">
              {projects.map((p, i) => (
                <article className="project" key={p.name}>
                  {p.image ? (
                    <Image
                      src={p.image}
                      width={1200}
                      height={630}
                      alt={p.alt || p.name}
                    />
                  ) : (
                    <Study index={i} />
                  )}
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <small>{p.stack.join(" / ")}</small>
                  <div className="projectLinks">
                    <Link
                      prefetch={false}
                      aria-label={"Explore " + p.name}
                      href={"/projects/" + p.slug}
                    >
                      Explore project →
                    </Link>
                    <a aria-label={p.name + " on GitHub"} href={p.github}>
                      GitHub ↗
                    </a>
                    {p.demo && <a href={p.demo}>Demo ↗</a>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">
              <FolderOpen size={38} strokeWidth={1} />
              <h3>No public projects listed yet.</h3>
              <a href="#writings">Explore technical notes ↓</a>
            </div>
          )}
          <Activity stats={stats} />{" "}
        </Section>
        <Section
          id="writings"
          label="04 / Technical Notes"
          title="Thoughts, explorations, and discoveries."
        >
          {articles.map((a, i) => {
            const content = (
              <>
                <span className="micro">0{i + 1}</span>
                <h3>{a.title}</h3>
                <span className="micro">
                  Dev.to {a.minutes && " / " + a.minutes + " min"}
                  {!a.url && " / Link pending"}
                </span>
                {a.url && <ArrowUpRight />}
              </>
            );
            return a.url ? (
              <a key={a.title} className="row" href={a.url}>
                {content}
              </a>
            ) : (
              <div key={a.title} className="row">
                {content}
              </div>
            );
          })}
          {links["Dev.to"] ? (
            <a className="btn" href={links["Dev.to"]}>
              Read all articles ↗
            </a>
          ) : (
            <p className="micro mt-10">
              Read all articles · Dev.to profile pending
            </p>
          )}
        </Section>
        <section className="statement">
          <Reveal>
            <blockquote>{motto}</blockquote>
            <p>{secondary}</p>
          </Reveal>
        </section>
        <Section
          id="contact"
          label="05 / Connection"
          title="Have something interesting to build?"
        >
          <p className="max-w-xl">
            For technical discussions, collaborations, project inquiries, or
            meaningful conversations about software and technology.
          </p>
          <div className="connection">
            <Contact />
            <div className="socials">
              {Object.entries(links).map(([k, url]) => (
                <a key={k} href={k === "Email" ? "mailto:" + url : url}>
                  {k === "Email" ? url : k}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <footer>
        <div className="wrap">
          <div className="flex justify-between">
            <Brand />
            <a href="#home" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
          <p>Independent Software Developer · Technology Researcher</p>
          <p>“{motto}”</p>
          <div className="micro flex flex-wrap gap-5 mt-10">
            <span className="mr-auto">
              © {new Date().getFullYear()} Astafofo
            </span>
            {sections.map((n) => (
              <a key={n} href={"#" + n.toLowerCase()}>
                {n}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
