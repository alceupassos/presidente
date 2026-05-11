# Plano de Correção — Portal Política 2026

## Contexto
Projeto MVP quase completo, mas migrations do Alembic falham por erros de sintaxe e imports nos models. Este plano é para ser executado no Codex.

---

## ERROS A CORRIGIR (Execute no Codex)

### ERRO 1: `institutional.py` - falta import

**Arquivo**: `backend/app/models/institutional.py`

**Linhas 1-8 ANTES (errado)**:
```python
from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Float, Boolean, Enum as SQLEnum
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
import enum
```

**DEPOIS (correto)**:
```python
from datetime import datetime
from typing import Optional
from sqlalchemy import String, Text, DateTime, Float, Boolean, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
import enum
```

**MUDANÇA**: Adicionar `Mapped, mapped_column` do `sqlalchemy.orm`

---

### ERRO 2: `kpi.py` - falta import

**Arquivo**: `backend/app/models/kpi.py`

**Linhas 1-7 ANTES (errado)**:
```python
from datetime import datetime
from typing import Optional
from sqlalchemy import String, DateTime, Float, Boolean
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
```

**DEPOIS (correto)**:
```python
from datetime import datetime
from typing import Optional
from sqlalchemy import String, DateTime, Float, Boolean
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.core.database import Base
import uuid
```

**MUDANÇA**: Adicionar `Mapped, mapped_column` do `sqlalchemy.orm`

---

### ERRO 3: Verificar syntax errors `nullable=True)]`

Verificar se existem arquivos com `nullable=True)]` (erro de syntax).

**Buscar erros**:
```bash
grep -r "nullable=True)]" backend/app/models/
```

**Se encontrar, corrigir manualmente** - trocar `nullable=True)]` para `nullable=True)`

---

## PASSOS COMPLETOS PARA EXECUTAR NO CODEX

### Passo 1: Corrigir imports

No Codex, execute:
```
# Editar backend/app/models/institutional.py
# Linha 4: adicionar sqlalchemy.orm import

# Editar backend/app/models/kpi.py
# Linha 5: adicionar sqlalchemy.orm import
```

### Passo 2: Testar imports

```bash
cd /Users/alceualvespasssosmac/dev/presidente/backend
/opt/homebrew/bin/python3.13 -c "from app.models import *; print('OK')"
```

Se der erro, voltar ao Passo 1.

### Passo 3: Gerar migration

```bash
cd /Users/alceualvespasssosmac/dev/presidente/backend
source venv/bin/activate
alembic revision --autogenerate -m "Initial migration"
```

### Passo 4: Criar database

```bash
# Criar database PostgreSQL
createdb portal_politica -U postgres
# Se createdb não existir, usar:
# psql -U postgres -c "CREATE DATABASE portal_politica;"
```

### Passo 5: Rodar migration

```bash
alembic upgrade head
```

### Passo 6: Testar API

```bash
# Terminal 1
uvicorn app.main:app --port 8000

# Terminal 2
curl http://localhost:8000/api/v1/health
```

### Passo 7: Testar frontend

```bash
# Terminal 3
cd /Users/alceualvespasssosmac/dev/presidente/frontend
npm run dev
# Abrir http://localhost:3000
```

---

## COMANDOS RESUMIDOS (Copy-Paste para Codex)

```bash
# 1. Corrigir institutional.py
sed -i '' 's/from sqlalchemy import String, Text, DateTime, Float, Boolean, Enum as SQLEnum/from sqlalchemy import String, Text, DateTime, Float, Boolean, Enum as SQLEnum\nfrom sqlalchemy.orm import Mapped, mapped_column/' /Users/alceualvespasssosmac/dev/presidente/backend/app/models/institutional.py

# 2. Corrigir kpi.py
sed -i '' 's/from sqlalchemy import String, DateTime, Float, Boolean/from sqlalchemy import String, DateTime, Float, Boolean\nfrom sqlalchemy.orm import Mapped, mapped_column/' /Users/alceualvespasssosmac/dev/presidente/backend/app/models/kpi.py

# 3. Testar
cd /Users/alceualvespasssosmac/dev/presidente/backend
/opt/homebrew/bin/python3.13 -c "from app.models import *; print('Models OK')"

# 4. Migration
source venv/bin/activate
alembic revision --autogenerate -m "Initial"

# 5. Database + migration
psql -U postgres -c "CREATE DATABASE portal_politica;"
alembic upgrade head

# 6. Start
uvicorn app.main:app --port 8000 &
cd /Users/alceualvespasssosmac/dev/presidente/frontend && npm run dev
```

---

## CHECKLIST FINAL

After running in Codex, verify:

- [ ] `python3 -c "from app.models import *; print('OK')"` → OK
- [ ] `alembic revision --autogenerate -m "Initial"` → criado
- [ ] `alembic upgrade head` → sucesso
- [ ] `curl http://localhost:8000/api/v1/health` → `{"status":"ok"}`
- [ ] http://localhost:3000 → carrega sem erro

---

## ARQUIVOS DO PROJETO

```
/Users/alceualvespasssosmac/dev/presidente/
├── backend/
│   ├── app/
│   │   ├── api/          # polls.py, candidates.py, etc
│   │   ├── core/          # config.py, database.py
│   │   ├── models/        # person.py, poll.py, etc
│   │   ├── schemas/       # __init__.py com Pydantic
│   │   ├── services/
│   │   ├── ingestion/
│   │   └── main.py       # FastAPI app
│   ├── alembic/           # migrations
│   ├── venv/              # Python 3.13
│   └── requirements.txt
├── frontend/
│   ├── app/               # Next.js pages
│   │   ├── page.tsx       # Home
│   │   ├── eleicoes/
│   │   ├── candidatos/
│   │   ├── brasilia/
│   │   ├── midia/
│   │   ├── redes/
│   │   ├── agenda/
│   │   └── components/
│   └── package.json
└── STATUS.md
```

---

## NOTAS

- Python: `/opt/homebrew/bin/python3.13` (não 3.14)
- venv: `/Users/alceualvespasssosmac/dev/presidente/backend/venv`
- sem Docker
- GitHub max 100MB/arquivo