# AEGIS

Emergency response, incident reporting, and dispatch coordination platform.

## Project Structure

- `apps/mobile/` — React Native (Expo Router) citizen application
- `apps/web/` — React + TypeScript responder and admin dashboard
- `server/` — Node.js + Express backend API & Socket.IO real-time server
- `ml-service/` — Python FastAPI machine learning service
- `docs/` — Architecture, database, API, and project-planning documentation

## Getting Started

### 1. Backend (`server`)

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2. Web Dashboard (`apps/web`)

```bash
cd apps/web
npm install
npm run dev
```

### 3. Mobile App (`apps/mobile`)

```bash
cd apps/mobile
npm install
npx expo start
```

### 4. ML Service (`ml-service`)

```bash
cd ml-service
cp .env.example .env
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
