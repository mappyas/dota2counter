# DOTA2 Counter

DOTA2のヒーローカウンター情報を表示するWebサイト。

## 技術スタック

| レイヤー | 技術 |
|---------|------|
| フロントエンド | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| バックエンド | Python + FastAPI |
| データソース | [OpenDota API](https://www.opendota.com/api-keys) |

## セットアップ

### バックエンド

```bash
cd backend

# 仮想環境の作成と有効化
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# 依存関係のインストール
pip install -r requirements.txt

# 環境変数の設定（任意）
cp .env.example .env

# 起動
uvicorn main:app --reload
```

バックエンドが起動したら http://localhost:8000/docs で Swagger UI を確認できます。

### フロントエンド

```bash
cd frontend

# 依存関係のインストール
npm install

# 起動
npm run dev
```

フロントエンドが起動したら http://localhost:3000 でサイトを確認できます。

## API エンドポイント

| Method | Path | 説明 |
|--------|------|------|
| GET | `/heroes` | 全ヒーロー一覧 |
| GET | `/heroes/{hero_id}` | ヒーロー詳細 |
| GET | `/counters/{hero_id}` | カウンターヒーロー一覧 |

### クエリパラメータ

- `GET /counters/{hero_id}?limit=10` : 返すカウンター数（1〜50、デフォルト10）

## ディレクトリ構成

```
dota2counter/
├── frontend/          # Next.js アプリ
│   └── src/
│       ├── app/       # App Router ページ
│       ├── components/# UIコンポーネント
│       ├── lib/       # APIクライアント
│       └── types/     # TypeScript型定義
└── backend/           # FastAPI アプリ
    ├── main.py
    ├── routers/       # エンドポイント定義
    └── services/      # OpenDota APIクライアント
```
