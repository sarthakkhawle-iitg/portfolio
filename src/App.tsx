import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Mail,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
} from 'lucide-react';
import { CODING_PLATFORMS, HIGHLIGHTS, PROFILE, PROJECTS, STACK } from './data/portfolio';
import { MathMagicPuzzle } from './components/MathMagicPuzzle';
import { AskSarthakAI } from './components/AskSarthakAI';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16 0 1.56-.01 2.81-.01 3.19 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Subtle background grid + soft top glow */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-gradient-to-b from-emerald-500/[0.08] via-emerald-500/[0.02] to-transparent dark:from-emerald-500/[0.11]" />

      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              SK
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="flex items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#puzzle" className="hidden transition-colors hover:text-zinc-950 sm:inline dark:hover:text-zinc-100">
              Maths Magic
            </a>
            <a href="#ask-ai" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
              Ask AI
            </a>
            <a href="#projects" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
              Projects
            </a>
            <a href="#highlights" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
              Highlights
            </a>
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden transition-colors hover:text-zinc-950 sm:inline dark:hover:text-zinc-100"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </nav>
        </div>
      </header>

      <main id="top" className="relative mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
        {/* Hero */}
        <section className="mb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {PROFILE.tagline}
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-50">
            {PROFILE.fullName}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 font-mono text-xs text-zinc-700 transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-500/40"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Interactive Maths Magic Puzzle */}
        <section id="puzzle" className="mb-16 scroll-mt-20">
          <MathMagicPuzzle />
        </section>

        {/* Ask Sarthak's AI */}
        <section id="ask-ai" className="mb-16 scroll-mt-20">
          <AskSarthakAI />
        </section>

        {/* Projects Bento Grid */}
        <section id="projects" className="mb-20 scroll-mt-20">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl font-semibold tracking-tight">Selected Work</h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">4 projects</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md dark:border-zinc-800/90 dark:bg-zinc-900/75 dark:hover:border-emerald-500/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {project.eyebrow}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-hover:border-emerald-500/40 group-hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:group-hover:text-emerald-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-emerald-700 dark:text-zinc-50 dark:group-hover:text-emerald-300">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 space-y-3.5 pt-2">
                  <div className="inline-flex items-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {project.highlight}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-zinc-100/70 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Highlights + Stack Bento */}
        <section id="highlights" className="mb-16 scroll-mt-20">
          <div className="grid gap-5 lg:grid-cols-5">
            {/* Highlights */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white/90 p-6 lg:col-span-3 dark:border-zinc-800/90 dark:bg-zinc-900/75">
              <div className="mb-4 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base font-semibold tracking-tight">Highlights</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.metric}
                    className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                  >
                    <div className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {item.metric}
                    </div>
                    <div className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white/90 p-6 lg:col-span-2 dark:border-zinc-800/90 dark:bg-zinc-900/75">
              <div className="mb-4 flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base font-semibold tracking-tight">Core Stack</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {STACK.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Coding Practice Platforms */}
          <div className="mt-5 rounded-2xl border border-zinc-200/90 bg-white/90 p-6 dark:border-zinc-800/90 dark:bg-zinc-900/75">
            <div className="mb-4 flex items-center gap-2">
              <Code2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-base font-semibold tracking-tight">Problem Solving</h2>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3">
              {CODING_PLATFORMS.map((cp) => (
                <a
                  key={cp.platform}
                  href={cp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 transition-colors hover:border-emerald-500/40 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-emerald-500/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-900 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-300">
                      {cp.platform}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-emerald-500" />
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    @{cp.handle}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cp.stats.map((stat) => (
                      <span
                        key={stat}
                        className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-700 dark:text-emerald-300"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800 dark:text-zinc-400">
          <div>{PROFILE.name} · IIT Guwahati</div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
