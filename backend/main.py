"""
FinOps Agentic Platform — Backend Entry Point
==============================================
FastAPI application that orchestrates all FinOps agents (A01–A27).
Each agent runs as an independent service module behind a unified gateway.

Usage:
    uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
"""

import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ── Agent routers (lazy-loaded per agent module) ─────────────────────────────
# from backend.agents.a01_ingestion.routes import router as ingestion_router
# from backend.agents.a02_normalization.routes import router as normalization_router
# from backend.agents.a03_allocation.routes import router as allocation_router
# from backend.agents.a04_reporting.routes import router as reporting_router
# from backend.agents.a05_anomaly.routes import router as anomaly_router
# from backend.agents.a27_orchestrator.routes import router as orchestrator_router


@asynccontextmanager
async def lifespan(application: FastAPI):
    """Startup/shutdown lifecycle — initialise DB pool, Redis, agent registry."""
    # TODO: Initialize database connection pool
    # TODO: Connect to Redis pub/sub for inter-agent communication
    # TODO: Register all agents with the orchestrator
    print("🚀 FinOps Platform starting — agents initializing...")
    yield
    print("🛑 FinOps Platform shutting down — releasing resources...")


app = FastAPI(
    title="FinOps Agentic Platform API",
    description="Multi-agent FinOps platform with ORALC paradigm agents",
    version="0.1.0",
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# ── CORS ─────────────────────────────────────────────────────────────────────
ALLOWED_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Health check ─────────────────────────────────────────────────────────────
@app.get("/health", tags=["system"])
async def health_check():
    return {"status": "healthy", "service": "finops-platform"}


@app.get("/api/v1/agents", tags=["system"])
async def list_agents():
    """List all registered agents and their status."""
    return {
        "agents": [
            {"id": "A01", "name": "Data Ingestion", "status": "active"},
            {"id": "A02", "name": "Cost Normalization", "status": "active"},
            {"id": "A03", "name": "Cost Allocation", "status": "active"},
            {"id": "A04", "name": "Reporting & Analytics", "status": "active"},
            {"id": "A05", "name": "Anomaly Detection", "status": "active"},
            {"id": "A27", "name": "Orchestrator", "status": "active"},
        ]
    }


# ── Mount agent routers ─────────────────────────────────────────────────────
# Uncomment as agents are wired up:
# app.include_router(ingestion_router, prefix="/api/v1/ingestion", tags=["A01 Ingestion"])
# app.include_router(normalization_router, prefix="/api/v1/normalization", tags=["A02 Normalization"])
# app.include_router(allocation_router, prefix="/api/v1/allocation", tags=["A03 Allocation"])
# app.include_router(reporting_router, prefix="/api/v1/reporting", tags=["A04 Reporting"])
# app.include_router(anomaly_router, prefix="/api/v1/anomaly", tags=["A05 Anomaly"])
# app.include_router(orchestrator_router, prefix="/api/v1/orchestrator", tags=["A27 Orchestrator"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
