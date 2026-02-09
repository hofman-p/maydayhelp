'use client';

import { SourcesDialog } from './sources-dialog';

export function Footer() {
  return (
    <footer className="pointer-events-auto absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center p-3">
      <div className="text-center text-[11px] leading-relaxed text-white/50">
        <p>
          Always verify local numbers when traveling. If unsure, try{' '}
          <a href="tel:112" className="font-semibold text-white/70 underline transition-colors hover:text-white/80">112</a> (Europe
          &amp; Asia) or{' '}
          <a href="tel:911" className="font-semibold text-white/70 underline transition-colors hover:text-white/80">911</a> (Americas).
          Data verified against multiple official sources. <SourcesDialog />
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
