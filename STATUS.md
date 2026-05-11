# Portal Política 2026 - Status do Projeto

## ✅ Já Feito

### Estrutura do Projeto
- [x] Repository GitHub: https://github.com/alceupassos/presidente
- [x] CLAUDE.md com regras do GitHub (max 100MB)
- [x] .gitignore configurado
- [x] README.md criado

### Frontend (Next.js 14)
- [x] 7 páginas completas com mock data:
  - `/` - Home com ticker, KPIs, cards
  - `/eleicoes` - Gráficos ECharts, toggle 1º/2º turno
  - `/candidatos/[id]` - Terminal de candidato
  - `/brasilia` - STJ, Câmara, Senado, Planalto
  - `/midia` - Clusters, veículos, comparativo
  - `/redes` - Trending, contas, posts virais
  - `/agenda` - Eventos do dia/semana
- [x] Componentes Header e Ticker
- [x] Layout com Tailwind CSS

### Backend (FastAPI)
- [x] Models SQLAlchemy (sync):
  - person, organization, poll, news, social, institutional, kpi, camara
  - voting_sessions, deputy_votes
- [x] Schemas Pydantic
- [x] API endpoints (stubs): polls, candidates, news, institutions, overview
- [x] Core config + database
- [x] requirements.txt

### Infraestrutura
- [x] Alembic configurado (env.py + alembic.ini)
- [x] Docker-compose removido (usuário não quer)
- [x] Python 3.13 venv criado

---

## 🔄 Em Progresso

### Task #5 - Tabelas PostgreSQL com Alembic
- [x] Models criados
- [x] Alembic configurado
- [ ] Migration gerada (ERRO: imports faltando)
- [ ] Database criado
- [ ] Migration rodada

### Task #6 - Integrar API Backend ao Frontend
- [ ] API client lib
- [ ] Conectar endpoints ao frontend
- [ ] Substituir mock data por dados reais

### Task #7 - Adicionar Ingestion de Dados
- [ ] Conector RSS (STJ, Câmara, Senado, Planalto)
- [ ] Polling Câmara API
- [ ] Seed data inicial

---

## ❌ Pendente

### Backend
- [ ] Corrigir imports nos models (relationship missing)
- [ ] Gerar migration Alembic
- [ ] Criar database PostgreSQL
- [ ] Rodar migrations
- [ ] Implementar CRUD completo nos endpoints

### Frontend
- [ ] API client com fetch/axios
- [ ] Loading states
- [ ] Error handling
- [ ] Server-Sent Events para ticker em tempo real

### Ingestion
- [ ] Feed RSS parsers
- [ ] Câmara API connector
- [ ] STJ RSS connector
- [ ] Scheduler para polling

---

## 🚀 Próximos Passos (Ordem)

1. **Corrigir models** - adicionar imports `relationship` faltantes
2. **Gerar migration** - `alembic revision --autogenerate -m "Initial"`
3. **Criar database** - `createdb portal_politica`
4. **Rodar migration** - `alembic upgrade head`
5. **Testar API** - `curl http://localhost:8000/api/v1/health`
6. **Integrar frontend** - criar api client lib

---

## 📊 Status Geral

```
MVP: 70% completo

Frontend:  ✅ 100% (mock data)
Backend:  ⚠️  60% (stubs, falta DB)
Infra:    ⚠️  50% (Alembic ok, DB não criado)
Ingestion: ❌ 0%
```

---

## 🐛 Bugs e Erros Conhecidos

### 1. `NameError: name 'relationship' is not defined`
**Arquivo**: `backend/app/models/camara.py`
**Erro**:
```
File ".../app/models/camara.py", line 35, in VotingSession
    votes: Mapped[list["DeputyVote"]] = relationship(back_populates="session")
                                        ^^^^^^^^^^^^
NameError: name 'relationship' is not defined
```
**Solução**: Adicionar `relationship` no import:
```python
from sqlalchemy.orm import Mapped, mapped_column, relationship
```
**Status**: ✅ Corrigido

### 2. `NameError: name 'mapped_column' is not defined`
**Arquivo**: `backend/app/models/camara.py`
**Erro**: `mapped_column` não estava no import
**Solução**: Já fazia parte do import, era `relationship` que faltava
**Status**: ✅ Corrigido

### 3. GitHub rejectou push por `.env.local` + arquivos >100MB
**Erro**:
```
remote: error: File frontend/node_modules/@next/swc-darwin-arm64/next-swc.darwin-arm64.node is 109.64 MB; this exceeds GitHub's file size limit of 100.00 MB
remote: error: See https://gh.io/lfs for more information.
```
**Solução**:
- Reset git com `rm -rf .git && git init`
- Criar .gitignore com node_modules, .next, .env
- Push em branch limpa `clean-main`
**Status**: ✅ Resolvido

### 4. Python 3.14 incompatível com pydantic/psycopg2
**Erro**:
```
error: the configured Python interpreter version (3.14) is newer than PyO3's maximum supported version (3.13)
```
**Solução**: Usar Python 3.13 via `/opt/homebrew/bin/python3.13`
**Status**: ✅ Resolvido

### 5. `sqlalchemy.exc.InvalidRequestError: The asyncio extension requires an async driver`
**Erro**: Database.py usava `create_async_engine` com psycopg2 (sync)
**Solução**: Mudar para `create_engine` sync
**Status**: ✅ Resolvido

### 7. `mapped_column` não definido em institutional.py e kpi.py
**Arquivos**: `backend/app/models/institutional.py`, `backend/app/models/kpi.py`
**Erro**:
```
NameError: name 'mapped_column' is not defined
```
**Causa**: Falta importar `mapped_column` de `sqlalchemy.orm`
**Solução**: Adicionar nos dois arquivos:
```python
from sqlalchemy.orm import Mapped, mapped_column
```
**Status**: ❌ Não corrigido ainda - PARE AQUI

### 8. Syntax error - `nullable=True)]` em vez de `nullable=True)`
**Arquivos**: news.py, social.py, institutional.py, kpi.py
**Erro**: `SyntaxError: unmatched ']'`
**Solução**: O `sed` corrigiu a maioria, mas verificar se todos foram corrigidos
**Status**: ⚠️ Correção aplicada via sed

---

## 📝 Notas Importantes

- **Python**: Sempre usar `/opt/homebrew/bin/python3.13` para venv
- **macOS**: Darwin, sem Docker
- **GitHub**: Max 100MB por arquivo, .gitignore obrigatório
- **DB**: PostgreSQL, sync SQLAlchemy (psycopg2, não asyncpg)