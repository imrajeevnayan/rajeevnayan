import { Database, Gauge, ShieldCheck } from "lucide-react";

export function SystemStatusTicker() {
  const focus = [
    { icon: ShieldCheck, label: "Secure APIs" },
    { icon: Database, label: "Data grounded AI" },
    { icon: Gauge, label: "Measured performance" },
  ];
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-border/30 py-5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/80" aria-label="Engineering focus">
      <span className="text-aurora-2">Engineering focus</span>
      {focus.map(({ icon: Icon, label }) => (
        <span key={label} className="inline-flex items-center gap-2">
          <Icon aria-hidden="true" className="size-3.5 text-aurora-1" /> {label}
        </span>
      ))}
    </div>
  );
}
