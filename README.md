# FinOps Agentic Platform

An AI-driven, multi-agent FinOps platform for cloud cost management, built with **FastAPI** (Python) and **Angular 17** (TypeScript/Ionic).

## Architecture

The platform follows the **ORALC paradigm** (Observe → Reason → Act → Learn → Communicate) with autonomous agents:

| Agent | Role |
|-------|------|
| A01 | Data Ingestion — AWS CUR, manual uploads |
| A02 | Cost Normalization — FOCUS schema mapping |
| A03 | Cost Allocation — rule-based & ML allocation |
| A04 | Reporting & Analytics — dashboards, exports |
| A05 | Anomaly Detection — statistical & ML detection |
| A27 | Orchestrator — inter-agent coordination |

## Project Structure

```
ai-finops-platform/
├── backend/                    # Python FastAPI backend
│   ├── main.py                 # Application entry point
│   ├── agents/                 # Agent implementations
│   │   ├── a01_ingestion/      # Data Ingestion Agent
│   │   ├── a02_normalization/  # Cost Normalization Agent
│   │   ├── a03_allocation/     # Cost Allocation Agent
│   │   ├── a04_reporting/      # Reporting & Analytics Agent
│   │   ├── a05_anomaly/        # Anomaly Detection Agent
│   │   └── a27_orchestrator/   # Orchestrator Agent
│   ├── api/openapi/            # OpenAPI specifications
│   ├── services/               # Shared business logic
│   ├── models/                 # Pydantic & SQLAlchemy models
│   ├── utils/                  # Shared utilities
│   ├── config/                 # Airflow DAGs, app config
│   └── tests/                  # Integration & unit tests
├── frontend/                   # Angular 17 frontend
│   ├── src/app/
│   │   ├── core/               # Auth, guards, interceptors, services
│   │   ├── shared/             # Reusable components, styles, types
│   │   └── features/           # Feature modules (50+ screens)
│   ├── package.json
│   └── tsconfig.json
├── ddl/migrations/             # SQL DDL scripts (V001–V024)
├── config/
│   ├── helm/                   # Helm chart values & templates
│   ├── seed/                   # Seed data & infrastructure configs
│   ├── prometheus/             # Alerting & recording rules
│   └── ci-cd/                  # GitHub Actions workflows
├── infra/
│   ├── terraform/              # AWS EKS + RDS + Redis IaC
│   ├── kubernetes/             # K8s manifests
│   └── policies/               # OPA Rego authorization policies
├── docs/
│   ├── walkthrough/            # Interactive HTML walkthrough
│   └── architecture/           # Dependency maps & diagrams
├── docker-compose.yml          # Local development stack
├── .env.example                # Environment variable template
└── requirements.txt            # Python dependencies
```

## Quick Start

### Prerequisites

- Python 3.12+
- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 16 (or use Docker)
- Redis 7 (or use Docker)

### Option 1: Docker Compose (Recommended)

```bash
# Clone and configure
cp .env.example .env
# Edit .env with your values

# Start all services
docker compose up -d

# Apply database migrations (auto-applied on first run via init scripts)
# Frontend: http://localhost:4200
# Backend API: http://localhost:8000/api/docs
# PostgreSQL: localhost:5432
# Redis: localhost:6379
```

### Option 2: Local Development

```bash
# Backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn backend.main:app --reload --port 8000

# Frontend (separate terminal)
cd frontend
npm install
npm start
# Open http://localhost:4200
```

### Database Setup

DDL migrations are in `ddl/migrations/` and numbered V001–V024. Apply them in order:

```bash
# Via psql
for f in ddl/migrations/V*.sql; do
  psql -U finops -d finops -f "$f"
done
```

## Configuration

- **Backend**: Environment variables via `.env` (see `.env.example`)
- **Frontend**: `frontend/src/environments/environment.ts`
- **Infrastructure**: `infra/terraform/main.tf` (AWS EKS, RDS, ElastiCache)
- **Monitoring**: `config/prometheus/` (alerting & recording rules)
- **CI/CD**: `config/ci-cd/github-actions.yaml`

## Tech Stack

**Backend**: FastAPI, SQLAlchemy, Pydantic, Redis, Celery, scikit-learn, pandas  
**Frontend**: Angular 17 (standalone), Ionic, Chart.js, RxJS  
**Database**: PostgreSQL 16 with Row-Level Security  
**Infrastructure**: AWS EKS, Terraform, Helm, ArgoCD  
**Auth**: AWS Cognito + JWT  
**Observability**: Prometheus, Grafana, OpenTelemetry

## License

Proprietary — Datachain Solutions LTD
