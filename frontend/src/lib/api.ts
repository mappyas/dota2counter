import type { Hero, Counter } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchHeroes(): Promise<Hero[]> {
  return apiFetch<Hero[]>("/heroes");
}

export async function fetchHero(heroId: number): Promise<Hero> {
  return apiFetch<Hero>(`/heroes/${heroId}`);
}

export async function fetchCounters(heroId: number, limit = 10): Promise<Counter[]> {
  return apiFetch<Counter[]>(`/counters/${heroId}?limit=${limit}`);
}
