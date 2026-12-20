import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import profile from "@/data/profile.json";
import publications from "@/data/publications.json";
import writing from "@/data/writing.json";
import { Container } from "@/components/Container";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { WritingCard } from "@/components/WritingCard";

const areas = [
  "Metagenomics",
  "Pangenomics",
  "Multi-omics",
  "Host–microbe interactions",
  "3D cell models",
  "Patient-derived organoids",
  "High-content imaging",
  "Mouse models",
  "Translational microbiome research",
];
const now = [
  {
    title: "Microbial foods and metabolic health",
    text: "I am setting up new projects on microbial foods, the microbiome and metabolic health, from in vitro and in vivo studies to clinical trials.",
  },
  {
    title: "Nutrition-focused clinical studies",
    text: "I help plan clinical studies: turning a biological hypothesis into endpoints, a sampling plan, biomarker and omics readouts, and the analysis that follows.",
  },
  {
    title: "Supervision",
    text: "I supervise two PhD students, recruit the students for the new projects, and support MSc and BSc projects from wet-lab design to analysis and writing.",
  },
  {
    title: "AI in everyday research",
    text: "I build AI-assisted workflows for analysis and literature work, with checks that keep the results open to scrutiny. My latest preprint benchmarks protein language models.",
  },
];
const contacts = [
  { label: "Google Scholar", href: profile.links.googleScholar },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Email", href: `mailto:${profile.links.email}` },
  { label: "GitHub", href: profile.links.github },
];
export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <section className="hero">
          <Container>
            <p
              className="hero-tagline fade-in"
              style={{ "--delay": "0.1s" } as React.CSSProperties}
            >
              {profile.tagline}
            </p>
            <h1
              className="hero-headline fade-in"
              style={{ "--delay": "0.3s" } as React.CSSProperties}
            >
              {profile.name}
            </h1>
            <div
              className="contact-pills fade-in"
              style={{ "--delay": "0.55s" } as React.CSSProperties}
            >
              {contacts.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className={
                    label === "Email" ? "pill-link primary" : "pill-link"
                  }
                >
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </Container>
        </section>
        <section id="about" className="band band-first">
          <Container className="split">
            <h2 className="section-heading">About me</h2>
            <div className="about-copy">
              {profile.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Container>
        </section>
        <section id="now" className="band band-soft">
          <Container className="split">
            <div className="split-side">
              <h2 className="section-heading">What I’m doing now</h2>
              <p className="now-lead">
                Co-PI at DTU BRIGHT, Technical University of Denmark, since
                September 2026. I finished my PhD there in May 2026.
              </p>
            </div>
            <div className="now-grid">
              {now.map((item) => (
                <article className="now-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section className="band band-teal band-compact">
          <Container className="split">
            <div className="split-side">
              <h2 className="section-heading">Areas &amp; working style</h2>
              <p className="areas-note">
                Open to collaboration on data-driven microbiome projects,
                especially where sequencing, multi-omics, imaging, and model
                systems need to be tied back to a clear biological question.
              </p>
            </div>
            <ul className="pills">
              {areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </Container>
        </section>
        <section className="band">
          <Container className="split">
            <div className="split-side">
              <h2 className="section-heading">Recent papers</h2>
              <Link className="text-link" href="/publications/">
                All publications <ArrowRight size={17} />
              </Link>
            </div>
            <div className="paper-list">
              {publications
                .filter((p) => p.year === 2026)
                .map((pub) => (
                  <article key={pub.links.doi}>
                    <p className="publication-venue">
                      {pub.venue} · {pub.year}
                    </p>
                    <h3>
                      <a href={pub.links.doi} target="_blank" rel="noreferrer">
                        {pub.title} <ArrowUpRight size={17} />
                      </a>
                    </h3>
                  </article>
                ))}
            </div>
          </Container>
        </section>
        <section id="writing" className="band band-soft">
          <Container>
            <h2 className="section-heading posts-heading">Recent posts</h2>
            <div className="reading-grid">
              {writing.posts.map((post) => (
                <WritingCard key={post.id} post={post} />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
