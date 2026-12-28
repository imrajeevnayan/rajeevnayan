import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { 
  Database, 
  Cpu, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Share2,
  RefreshCw,
  Server
} from "lucide-react";
import { Section } from "./Section";

const COMPONENTS = [
  { id: "gateway", name: "Spring Cloud Gateway", icon: ShieldCheck, color: "#3B82F6", desc: "Rate limiting & Auth" },
  { id: "service", name: "Microservice (Java 21)", icon: Cpu, color: "#10B981", desc: "Business Logic / Virtual Threads" },
  { id: "cache", name: "Redis Cache", icon: Zap, color: "#EF4444", desc: "Sub-ms Latency Layer" },
  { id: "db", name: "PostgreSQL", icon: Database, color: "#8B5CF6", desc: "Persistent Storage" },
];

export function InteractiveSystemVisualizer() {
  const [activeComp, setActiveComp] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const reduceMotion = useReducedMotion();
  const triggerRequest = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    window.setTimeout(() => setIsProcessing(false), reduceMotion ? 350 : 1800);
  };

  return (
    <Section 
      id="system-visualizer" 
      eyebrow="Interactive architecture walkthrough"
      title="See how a request moves through the system."
      lead="Inspect the gateway, service, cache, and database roles, then watch an illustrative request flow. This is a design walkthrough, not production telemetry."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Interactive Architecture Map */}
        <div className="lg:col-span-8 glass-card rounded-3xl p-8 relative overflow-hidden min-h-[400px]">
          <div className="absolute top-6 left-8 flex items-center gap-2">
            <Server className="size-4 text-aurora-1" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Illustrative service flow</span>
          </div>

          <div className="flex flex-col items-center justify-center h-full gap-12 mt-4">
            <div className="relative flex items-center justify-center w-full max-w-2xl">
              {/* Data Flow Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                <defs>
                  <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="50%" stopColor="#A78BFA" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                {isProcessing && (
                  <motion.path
                    d="M 100,100 L 300,100 L 500,100 L 700,100"
                    stroke="url(#flow-grad)"
                    strokeWidth="3"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                    transition={{ duration: reduceMotion ? 0.01 : 1.6, ease: "linear" }}
                  />
                )}
              </svg>

              <div className="flex items-center justify-between w-full gap-2 sm:gap-8">
                {COMPONENTS.map((comp, idx) => {
                  const Icon = comp.icon;
                  const isActive = activeComp === comp.id;
                  return (
                    <div key={comp.id} className="relative flex flex-col items-center group">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveComp(comp.id)}
                        aria-label={`Inspect ${comp.name}`}
                        aria-pressed={isActive}
                        className={`size-12 xs:size-14 sm:size-20 rounded-2xl flex items-center justify-center transition-all border-2 relative z-10 ${
                          isActive 
                            ? "bg-surface-2 shadow-[0_0_30px_rgba(167,139,250,0.3)]" 
                            : "bg-surface-1 border-border group-hover:border-aurora-1/50"
                        }`}
                        style={isActive ? { borderColor: comp.color } : {}}
                      >
                        <Icon 
                          className={`size-6 sm:size-8 transition-colors ${isActive ? "" : "text-muted-foreground group-hover:text-foreground"}`}
                          style={isActive ? { color: comp.color } : {}}
                        />
                        
                        {isProcessing && (
                          <motion.div 
                            className="absolute -inset-1 rounded-2xl border-2 border-aurora-1/30"
                            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: reduceMotion ? 0.01 : 0.8 }}
                          />
                        )}
                      </motion.button>
                      
                      <p className="mt-3 font-mono text-[9px] sm:text-[10px] uppercase font-bold text-center text-muted-foreground group-hover:text-foreground transition-colors">
                        {comp.name.split(' ')[0]}
                      </p>

                      {idx < COMPONENTS.length - 1 && (
                        <div className="absolute top-1/2 -right-3 sm:-right-8 -translate-y-1/2 flex sm:block">
                          <Share2 className="size-2 sm:size-3 text-border" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={triggerRequest}
              disabled={isProcessing}
              aria-busy={isProcessing}
              aria-live="polite"
              className="px-8 py-3 rounded-full bg-aurora-1 text-primary-foreground font-bold text-sm shadow-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100 flex items-center gap-2"
            >
              {isProcessing ? <RefreshCw className="size-4 animate-spin" /> : <Zap className="size-4" />}
              {isProcessing ? "Processing Request..." : "Simulate Request"}
            </button>
          </div>
        </div>

        {/* Architecture notes */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-card rounded-3xl p-6 border-aurora-1/20">
            <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <Layers className="size-4 text-aurora-1" />
              Design concerns
            </h3>
            <div className="space-y-3 text-xs text-muted-foreground">
              <p><span className="font-medium text-foreground">Gateway</span> applies authentication and rate limits.</p>
              <p><span className="font-medium text-foreground">Service</span> owns the business rules and request lifecycle.</p>
              <p><span className="font-medium text-foreground">Redis + PostgreSQL</span> separate fast reads from durable storage.</p>
            </div>
            <p className="mt-5 border-t border-border pt-4 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Illustration only · no live cluster or telemetry connected</p>
          </div>

          <AnimatePresence mode="wait">
            {activeComp ? (
              <motion.div
                key={activeComp}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card rounded-3xl p-6 border-border/50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-surface-2">
                    {(() => {
                      const Icon = COMPONENTS.find(c => c.id === activeComp)?.icon || Server;
                      return <Icon className="size-5 text-aurora-1" />;
                    })()}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{COMPONENTS.find(c => c.id === activeComp)?.name}</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Component role</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {COMPONENTS.find(c => c.id === activeComp)?.desc}
                </p>
              </motion.div>
            ) : (
              <div className="glass-card rounded-3xl p-8 border-dashed border-border flex flex-col items-center justify-center text-center opacity-60">
                <Layers className="size-8 text-muted-foreground mb-3" />
                <p className="text-xs text-muted-foreground">Select a component to view internal architectural details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
