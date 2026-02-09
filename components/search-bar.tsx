"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { CountryOption } from "@/lib/types";
import { searchCountries } from "@/lib/countries";

interface SearchBarProps {
  countries: CountryOption[];
  onSelect: (iso: string) => void;
}

export function SearchBar({ countries, onSelect }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CountryOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSearch = useCallback(
    (value: string) => {
      setQuery(value);
      if (value.trim()) {
        const matches = searchCountries(countries, value);
        setResults(matches);
        setIsOpen(matches.length > 0);
        setActiveIndex(-1);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    },
    [countries]
  );

  const selectCountry = useCallback(
    (iso: string) => {
      setQuery("");
      setResults([]);
      setIsOpen(false);
      setActiveIndex(-1);
      onSelect(iso);
    },
    [onSelect]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < results.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : results.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (activeIndex >= 0 && results[activeIndex]) {
            selectCountry(results[activeIndex].iso);
          }
          break;
        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          setActiveIndex(-1);
          break;
      }
    },
    [isOpen, activeIndex, results, selectCountry]
  );

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const item = listRef.current.children[activeIndex] as HTMLElement;
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const activeDescendant =
    activeIndex >= 0 ? `search-option-${activeIndex}` : undefined;

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        {/* Search icon */}
        <svg
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-white/50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>

        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="search-listbox"
          aria-activedescendant={activeDescendant}
          aria-label="Search for a country"
          placeholder="Search country..."
          value={query}
          onChange={(e) => updateSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
          className="h-12 w-full rounded-full border border-white/20 bg-black/70 pl-12 pr-4 text-white shadow-lg shadow-black/30 placeholder-white/50 backdrop-blur-md transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      {isOpen && results.length > 0 && (
        <ul
          id="search-listbox"
          ref={listRef}
          role="listbox"
          className="absolute z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-white/15 bg-[#1a1a1a]/95 py-1 shadow-2xl backdrop-blur-md"
        >
          {results.map((result, index) => (
            <li
              key={result.iso}
              id={`search-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className={`flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors ${
                index === activeIndex
                  ? "bg-accent/20 text-white"
                  : "text-white/80 hover:bg-white/5"
              }`}
              onClick={() => selectCountry(result.iso)}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <span className="text-xs font-mono text-accent">
                {result.iso}
              </span>
              <span className="text-sm">{result.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
