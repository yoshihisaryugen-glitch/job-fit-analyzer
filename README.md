# job-fit-analyzer

求人情報を OpenAI API で分析する Web アプリ（Next.js + FastAPI）。

「求人の特徴」「必要な経験」「この求人で経験できること」の3項目に分けて、箇条書きで結果を表示します。

## 構成

- **frontend/** — Next.js（入力画面・結果画面）
- **backend/** — FastAPI（OpenAI API 連携）

## セットアップ

```bash
cp .env.example .env
```

`.env` の `OPENAI_API_KEY` を、[OpenAI の API Keys ページ](https://platform.openai.com/account/api-keys) で取得した実際のキーに置き換えてください。

## 使い方

### Docker（推奨）

```bash
docker compose up --build
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開き、求人情報を入力して「分析をする」を押してください。

- フロントエンド: http://localhost:3000
- バックエンド API: http://localhost:8003（8000 は他プロジェクトで使用中のため 8003 を使用）

### ローカル実行

**Backend**

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend**

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

## 画面構成

1. **入力画面** (`/`) — タイトル「求人情報を書き込んでください」、テキストボックス、「分析をする」ボタン
2. **結果画面** (`/result`) — 見出し1「分析結果」、見出し2ごとに3項目の箇条書き
