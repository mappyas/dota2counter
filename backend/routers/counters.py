from fastapi import APIRouter, HTTPException, Query
from services.opendota import get_heroes, get_hero_matchups

router = APIRouter(prefix="/counters", tags=["counters"])

IMG_BASE_URL = "https://cdn.cloudflare.steamstatic.com"

@router.get("/{hero_id}")
async def get_counters(
    hero_id: int,
    limit: int = Query(default=10, ge=1, le=50, description="返すカウンター数"),
):
    """
    指定ヒーローのカウンターヒーロー一覧を返す。
    disadvantage が高いほど不利（= 相手がカウンター）。
    上位 limit 件を返す。
    """
    # ヒーロー一覧を名前解決用に取得
    heroes = await get_heroes()
    hero_map = {h["id"]: h for h in heroes}

    if hero_id not in hero_map:
        raise HTTPException(status_code=404, detail="Hero not found")

    matchups = await get_hero_matchups(hero_id)

    # disadvantage = wins_against / games_against で相手の勝率を計算
    # (OpenDota の matchups は hero_id 側から見た wins)
    results = []
    for m in matchups:
        games = m.get("games_played", 0)
        if games == 0:
            continue
        wins = m.get("wins", 0)
        # wins = hero_id 側の勝ち数 → 相手の勝率 = (games - wins) / games
        opponent_win_rate = (games - wins) / games
        opponent_hero = hero_map.get(m["hero_id"])
        if opponent_hero is None:
            continue
        results.append({
            "hero_id": m["hero_id"],
            "localized_name": opponent_hero["localized_name"],
            "name": opponent_hero["name"],
            "img": f"{IMG_BASE_URL}{opponent_hero.get('img', '')}",
            "icon": f"{IMG_BASE_URL}{opponent_hero.get('icon', '')}",
            "games_played": games,
            "wins_against": games - wins,
            "disadvantage": round(opponent_win_rate * 100, 2),
        })

    # disadvantage 降順でソートし上位 limit 件を返す
    results.sort(key=lambda x: x["disadvantage"], reverse=True)
    return results[:limit]
