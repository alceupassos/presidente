# Portal Público de Política, Poder e Eleições 2026

Portal brasileiro de acompanhamento político em tempo real — abrangendo eleições presidenciais de 2026, cobertura institucional (STJ, Câmara, Senado, Planalto), monitoramento de mídia e redes sociais.

## Stack

| Camada | Tecnologia |
|--------|------------|
| Backend API | FastAPI (Python) |
| Frontend | Next.js 14 (App Router) |
| Banco de dados | PostgreSQL + SQLAlchemy (async) |
| Fila de tarefas | Redis + Celery |
| Visualização | ECharts |
| Estilização | Tailwind CSS |

## Estrutura do Projeto

```
presidente/
├── backend/
│   ├── app/
│   │   ├── api/          # Rotas FastAPI
│   │   ├── core/         # Configuração, database
│   │   ├── models/       # Modelos SQLAlchemy
│   │   ├── schemas/      # Schemas Pydantic
│   │   ├── services/     # Lógica de negócio
│   │   └── ingestion/    # Conectores de fontes
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── app/              # Next.js App Router
│   ├── components/       # Componentes React
│   ├── lib/              # Utilitários
│   └── package.json
└── scripts/              # Scripts auxiliares
```

## Como Executar

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # ou venv\Scripts\activate no Windows
pip install -r requirements.txt

# Configurar .env
cp .env.example .env
# Editar DATABASE_URL no .env

# Executar
uvicorn app.main:app --reload --port 8000
```

A API estará disponível em `http://localhost:8000`
Documentação Swagger: `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## Pré-requisitos

- Python 3.12+
- Node.js 20+
- PostgreSQL 16+
- Redis 7+ (opcional, para Celery)

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|------------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/overview` | Visão geral do portal |
| GET | `/api/v1/polls` | Listar pesquisas eleitorais |
| GET | `/api/v1/candidates` | Listar candidatos |
| GET | `/api/v1/news` | Listar notícias |
| GET | `/api/v1/institutions/stj/events` | Eventos do STJ |
| GET | `/api/v1/institutions/camara/votings` | Votações da Câmara |
| GET | `/api/v1/institutions/senado/events` | Eventos do Senado |
| GET | `/api/v1/institutions/planalto/news` | Notícias do Planalto |

## Modelo de Dados

Entidades principais:
- **Person** — candidatos, parlamentares, ministros, influenciadores
- **Organization** — partidos, veículos, tribunais, ministérios
- **Poll** — pesquisas eleitorais
- **PollResult** — resultados por candidato e cenário
- **NewsItem** — notícias coletadas
- **NewsCluster** — agrupamento de notícias sobre o mesmo evento
- **SocialAccount / SocialPost** — métricas de redes sociais
- **InstitutionalEvent** — julgamentos, sessões, votações
- **Theme** — taxonomia editorial
- **KpiSnapshot** — séries temporais dos índices proprietários

## Fase Atual

MVP em desenvolvimento. Voir `prd-portal-politica-eleicoes-2026.md` para spec completa.

## Páginas Implementadas

| Rota | Descrição |
|------|-----------|
| `/` | Home com ticker, KPIs, cards institucionais, agenda |
| `/eleicoes` | Agregador de pesquisas, gráficos ECharts, toggle 1º/2º turno |
| `/redes` | Trending topics, contas monitoradas, posts virais |
| `/agenda` | Agenda diária e semanal de eventos |
| `/candidatos/[id]` | Terminal de candidato com polls, mídia, redes sociais |
| `/brasilia` | STJ, Câmara, Senado, Planalto — votações e decisões |
| `/midia` | Clusters de notícias, veículos, comparativo por espectro |

## Fontes de Dados

| Fonte | Tipo | Status |
|-------|------|--------|
| Câmara API (dados abertos) | REST/JSON | A implementar |
| RSS Câmar/Senado/Planalto | RSS | A implementar |
| TSE | API/público | A implementar |
| STJ | RSS | A implementar |
| YouTube Data API | API oficial | A implementar |
| X API | API oficial | A implementar |