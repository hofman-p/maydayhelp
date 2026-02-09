'use client';

export function Footer() {
  return (
    <footer className="pointer-events-auto absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center p-3">
      <div className="text-center text-[11px] leading-relaxed text-white/50">
        <p>
          Always verify local numbers when traveling. If unsure, try{' '}
          <span className="font-semibold text-white/70">112</span>{' '}
          (international standard). Data verified against{' '}
          <a
            href="https://worldpopulationreview.com/country-rankings/911-by-country"
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-white/80"
          >
            World Population Review
          </a>{' '}
          and official sources.
        </p>
        <p className="mt-1">
          Built with ❤️ and 🥖 by{' '}
          <a
            href="https://pierre-hofman.com"
            target="_blank"
            rel="noopener"
            className="underline transition-colors hover:text-white/80"
          >
            Pierre Hofman
          </a>
        </p>
      </div>
    </footer>
  );
}
