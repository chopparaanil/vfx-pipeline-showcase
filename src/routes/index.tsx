import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import heroBg from "@/assets/hero-bg.jpg";
import posterAgatha from "@/assets/poster-agatha.jpg";
import posterDevara from "@/assets/poster-devara.jpg";
import posterWakanda from "@/assets/poster-wakanda.jpg";
import posterVillage from "@/assets/poster-village.jpg";
import posterStree from "@/assets/poster-stree.jpg";
import posterRRR from "@/assets/poster-rrr.jpg";
import posterKGF2 from "@/assets/poster-kgf2.jpg";
import posterKalki from "@/assets/poster-kalki.jpg";
import posterEcho from "@/assets/poster-echo.jpg";
import posterBlackMirror from "@/assets/poster-blackmirror.jpg";
import posterExtraction from "@/assets/poster-extraction.jpg";
import anudeeppPortrait from "@/assets/anudeepp.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anudeepp Reddy putta — VFX Render Wrangler & Pipeline Support" },
      {
        name: "description",
        content:
          "Portfolio of Anudeepp Reddy putta, Render Wrangler and Pipeline Support engineer with 5+ years at Digital Domain India supporting Hollywood VFX productions.",
      },
      { property: "og:title", content: "Anudeepp Reddy putta — VFX Render Wrangler & Pipeline Support" },
      {
        property: "og:description",
        content:
          "Portfolio of Anudeepp Reddy putta, Render Wrangler and Pipeline Support engineer with 5+ years at Digital Domain India supporting Hollywood VFX productions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SKILLS = [
  "Render Wrangler",
  "Production Support",
  "Pipeline Support",
  "Linux",
  "Python",
  "ShotGrid",
  "Autodesk Maya",
  "Nuke",
  "Houdini",
  "Deadline",
  "Git",
  "Bash",
  "Troubleshooting",
  "Workflow Automation",
  "Asset Management",
];

const PROJECTS = [
  {
    title: "Agatha All Along",
    year: "2024",
    role: "Render Wrangler • Production Support • Pipeline Support",
    studio: "Digital Domain",
    poster: posterAgatha,
    description:
      "Supported rendering operations, production workflows, and pipeline tools across multiple episodes, ensuring smooth artist workflows and timely deliveries.",
  },
  {
    title: "Devara Part 1",
    year: "2024",
    role: "Render Wrangler • Production Support",
    studio: "Digital Domain",
    poster: posterDevara,
    description:
      "Managed render jobs, resolved production issues, and supported artists during VFX production.",
  },
  {
    title: "Black Panther: Wakanda Forever",
    year: "2022",
    role: "Pipeline & Technical Support",
    studio: "Digital Domain",
    poster: posterWakanda,
    description:
      "Provided pipeline support, troubleshooting, production assistance, and technical solutions for VFX teams working on Marvel's blockbuster production.",
  },
  {
    title: "The Village",
    year: "2025",
    role: "Render Wrangler • Pipeline Support",
    studio: "Digital Domain",
    poster: posterVillage,
    description:
      "Handled render farm scheduling and pipeline troubleshooting across atmospheric horror sequences and heavy simulation shots.",
  },
  {
    title: "Stree",
    year: "2018",
    role: "Production Support",
    studio: "Digital Domain",
    poster: posterStree,
    description:
      "Supported artists with shot management, data wrangling and daily delivery workflows throughout the production.",
  },
  {
    title: "RRR",
    year: "2022",
    role: "Render Wrangler • Production Support",
    studio: "Digital Domain",
    poster: posterRRR,
    description:
      "Monitored large-scale render submissions for fire, crowd and destruction shots, keeping heavy frames on schedule.",
  },
  {
    title: "KGF Chapter 2",
    year: "2022",
    role: "Render Wrangler",
    studio: "Digital Domain",
    poster: posterKGF2,
    description:
      "Managed render queues and farm resources for dust, smoke and large environment extension sequences.",
  },
  {
    title: "Kalki 2898 AD",
    year: "2024",
    role: "Render Wrangler • Pipeline Support",
    studio: "Digital Domain",
    poster: posterKalki,
    description:
      "Supported sci-fi environment and FX rendering at scale, optimising job distribution and resolving pipeline blockers.",
  },
  {
    title: "Echo",
    year: "2024",
    role: "Production Support • Pipeline Support",
    studio: "Digital Domain",
    poster: posterEcho,
    description:
      "Provided episodic production support, asset tracking and pipeline tooling assistance for the series.",
  },
  {
    title: "Black Mirror",
    year: "2023",
    role: "Pipeline & Technical Support",
    studio: "Digital Domain",
    poster: posterBlackMirror,
    description:
      "Delivered technical support and pipeline troubleshooting for high-concept episodic visual effects work.",
  },
  {
    title: "Extraction",
    year: "2020",
    role: "Render Wrangler • Production Support",
    studio: "Digital Domain",
    poster: posterExtraction,
    description:
      "Wrangled renders for action, environment and cleanup shots while supporting artists through tight delivery windows.",
  },
];

