"use client";

import { Flame, HeartPulse, ShieldAlert } from "lucide-react";

interface EmergencyNumberProps {
  service: "police" | "fire" | "medical";
  number: string;
}

const serviceConfig = {
  police: {
    label: "Police",
    icon: <ShieldAlert className="size-6" />,
    borderClass: "border-police/40",
    bgClass: "bg-police/20",
    textClass: "text-police",
    accentGradient: "from-police/60 to-police/0",
    shadowClass: "hover:shadow-police/20",
  },
  fire: {
    label: "Fire",
    icon: <Flame className="size-6" />,
    borderClass: "border-fire/40",
    bgClass: "bg-fire/20",
    textClass: "text-fire",
    accentGradient: "from-fire/60 to-fire/0",
    shadowClass: "hover:shadow-fire/20",
  },
  medical: {
    label: "Medical",
    icon: <HeartPulse className="size-6" />,
    borderClass: "border-medical/40",
    bgClass: "bg-medical/20",
    textClass: "text-medical",
    accentGradient: "from-medical/60 to-medical/0",
    shadowClass: "hover:shadow-medical/20",
  },
} as const;

export function EmergencyNumber({ service, number }: EmergencyNumberProps) {
  const config = serviceConfig[service];

  return (
    <a
      href={`tel:${number}`}
      aria-label={`Call ${config.label} at ${number}`}
      className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border-2 p-4 transition-all duration-200 active:scale-[0.98] hover:scale-[1.02] hover:shadow-lg motion-reduce:hover:scale-100 ${config.borderClass} ${config.bgClass} ${config.textClass} ${config.shadowClass}`}
    >
      {/* Gradient overlay for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10" />

      {/* Bottom accent line */}
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r ${config.accentGradient}`} />

      <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl bg-current/10 ring-2 ring-current/20 transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100">
        {config.icon}
      </div>
      <div className="relative flex flex-col">
        <span className="text-xs font-medium uppercase tracking-wider opacity-80">{config.label}</span>
        <span className="font-mono text-3xl font-bold tracking-wide">{number}</span>
      </div>
    </a>
  );
}
