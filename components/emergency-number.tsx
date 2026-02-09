"use client";

interface EmergencyNumberProps {
  service: "police" | "fire" | "medical";
  number: string;
}

const serviceConfig = {
  police: {
    label: "Police",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    borderClass: "border-police/40",
    bgClass: "bg-police/20",
    textClass: "text-police",
    accentGradient: "from-police/60 to-police/0",
    shadowClass: "hover:shadow-police/20",
  },
  fire: {
    label: "Fire",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
      </svg>
    ),
    borderClass: "border-fire/40",
    bgClass: "bg-fire/20",
    textClass: "text-fire",
    accentGradient: "from-fire/60 to-fire/0",
    shadowClass: "hover:shadow-fire/20",
  },
  medical: {
    label: "Medical",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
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