const TIMELINE = [
  { year: "2018", title: "Stree", note: "Production Support" },
  { year: "2020", title: "Extraction", note: "Render Wrangler • Production Support" },
  { year: "2022", title: "Black Panther: Wakanda Forever", note: "Pipeline & Technical Support" },
  { year: "2022", title: "RRR", note: "Render Wrangler • Production Support" },
  { year: "2022", title: "KGF Chapter 2", note: "Render Wrangler" },
  { year: "2023", title: "Black Mirror", note: "Pipeline & Technical Support" },
  { year: "2024", title: "Agatha All Along", note: "Render Wrangler • Production • Pipeline" },
  { year: "2024", title: "Devara Part 1", note: "Render Wrangler • Production Support" },
  { year: "2024", title: "Kalki 2898 AD", note: "Render Wrangler • Pipeline Support" },
  { year: "2024", title: "Echo", note: "Production Support • Pipeline Support" },
  { year: "2025", title: "The Village", note: "Render Wrangler • Pipeline Support" },
];

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" },
  { id: "timeline", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

function Index() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      {/* Nav */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "py-6"
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6">
          <a href="#top" className="min-w-0">
            <span className="block truncate font-display text-sm font-bold tracking-[0.3em] text-foreground uppercase">
              Anudeepp Reddy putta
            </span>
            <span className="block truncate text-[11px] tracking-widest text-primary uppercase">
              VFX Pipeline
            </span>
          </a>
          <nav className="hidden shrink-0 items-center gap-7 md:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-primary"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
        <img
          src={heroBg}
          alt="Dark render farm corridor with glowing blue server racks"
          width={1920}
          height={1088}
          className="animate-slow-zoom absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_85%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/80" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]">
          <div className="animate-scan h-px w-full bg-primary" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 py-32">
          <p className="animate-fade-up text-xs tracking-[0.45em] text-primary uppercase">
            Digital Domain India · 5+ Years
          </p>
          <h1
            className="animate-fade-up glow-text mt-6 max-w-4xl font-display text-4xl leading-[1.05] font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Bringing Hollywood <span className="text-primary">Visual Effects</span> to Life
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Render Wrangler, Production Support, and Pipeline Support Engineer with 5+ years of
            experience at Digital Domain India, supporting large-scale Hollywood and international
            productions.
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#projects"
              className="rounded-md bg-primary px-7 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground uppercase shadow-[var(--glow)] transition-transform duration-300 hover:scale-[1.03]"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="glass rounded-md px-7 py-3.5 text-sm font-semibold tracking-wide text-foreground uppercase transition-colors duration-300 hover:text-primary"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" label="01 — About" title="About Me">
        <div className="grid gap-10 lg:grid-cols-[auto_1.2fr_1fr] lg:items-start">
          <Reveal>
            <div className="glass relative w-full max-w-[280px] overflow-hidden rounded-xl">
              <img
                src={anudeeppPortrait}
                alt="Portrait of Anudeepp Reddy putta wearing a Digital Domain India shirt"
                loading="lazy"
                width={703}
                height={782}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I am <span className="text-foreground">Anudeepp Reddy putta</span>, a VFX production and
              pipeline professional with over five years of experience at Digital Domain India. I
              specialise in Render Wrangling, Production Support, Pipeline Support, render farm
              monitoring, troubleshooting, automation, and ensuring efficient delivery of high-end
              VFX projects.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["5+", "Years Experience"],
                ["11", "Featured Titles"],
                ["24/7", "Farm Monitoring"],
                ["DD", "Digital Domain India"],
              ].map(([v, l]) => (
                <div key={l} className="glass rounded-lg p-5">
                  <div className="font-display text-2xl font-bold text-primary">{v}</div>
                  <div className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" label="02 — Capabilities" title="Skills & Tools">
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((s, i) => (
            <Reveal key={s} delay={i * 40}>
              <span className="glass block rounded-full px-5 py-2.5 text-sm text-foreground transition-colors duration-300 hover:border-primary hover:text-primary">
                {s}
              </span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" label="03 — Selected Work" title="Featured Projects">
        <div className="grid gap-8 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 140}>
              <article className="glass group h-full overflow-hidden rounded-xl">
                <div className="relative aspect-2/3 overflow-hidden">
                  <img
                    src={p.poster}
                    alt={`Cinematic key art representing ${p.title}`}
                    loading="lazy"
                    width={768}
                    height={1152}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded bg-background/70 px-2.5 py-1 font-display text-[11px] tracking-widest text-primary">
                    {p.year}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-xs tracking-wider text-primary uppercase">{p.role}</p>
                  <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                    {p.studio}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section id="gallery" label="04 — Gallery" title="Cinematic Gallery">
        <div className="space-y-8">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="group relative overflow-hidden rounded-xl">
                <div className="h-[320px] w-full sm:h-[460px]">
                  <img
                    src={p.poster}
                    alt={`Large cinematic key art for ${p.title}`}
                    loading="lazy"
                    width={768}
                    height={1152}
                    className="h-full w-full object-cover object-center transition-transform duration-[1400ms] group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-10">
                  <h3 className="font-display text-2xl font-black text-foreground sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.25em] text-primary uppercase">
                    {p.year} · {p.studio}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <p className="text-xs leading-relaxed text-muted-foreground">
            Gallery images are original, non-official artistic interpretations created for this
            portfolio. All film titles, characters, logos and official promotional artwork remain
            copyrighted material belonging to their respective studios and rights holders. No
            ownership of, or affiliation with, those properties is claimed or implied.
          </p>
        </div>
      </Section>

      {/* Timeline */}
      <Section id="timeline" label="05 — Journey" title="Production Timeline">
        <div className="relative border-l border-border pl-8">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.title} delay={i * 140}>
              <div className="relative pb-10">
                <span className="absolute top-2 -left-[38px] h-3 w-3 rounded-full bg-primary shadow-[var(--glow)]" />
                <div className="font-display text-sm tracking-[0.3em] text-primary">{t.year}</div>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" label="06 — Experience" title="Experience">
        <Reveal>
          <div className="glass grid gap-4 rounded-xl p-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Digital Domain India
              </h3>
              <p className="mt-2 text-sm tracking-wider text-primary uppercase">
                Render Wrangler | Production Support | Pipeline Support
              </p>
            </div>
            <span className="font-display text-3xl font-black text-foreground">5+ Years</span>
          </div>
        </Reveal>
      </Section>

      {/* Contact */}
      <Section id="contact" label="07 — Contact" title="Get In Touch">
        <Reveal>
          <div className="glass rounded-xl p-10 text-center">
            <h3 className="font-display text-3xl font-black text-foreground">Anudeepp Reddy putta</h3>
            <p className="mt-3 text-sm tracking-[0.3em] text-primary uppercase">
              VFX Pipeline Professional
            </p>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Available for render wrangling, production support and pipeline engineering
              collaborations on feature, episodic and international VFX productions.
            </p>
          </div>
        </Reveal>
      </Section>

      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Supporting world-class visual effects through production excellence, render management,
            and pipeline innovation.
          </p>
          <p className="mt-6 text-xs tracking-[0.3em] text-muted-foreground uppercase">
            © {new Date().getFullYear()} Anudeepp Reddy putta
          </p>
        </div>
      </footer>
    </div>
  );
}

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
    <section id={id} className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.4em] text-primary uppercase">{label}</p>
          <h2 className="mt-4 mb-12 font-display text-3xl font-black text-foreground sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
