import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "../../../lib/feed";
import { Study } from "../../../components/Study";
import { domain, links } from "../../../config/site";
import { projects } from "../../../config/projects";
import { slugFor } from "../../../lib/feed";
import { articles } from "../../../config/articles";
export const revalidate = 3600;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: slugFor(p.github) }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return (await work()).find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  const title = p.name + " — Astafofo",
    url = domain + "/projects/" + p.slug,
    description = p.description,
    images = [domain + "/share.jpg"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
const details = [
  [
    "Volume identifiers",
    "A drive letter points to a volume. The identifier this utility displays belongs to the formatted volume, so it can differ from the physical disk’s hardware serial number.",
    "Compare the hexadecimal output with the volume information Windows displays for C:.",
    3,
  ],
  [
    "Reading the first bytes",
    "Changing a filename from picture.png to picture.txt leaves the bytes intact. A PNG begins with 89 50 4E 47 0D 0A 1A 0A. That sequence is a stronger clue than the extension.",
    "Rename a copy of a PNG and compare the results. A matching signature alone cannot establish that the whole file is valid.",
    2,
  ],
  [
    "Tracking changes",
    "A file can keep its name while its contents change. Integrity monitoring makes those changes easier to review by comparing the current state with an earlier one.",
    "Use a disposable text file. Edit one character, save it and review the change log.",
    2,
  ],
  [
    "Interpreting outliers",
    "An anomaly score measures how unusual an observation looks to a model. A legitimate backup can look unusual too, particularly if it runs at a new time.",
    "Compare the models on the same sample data and examine the observations where their results disagree.",
    5,
  ],
] as const;
export default async function Project(props: Props) {
  const p = await find(props),
    info = details[p.index],
    next = (await work())[(p.index + 1) % (await work()).length];
  return (
    <main className="detail wrap">
      <Link className="micro" href="/#projects">
        ← Astafofo / Selected work
      </Link>
      <div className="detailGrid">
        <div>
          <small>
            {p.stack.join(" / ")}{" "}
            {p.stars != null && " · " + p.stars + " stars"}
          </small>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <a href={p.github} className="btn light">
            View on GitHub ↗
          </a>
        </div>
        <Study index={p.index} />
      </div>
      {info && (
        <section>
          <h2>{info[0]}</h2>
          <p>{info[1]}</p>
          <p>{info[2]}</p>
          <a href={articles[info[3]].url}>
            Read more — {articles[info[3]].title} ↗
          </a>
        </section>
      )}
      <div className="nextProject">
        <a href={links.GitHub}>All repositories ↗</a>
        <Link href={"/projects/" + next.slug}>Next / {next.name} →</Link>
      </div>
    </main>
  );
}
