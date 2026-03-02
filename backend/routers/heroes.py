from fastapi import APIRouter, HTTPException
from services.opendota import get_heroes

router = APIRouter(prefix="/heroes", tags=["heroes"])

# OpenDota のヒーロー画像ベースURL
IMG_BASE_URL = "https://cdn.cloudflare.steamstatic.com"

def build_hero_response(hero: dict) -> dict:
    return {
        "id": hero["id"],
        "name": hero["name"],
        "localized_name": hero["localized_name"],
        "primary_attr": hero.get("primary_attr", ""),
        "attack_type": hero.get("attack_type", ""),
        "roles": hero.get("roles", []),
        "img": f"{IMG_BASE_URL}{hero.get('img', '')}",
        "icon": f"{IMG_BASE_URL}{hero.get('icon', '')}",
    }

@router.get("")
async def list_heroes():
    """全ヒーロー一覧を返す"""
    heroes = await get_heroes()
    return [build_hero_response(h) for h in heroes]

@router.get("/{hero_id}")
async def get_hero(hero_id: int):
    """指定IDのヒーロー詳細を返す"""
    heroes = await get_heroes()
    hero = next((h for h in heroes if h["id"] == hero_id), None)
    if hero is None:
        raise HTTPException(status_code=404, detail="Hero not found")
    return build_hero_response(hero)
