import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Database, FileSearch, Layers3, Mail, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/hooks/use-posthog";
import { profile } from "@/data/portfolio";

const pipeline = [
  { icon: FileSearch, label: "Document", detail: "PDF ingestion" },
  { icon: Layers3, label: "Chunk + embed", detail: "Spring AI" },
  { icon: Database, label: "Retrieve", detail: "pgvector" },
  { icon: ShieldCheck, label: "Answer", detail: "Grounded in context" },
];

const proof = [
  { value: "30%", label: "lower API latency", note: "Redis + query tuning" },
  { value: "4", label: "Spring services", note: "deployed with Docker" },
  { value: "15+", label: "secure endpoints", note: "JWT + OAuth2" },
];

const typewriterPhrases = ["intelligent solutions", "reliable AI systems", "backend platforms"];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState(typewriterPhrases[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const phrase = typewriterPhrases[phraseIndex];
    const delay = isDeleting ? 32 : typedText === phrase ? 1400 : 48;
    const timeout = window.setTimeout(() => {
      if (isDeleting && typedText.length > 0) {
        setTypedText((current) => current.slice(0, -1));
      } else if (isDeleting) {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % typewriterPhrases.length);
      } else if (typedText === phrase) {
        setIsDeleting(true);
      } else {
        setTypedText(phrase.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, phraseIndex, reduceMotion, typedText]);

  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-15rem] top-12 size-[34rem] rounded-full bg-aurora-1/10 blur-[100px]" />
      <div aria-hidden="true" className="hero-signal pointer-events-none absolute left-[8%] top-[28%] size-40 rounded-full bg-aurora-2/10 blur-[70px]" />
      <div id="hero" className="section-shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="max-w-3xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
            >
              <img
                src={profile.avatar}
                width={36}
                height={36}
                fetchPriority="high"
                alt=""
                className="size-9 rounded-full border border-border object-cover"
              />
              <span className="sr-only">Rajeev Nayan, located in India</span>
              <span className="size-2 rounded-full bg-chart-5" />
              Backend engineering <span className="text-border">/</span> AI systems
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04 }}
              className="max-w-4xl text-[clamp(3rem,5.6vw,5.35rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-balance"
            >
              Engineering scalable systems. <span className="text-aurora">Building{" "}<span className="typewriter-track align-baseline"><span aria-hidden="true" className="typewriter-caret">{reduceMotion ? "intelligent solutions" : typedText}</span><span aria-hidden="true" className="typewriter-reserve">intelligent solutions</span></span><span className="sr-only">intelligent solutions</span>.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
            >
              I&apos;m {profile.name}, a Java backend engineer building reliable APIs, distributed services, and retrieval systems that connect language models to real data.
            </motion.p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
                Explore selected work <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href="#ai-demo" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary">
                See the RAG walkthrough <ArrowUpRight className="size-4 text-aurora-2" />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer noopener" className="min-h-12 px-3 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                Resume
              </a>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-chart-5" />Open to backend engineering roles</span>
              <span className="hidden text-border sm:inline">/</span>
              <span>{profile.location}</span>
              <a href={`mailto:${profile.email}`} onClick={() => void trackEvent("hero_contact_clicked")} className="inline-flex items-center gap-1.5 text-foreground underline-offset-4 hover:underline">
                <Mail className="size-3.5" /> Start a conversation
              </a>
            </div>
          </div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            aria-label="Featured AI engineering project: PDF RAG with Spring AI"
            className="relative mx-auto w-full max-w-[570px]"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-aurora-1/15 rotate-2" />
            <div className="relative overflow-hidden rounded-[1.65rem] border border-border bg-surface-1/90 p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-aurora-1/10 text-aurora-2"><Layers3 className="size-4" /></span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Selected build / 01</p>
                    <p className="mt-0.5 text-xs font-medium">AI engineering</p>
                  </div>
                </div>
                <span className="rounded-full border border-chart-5/30 bg-chart-5/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-chart-5">Spring AI</span>
              </div>

              <div className="py-7 sm:py-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aurora-2">PDF RAG · project architecture</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Answers with a paper trail.</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">A document pipeline that retrieves relevant passages before the model responds.</p>
              </div>

              <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {pipeline.map(({ icon: Icon, label, detail }, index) => (
                  <motion.li
                    key={label}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + index * 0.08, duration: 0.35 }}
                    className="relative min-h-[104px] rounded-xl border border-border/70 bg-background/65 p-3 transition-colors hover:border-aurora-1/35"
                  >
                    <span className="font-mono text-[9px] text-muted-foreground/70">0{index + 1}</span>
                    <Icon aria-hidden="true" className="mt-2 size-4 text-aurora-2" strokeWidth={1.7} />
                    <p className="mt-2 text-[11px] font-semibold">{label}</p>
                    <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">{detail}</p>
                  </motion.li>
                ))}
              </ol>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["Java", "Spring Boot", "pgvector"].map((item) => <span key={item} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[9px] text-muted-foreground">{item}</span>)}
                </div>
                <a href={`${profile.links.github}/pdf-rag-spring-ai`} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-aurora-2">
                  Inspect the source <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item.label} className="bg-background/85 px-5 py-5 sm:px-7">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight">{item.value}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{item.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
