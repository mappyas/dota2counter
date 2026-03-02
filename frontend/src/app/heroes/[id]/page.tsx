import Image from "next/image";
import Link from "next/link";
import { fetchHero, fetchCounters } from "@/lib/api";
import CounterList from "@/components/CounterList";

interface PageProps {
  params: { id: string };
}

export default async function HeroDetailPage({ params }: PageProps) {
  const heroId = parseInt(params.id, 10);

  if (isNaN(heroId)) {
    return (
      <div className="py-20 text-center text-dota-muted">
        無効なヒーローIDです。
      </div>
    );
  }

  let hero;
  let counters;

  try {
    [hero, counters] = await Promise.all([
      fetchHero(heroId),
      fetchCounters(heroId, 10),
    ]);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "データの取得に失敗しました";
    return (
      <div className="rounded-lg border border-red-800 bg-red-900/20 p-4 text-red-400">
        {message}
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-dota-muted hover:text-dota-text"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        ヒーロー一覧に戻る
      </Link>

      {/* ヒーロー情報 */}
      <div className="mb-8 flex items-center gap-6 rounded-xl border border-dota-border bg-dota-surface p-6">
        <div className="relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-lg">
          <Image
            src={hero.img}
            alt={hero.localized_name}
            fill
            className="object-cover object-top"
            sizes="192px"
            priority
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-dota-text">{hero.localized_name}</h1>
          <p className="mt-1 text-sm text-dota-muted">{hero.name}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded bg-dota-bg px-2 py-1 text-xs text-dota-muted">
              {hero.attack_type}
            </span>
            {hero.roles.map((role) => (
              <span
                key={role}
                className="rounded bg-dota-bg px-2 py-1 text-xs text-dota-muted"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* カウンターリスト */}
      <section>
        <h2 className="mb-4 text-xl font-bold text-dota-text">
          カウンターヒーロー Top 10
        </h2>
        <p className="mb-4 text-sm text-dota-muted">
          このヒーローに対して勝率が高いヒーローの一覧です（opponent win rate 降順）
        </p>
        <CounterList counters={counters} />
      </section>
    </div>
  );
}
