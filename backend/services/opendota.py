import httpx
from typing import Any

BASE_URL = "https://api.opendota.com/api"

async def get_heroes() -> list[dict[str, Any]]:
    """全ヒーロー一覧を取得する"""
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{BASE_URL}/heroes")
        response.raise_for_status()
        return response.json()

async def get_hero_matchups(hero_id: int) -> list[dict[str, Any]]:
    """指定ヒーローの対戦データを取得する"""
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{BASE_URL}/heroes/{hero_id}/matchups")
        response.raise_for_status()
        return response.json()
