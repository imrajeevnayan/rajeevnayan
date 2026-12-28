import { BrainCircuit, Boxes, ShieldCheck } from "lucide-react";
import { Section } from "./Section";

const principles = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Use AI where it earns its place",
    body: "Ground model responses in relevant data, make the system's limits clear, and keep a person in the loop for consequential decisions.",
  },
  {
    icon: Boxes,
    number: "02",
    title: "Design for the whole system",
    body: "Treat prompts, retrieval, APIs, storage, and failure paths as one product. A useful demo should have a credible path to production.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Make quality observable",
    body: "Care about latency, correctness, privacy, and cost from the start. Measure the behavior that matters before adding more complexity.",
  },
];

export function AiEraApproach() {
  return (
    <Section
      id="ai-approach"
      eyebrow="Engineering for the AI era"
      title={<>Useful AI starts with <span className="text-aurora">sound systems.</span></>}
      lead="The model is one component. The experience depends on the data, interfaces, safeguards, and engineering decisions around it."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {principles.map(({ icon: Icon, number, title, body }) => (
          <article key={number} className="glass-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <Icon aria-hidden="true" className="size-5 text-aurora-2" strokeWidth={1.7} />
              <span className="font-mono text-xs text-muted-foreground/70">{number}</span>
            </div>
            <h3 className="mt-8 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
