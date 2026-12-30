import { lazy, Suspense, useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AuroraBackground } from "@/components/AuroraBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { FloatingNav } from "@/components/FloatingNav";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
const AiChat = lazy(() => import("@/components/AiChat").then((m) => ({ default: m.AiChat })));
const AiChatLauncher = lazy(() => import("@/components/AiChatLauncher").then((m) => ({ default: m.AiChatLauncher })));
const Terminal = lazy(() => import("@/components/Terminal").then((m) => ({ default: m.Terminal })));
const About = lazy(() => import("@/components/About").then((m) => ({ default: m.About })));
const TechStack = lazy(() => import("@/components/TechStack").then((m) => ({ default: m.TechStack })));
const Projects = lazy(() => import("@/components/Projects").then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import("@/components/Experience").then((m) => ({ default: m.Experience })));
const GithubDashboard = lazy(() => import("@/components/GithubDashboard").then((m) => ({ default: m.GithubDashboard })));
const Expertise = lazy(() => import("@/components/Expertise").then((m) => ({ default: m.Expertise })));
const Certifications = lazy(() => import("@/components/Certifications").then((m) => ({ default: m.Certifications })));
const Contact = lazy(() => import("@/components/Contact").then((m) => ({ default: m.Contact })));
const CodingProblemSolving = lazy(() => import("@/components/CodingProblemSolving").then((m) => ({ default: m.CodingProblemSolving })));
const AiDemo = lazy(() => import("@/components/AiDemo").then((m) => ({ default: m.AiDemo })));
const AiEraApproach = lazy(() => import("@/components/AiEraApproach").then((m) => ({ default: m.AiEraApproach })));
const InteractiveSystemVisualizer = lazy(() => import("@/components/InteractiveSystemVisualizer").then((m) => ({ default: m.InteractiveSystemVisualizer })));

import { Footer } from "@/components/Footer";

import { profile, featuredProjects } from "@/data/portfolio";
import { trackEvent } from "@/hooks/use-posthog";

const title = "Rajeev Nayan | Backend Engineer & AI Systems";
const description =
  "Rajeev Nayan is a Java backend engineer building dependable APIs, Spring Boot services, and retrieval systems that connect AI to real data. Explore project architecture, engineering decisions, and source code.";





export const Route = createFileRoute("/")({
  loader: () => undefined,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://www.rajeevnayan.in/" },
      { property: "og:image", content: profile.avatar },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: profile.avatar },
      { name: "twitter:site", content: "@imrajeevnayan" },
    ],
    links: [
      { rel: "canonical", href: "https://www.rajeevnayan.in/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": profile.name,
            "jobTitle": profile.role,
            "url": "https://www.rajeevnayan.in",
            "image": "https://avatars.githubusercontent.com/u/95278277?v=4",
            "description": profile.summary,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "India"
            },
            "sameAs": [
              profile.links.github,
              profile.links.linkedin,
              profile.links.leetcode,
              profile.links.gfg,
              profile.links.instagram,
              profile.links.twitter
            ],
            "knowsAbout": ["Java", "Spring Boot", "Microservices", "System Architecture", "PostgreSQL", "Docker", "AI", "RAG"]
          },
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "name": `${profile.name} | Java Backend Engineer & AI Application Developer`,
            "url": "https://www.rajeevnayan.in/",
            "mainEntity": { "@type": "Person", "name": profile.name, "url": "https://www.rajeevnayan.in/" }
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Featured Engineering Projects",
            "itemListElement": featuredProjects.map((p, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "item": {
                "@type": "SoftwareSourceCode",
                "name": p.title,
                "description": p.description,
                "programmingLanguage": "Java",
                "codeRepository": `https://github.com/imrajeevnayan/${p.repo}`,
                "author": {
                  "@type": "Person",
                  "name": profile.name
                }
              }
            }))
          }
        ]),
      },
    ],
  }),
  component: Index,
  errorComponent: ({ error }) => (
    <div role="alert" className="flex min-h-screen items-center justify-center p-8 text-sm text-muted-foreground">
      {error.message}
    </div>
  ),
  notFoundComponent: () => <div className="p-8">Not found.</div>,
});

function Index() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "`" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    
    // Track page view
    if (typeof window !== "undefined") {
      void trackEvent("$pageview");
    }

    return () => window.removeEventListener("keydown", handleKey);

  }, []);

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <ScrollProgress />

      <FloatingNav onOpenPalette={() => setPaletteOpen(true)} onOpenTerminal={() => setTerminalOpen(true)} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} onOpenTerminal={() => setTerminalOpen(true)} />
      {terminalOpen && <Suspense fallback={null}><Terminal open onClose={() => setTerminalOpen(false)} /></Suspense>}

      <main>
        <Hero />
          <Suspense key="0" fallback={<div className="section-shell h-32" aria-hidden />}><About /></Suspense>
          <Suspense key="1" fallback={<div className="section-shell h-32" aria-hidden />}><TechStack /></Suspense>
          <Suspense key="2" fallback={<div className="section-shell h-32" aria-hidden />}><Experience /></Suspense>
          <Suspense key="3" fallback={<div className="section-shell h-32" aria-hidden />}><CodingProblemSolving /></Suspense>
          <Suspense key="4" fallback={<div className="section-shell h-32" aria-hidden />}><Projects /></Suspense>
          <Suspense key="5" fallback={<div className="section-shell h-32" aria-hidden />}><Expertise /></Suspense>
          <Suspense key="6" fallback={<div className="section-shell h-32" aria-hidden />}><AiEraApproach /></Suspense>
          <Suspense key="7" fallback={<div className="section-shell h-32" aria-hidden />}><InteractiveSystemVisualizer /></Suspense>
          <Suspense key="8" fallback={<div className="section-shell h-32" aria-hidden />}><AiDemo onOpenAiChat={() => setAiChatOpen(true)} /></Suspense>
          <Suspense key="9" fallback={<div className="section-shell h-32" aria-hidden />}><GithubDashboard /></Suspense>
          <Suspense key="10" fallback={<div className="section-shell h-32" aria-hidden />}><Certifications /></Suspense>
          <Suspense key="11" fallback={<div className="section-shell h-32" aria-hidden />}><Contact /></Suspense>

      </main>

      <Suspense fallback={null}>
        <AiChatLauncher onOpen={() => setAiChatOpen(true)} />
        {aiChatOpen && <AiChat open onOpenChange={setAiChatOpen} showLauncher={false} />}
      </Suspense>

      <Footer />
    </div>
  );
}
