'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const sources: { name: string; url?: string }[] = [
  {
    name: 'World Population Review',
    url: 'https://worldpopulationreview.com/country-rankings/911-by-country',
  },
  {
    name: 'Wikipedia - Emergency Telephone Numbers',
    url: 'https://en.wikipedia.org/wiki/List_of_emergency_telephone_numbers',
  },
  {
    name: 'ITU-T E.129 — Important Numbers',
    url: 'https://www.itu.int/net/itu-t/inrdb/e129_important_numbers.aspx',
  },
  {
    name: 'U.S. Department of State',
    url: 'https://travel.state.gov/content/travel/en/international-travel.html',
  },
  {
    name: 'Local government & embassy websites',
  },
];

export function SourcesDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="cursor-pointer underline transition-colors hover:text-white/80">
          View sources
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Data Sources</DialogTitle>
          <DialogDescription>
            Numbers verified against these references
          </DialogDescription>
        </DialogHeader>

        <ol className="mt-4 space-y-3">
          {sources.map((source, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/70">
                {i + 1}
              </span>
              {source.url ? (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 underline transition-colors hover:text-white"
                >
                  {source.name}
                </a>
              ) : (
                <span className="text-sm text-white/60">{source.name}</span>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-4 text-xs text-white/40">
          Last verified February 2026
        </p>
      </DialogContent>
    </Dialog>
  );
}
