export interface Hero {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: "str" | "agi" | "int" | "all";
  attack_type: "Melee" | "Ranged";
  roles: string[];
  img: string;
  icon: string;
}

export interface Counter {
  hero_id: number;
  localized_name: string;
  name: string;
  img: string;
  icon: string;
  games_played: number;
  wins_against: number;
  disadvantage: number;
}
