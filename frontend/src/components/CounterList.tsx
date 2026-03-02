import Image from "next/image";
import Link from "next/link";
import type { Counter } from "@/types";

interface CounterListProps {
  counters: Counter[];
}

export default function CounterList({ counters }: CounterListProps) {
  if (counters.length === 0) {
    return (
      <p className="py-8 text-center text-dota-muted">
        カウンターデータが見つかりませんでした。
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {counters.map((counter, index) => (
        <li key={counter.hero_id}>
          <Link href={`/heroes/${counter.hero_id}`}>
            <div className="flex items-center gap-4 rounded-lg border border-dota-border bg-dota-surface px-4 py-3 transition-all hover:border-dota-accent">
              <span className="w-6 text-center text-sm font-bold text-dota-muted">
                {index + 1}
              </span>
              <div className="relative h-10 w-16 flex-shrink-0 overflow-hidden rounded">
                <Image
                  src={counter.img}
                  alt={counter.localized_name}
                  fill
                  className="object-cover object-top"
                  sizes="64px"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-dota-text">
                  {counter.localized_name}
                </p>
                <p className="text-xs text-dota-muted">
                  {counter.games_played.toLocaleString()} games
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-red-400">
                  {counter.disadvantage.toFixed(1)}%
                </p>
                <p className="text-xs text-dota-muted">opponent win rate</p>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
