import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  GraduationCap,
  MapPin,
  Award,
  BookOpen,
  ExternalLink,
  Code2,
  FolderGit2,
  Compass,
  ArrowRight,
  Github,
} from "lucide-react";
import { PageShell, SectionHeading } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import {
  profile,
  education,
  skillGroups,
  projects,
  certificates,
  currentlyLearning,
  codingProfiles,
  socials,
} from "@/data/portfolio";
import { pageSeo, aboutProfileJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageSeo({
      path: "/about",
      title: "Jaswant Yuvarajan | About, Education, Skills, Projects & Hackathons",
      description:
        "Jaswant Yuvarajan — Semester 4 B.Tech Computer Science & Engineering student at Amrita Vishwa Vidyapeetham, Chennai. Explore education, technical skills (Java, React, TypeScript), projects (LearnSphere, Hackathon Digest Agent), hackathon achievements, and social profiles.",
    }),
  component: About,
});

const careerInterests = [
  {
    title: "Software & Web Development",
    detail:
      "Designing responsive, accessible web applications with React, TypeScript, Tailwind CSS, Node.js, and Supabase.",
  },
  {
    title: "Algorithms & Problem Solving",
    detail:
      "Strengthening Data Structures & Algorithms in Java and C through consistent daily practice on LeetCode.",
  },
  {
    title: "Software Testing & Quality",
    detail:
      "Applying structured testing and clean code principles to build reliable, maintainable applications.",
  },
  {
    title: "AI Agents & Workflow Automation",
    detail:
      "Building practical AI-powered automation workflows such as Hackathon Digest Agent using n8n and LLM APIs.",
  },
];

function About() {
  return (
    <PageShell variant="curtain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: aboutProfileJsonLd() }}
      />

      {/* 1. Full Name & 2. Professional Introduction */}
      <section className="shell pb-14" aria-labelledby="about-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title={profile.fullName}
              description={profile.intro}
            />
            <p className="mt-3 text-xs sm:text-sm font-mono font-semibold text-primary">
              Semester 4 B.Tech CSE Student · Amrita Vishwa Vidyapeetham, Chennai
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto lg:mx-0 p-2 rounded-3xl border border-border bg-card shadow-xl"
          >
            <img
              src={profile.avatar}
              alt={`${profile.fullName} — Semester 4 B.Tech CSE student at Amrita Vishwa Vidyapeetham, Chennai`}
              loading="eager"
              width={192}
              height={192}
              className="h-48 w-48 rounded-2xl object-cover"
            />
          </motion.div>
        </div>

        {/* Quick Info Grid */}
        <Reveal delay={0.15} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl glass p-6">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
              <MapPin className="h-4 w-4" /> Location
            </div>
            <p className="mt-2 font-display text-base font-semibold">{profile.location}</p>
          </div>
          <div className="rounded-3xl glass p-6">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
              <GraduationCap className="h-4 w-4" /> Institution
            </div>
            <p className="mt-2 font-display text-base font-semibold">
              Amrita Vishwa Vidyapeetham, Chennai
            </p>
          </div>
          <div className="rounded-3xl glass p-6">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
              <BookOpen className="h-4 w-4" /> Degree & Semester
            </div>
            <p className="mt-2 font-display text-base font-semibold">
              B.Tech CSE · Semester 4 (2025 — 2029)
            </p>
          </div>
          <div className="rounded-3xl glass p-6">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
              <Award className="h-4 w-4" /> Core Focus
            </div>
            <p className="mt-2 font-display text-base font-semibold">Web Dev, DSA & Testing</p>
          </div>
        </Reveal>
      </section>

      {/* 3. Education */}
      <section className="shell py-14" aria-labelledby="edu">
        <Reveal>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Education
              </span>
              <h2 id="edu" className="mt-1 font-display text-3xl font-semibold">
                Academic Journey
              </h2>
            </div>
          </div>
        </Reveal>

        <ol className="relative mt-10 space-y-6 border-l border-border pl-6">
          {education.map((e, i) => (
            <motion.li
              key={e.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-border bg-card p-6 lift"
            >
              <span
                aria-hidden
                className="absolute -left-[1.9rem] top-8 h-3 w-3 rounded-full ring-4 ring-background"
                style={{ background: "var(--gradient-hero)" }}
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {e.period}
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                  {e.status}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold">{e.title}</h3>
              <p className="text-xs font-semibold text-muted-foreground">{e.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* 4. Technical Skills */}
      <section className="shell py-14" aria-labelledby="skills-heading">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Code2 className="h-3.5 w-3.5" /> Technical Skills
              </span>
              <h2 id="skills-heading" className="mt-1 font-display text-3xl font-semibold">
                Languages, Frameworks & Tools
              </h2>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline"
            >
              <span>Full skills & coding stats</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.06}>
              <TiltCard className="h-full rounded-3xl glass p-6" intensity={6}>
                <h3 className="font-display text-base font-semibold text-primary">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Projects */}
      <section className="shell py-14" aria-labelledby="projects-heading">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <FolderGit2 className="h-3.5 w-3.5" /> Projects
              </span>
              <h2 id="projects-heading" className="mt-1 font-display text-3xl font-semibold">
                Selected Work
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline"
            >
              <span>Explore all projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <TiltCard
                className="h-full flex flex-col justify-between rounded-3xl border border-border bg-card p-6"
                intensity={6}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-border/50 text-xs font-semibold">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-primary-foreground lift"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-foreground hover:bg-secondary transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Hackathon Achievements */}
      <section className="shell py-14" aria-labelledby="certs">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Achievements
          </span>
          <h2 id="certs" className="mt-1 font-display text-3xl font-semibold">
            Hackathon Achievements & Certificates
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.title + i} delay={i * 0.06}>
              <div className="h-full flex flex-col justify-between rounded-3xl border border-border bg-card p-6 lift">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-primary">
                    {c.date}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.org}</p>
                </div>
                {c.credentialUrl && (
                  <a
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Career Interests */}
      <section className="shell py-14" aria-labelledby="interests">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Compass className="h-3.5 w-3.5" /> Career Interests
          </span>
          <h2 id="interests" className="mt-1 font-display text-3xl font-semibold">
            Focus Areas & Current Learning
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {careerInterests.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <TiltCard className="h-full rounded-3xl border border-border bg-card p-6" intensity={6}>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {currentlyLearning.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl glass p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{c.title}</h3>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {c.progress}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{c.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Social Profile Links */}
      <section className="shell py-14" aria-labelledby="profiles">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Connect
          </span>
          <h2 id="profiles" className="mt-1 font-display text-3xl font-semibold">
            Social Profile Links
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...codingProfiles, ...socials.filter((s) => s.label !== "GitHub")].map((p, i) => (
            <Reveal key={p.label + i} delay={i * 0.06}>
              <a
                href={p.href}
                target={p.href.startsWith("http") ? "_blank" : undefined}
                rel={p.href.startsWith("http") ? "me noreferrer noopener" : undefined}
                className="flex h-full items-center justify-between rounded-3xl glass px-6 py-5 text-sm lift"
              >
                <span className="font-display font-semibold">{p.label}</span>
                <span className="text-muted-foreground">↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap gap-4 items-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-xs sm:text-sm font-semibold text-primary-foreground lift"
            >
              Get In Touch With Jaswant
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
