# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains the PRD for **Portal Público de Política, Poder e Eleições 2026** — a Brazilian political news and analytics portal focused on the 2026 presidential election, institutional coverage (STJ, Câmara dos Deputados, Senado, Planalto), media monitoring, social media analytics, and AI-powered insights.

The PRD is in Portuguese. The product vision is a "Bloomberg of Brazilian politics" — combining real-time electoral data, institutional facts, media narratives, and public opinion signals.

## Current State

This repository is in **planning phase** — no source code has been written yet. Only the PRD document exists.

## Architecture Direction (from PRD)

When implementation begins, the architecture should follow these principles from the PRD:

- **Stack**: Python/Go for collection, FastAPI for API, Next.js for frontend, ClickHouse for analytics, Apache Kafka for messaging, Apache Flink for stream processing, ECharts for visualization
- **Data model**: Core entities are `person` (candidates, ministers, influencers), `organization` (media outlets, parties, courts), `news_item`, `poll`, `poll_result`, `social_post`, `institutional_event`, `theme`
- **Automation**: All ingestion, classification, summarization, and KPI calculation should be fully automated (A1-A3 classification in PRD)
- **Sources**: Official APIs (Câmara, Senado, TSE, STJ), RSS feeds, YouTube Data API, X API, institutional platforms

## Key PRD References

The PRD file (`prd-portal-politica-eleicoes-2026.md`) contains detailed specifications for:
- Electoral dashboards with polling aggregation
- Institutional coverage modules (Câmara voting tracker, STJ decisions, Senate, Planalto)
- Media monitoring with multi-spectrum editorial coverage
- Social media tracking (X, YouTube, Instagram)
- AI modules for summarization, classification, anomaly detection
- Proprietary KPIs (Electoral Momentum, Reputational Risk, Narrative Dominance indices)

## Commands

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # configure DATABASE_URL
uvicorn app.main:app --reload --port 8000
# API docs: http://localhost:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

## Architecture

```
backend/
├── app/
│   ├── api/          # FastAPI routers (polls, candidates, news, institutions)
│   ├── core/         # Settings, database session
│   ├── models/       # SQLAlchemy models (person, organization, poll, news, social, institutional, kpi)
│   ├── schemas/      # Pydantic schemas for API request/response
│   ├── services/     # Business logic
│   └── ingestion/    # Data source connectors (RSS, APIs, scrapers)
```

## Current State

MVP implementation in progress — scaffolding complete, models and API stubs created, frontend with mock data rendering.

## PRD Reference

Full product specification is in `prd-portal-politica-eleicoes-2026.md` (in Portuguese). Key points in CLAUDE.md above.

## Notes

- All code in English; PRD is in Portuguese
- Use sync SQLAlchemy (psycopg2 driver) for database operations
- Frontend uses Next.js 14 App Router with Tailwind CSS
- Priority data sources: Câmara API, RSS feeds, TSE, STJ, YouTube Data API

## GitHub Rules (IMPORTANT)

**GitHub file size limits:**
- Maximum file size: **100MB**
- Files exceeding 100MB will be rejected during push

**Always include in .gitignore:**
```
# Environment and secrets
.env
.env.local
.env.*.local

# Dependencies
node_modules/
.venv/
venv/

# Build artifacts
.next/
out/
dist/
build/

# Large binary files
*.node
*.so
*.dylib
*.wasm
.swc/
```

**Before pushing:**
1. Ensure node_modules and build folders are not tracked
2. Never commit .env files with real secrets
3. If a large file was already committed, use `git filter-branch` or BFG Repo-Cleaner to remove it from history