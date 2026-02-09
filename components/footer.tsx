'use client';

export function Footer() {
  return (
    <footer className="pointer-events-auto absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center p-4">
      <div className="text-center text-xs text-white/30">
        <p>MaydayMap - Emergency Numbers Worldwide.</p>
        <p className="mt-1">
          Data is provided for reference only. Always verify local emergency
          numbers when traveling. If unsure, try 112 (international standard).
        </p>
        <p className="mt-1">
          Data verified against{' '}
          <a
            href="https://worldpopulationreview.com/country-rankings/911-by-country"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/50 transition-colors"
          >
            World Population Review
          </a>{' '}
          and official government sources.
        </p>
        <p className="mt-1">
          Built with ❤️ and 🥖 by{' '}
          <a
            href="https://pierre-hofman.com"
            target="_blank"
            rel="noopener"
            className="underline hover:text-white/50 transition-colors"
          >
            Pierre Hofman
          </a>
        </p>
      </div>
    </footer>
  );
}
