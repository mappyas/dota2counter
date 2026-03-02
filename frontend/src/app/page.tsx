"use client";

import { useEffect, useState } from "react";
import HeroCard from "@/components/HeroCard";
import HeroSearch from "@/components/HeroSearch";
import type { Hero } from "@/types";
import { fetchHeroes } from "@/lib/api";

export default function HomePage() {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHeroes()
      .then((data) => {
        const sorted = [...data].sort((a, b) =>
          a.localized_name.localeCompare(b.localized_name)
        );
        setHeroes(sorted);
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : "データの取得に失敗しました");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = heroes.filter((h) =>
    h.localized_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-dota-text">Hero List</h1>
      <p className="mb-6 text-dota-muted">
        ヒーローを選択してカウンター情報を確認しましょう
      </p>

      <div className="mb-6">
        <HeroSearch value={search} onChange={setSearch} />
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-dota-border border-t-dota-accent" />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-800 bg-red-900/20 p-4 text-red-400">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="mb-4 text-sm text-dota-muted">
            {filtered.length} ヒーロー表示中
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {filtered.map((hero) => (
              <HeroCard key={hero.id} hero={hero} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
