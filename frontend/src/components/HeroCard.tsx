import Image from "next/image";
import Link from "next/link";
import type { Hero } from "@/types";

const ATTR_LABEL: Record<string, string> = {
  str: "STR",
  agi: "AGI",
  int: "INT",
  all: "UNI",
};

const ATTR_COLOR: Record<string, string> = {
  str: "text-red-400",
  agi: "text-green-400",
  int: "text-blue-400",
  all: "text-yellow-400",
};

interface HeroCardProps {
  hero: Hero;
}

export default function HeroCard({ hero }: HeroCardProps) {
  return (
    <Link href={`/heroes/${hero.id}`}>
      <div className="group overflow-hidden rounded-lg border border-dota-border bg-dota-surface transition-all hover:border-dota-accent hover:shadow-lg hover:shadow-dota-accent/10">
        <div className="relative h-24 w-full overflow-hidden">
          <Image
            src={hero.img}
            alt={hero.localized_name}
            fill
            className="object-cover object-top transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          />
        </div>
        <div className="p-3">
          <p className="truncate text-sm font-semibold text-dota-text">
            {hero.localized_name}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className={`text-xs font-bold ${ATTR_COLOR[hero.primary_attr] ?? "text-dota-muted"}`}>
              {ATTR_LABEL[hero.primary_attr] ?? hero.primary_attr}
            </span>
            <span className="text-xs text-dota-muted">{hero.attack_type}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
