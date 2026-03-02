"use client";

interface HeroSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function HeroSearch({ value, onChange }: HeroSearchProps) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="ヒーローを検索..."
        className="w-full rounded-lg border border-dota-border bg-dota-surface px-4 py-3 pl-10 text-dota-text placeholder-dota-muted outline-none focus:border-dota-accent focus:ring-1 focus:ring-dota-accent"
      />
      <svg
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dota-muted"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
  );
}
