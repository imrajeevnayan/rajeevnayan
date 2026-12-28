import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section id={id} className={`portfolio-section relative isolate scroll-mt-28 py-20 sm:py-24 lg:py-28 ${className || ""}`}>
      <div className="section-shell relative z-10">
        {(eyebrow || title || lead) && (
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-72px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="section-heading mx-auto max-w-3xl text-center lg:mx-0 lg:text-left"
          >
            {eyebrow && (
              <span className="section-eyebrow inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-aurora-2 sm:text-[11px]">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-aurora-2 shadow-[0_0_12px_var(--aurora-2)]" />
                {eyebrow}
              </span>
            )}
            {title && <h2 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-balance">{title}</h2>}
            {lead && <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0">{lead}</p>}
          </motion.header>
        )}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
