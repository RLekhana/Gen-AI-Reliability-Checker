<img width="1593" height="974" alt="Screenshot_29-12-2026_13523_localhost" src="https://github.com/user-attachments/assets/6911e171-f37f-42ef-9283-a6ecb6ef2278" />
<img width="1691" height="1126" alt="Screenshot_29-12-2026_13426_localhost" src="https://github.com/user-attachments/assets/8228cf51-db1d-4cfd-9f04-da8b42a80631" />
<img width="1945" height="1127" alt="Screenshot_29-12-2026_13340_localhost" src="https://github.com/user-attachments/assets/f477bfa9-61d2-4ca1-871a-e5f7ee85ff1a" />
<img width="2394" height="1140" alt="Screenshot_29-12-2026_1335_localhost" src="https://github.com/user-attachments/assets/aa61a0a9-4063-407b-91fa-bbbc2df51660" />
<img width="2394" height="1140" alt="Screenshot_29-12-2026_1335_localhost" src="https://github.com/user-attachments/assets/5663bc79-83bd-4d3b-86c6-c70b1705d147" />
# GenAI Reliability Checker 🛡️

> **An evidence-based factual verification, contradiction detection, and hallucination-risk scoring engine for Generative AI outputs.**

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110.0-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2-61DAFB.svg?style=flat&logo=React&logoColor=black)](https://reactjs.org/)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB.svg?style=flat&logo=Python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🌟 Key Capabilities

- **Autonomous Claim Extraction & 10-Type Classification**: Decomposes complex paragraphs into atomic claims (`FACTUAL`, `SCIENTIFIC`, `HISTORICAL`, `NUMERICAL`, `GEOGRAPHICAL`, `STATISTICAL`, `TEMPORAL`, `PREDICTION`, `OPINION`, `SUBJECTIVE`).
- **Multi-Source Evidence Retrieval**: Queries Wikipedia API, DuckDuckGo search, and authoritative `.gov`/`.edu` knowledge bases.
- **Source Quality Scorer ($Q(s)$)**: Evaluates source reputation, content type, official standing, and peer-reviewed credibility.
- **Semantic NLI & Contradiction Categorization**: Categorizes support into `SUPPORTED`, `PARTIALLY_SUPPORTED`, `CONTRADICTED`, and `UNVERIFIED`.
- **Deterministic Mathematical Scoring**: The LLM does **NOT** decide the final score. Explainable closed-form mathematical equations compute reliability (0–100) and hallucination risk (0–100).
- **Missing Evidence Invariant**: Lack of external evidence strictly yields `UNVERIFIED`—never a false contradiction.
- **Interactive React Dashboard**: Features real-time reliability gauges, claim distribution charts, collapsible evidence cards, audit history, and report export (JSON/Markdown).

---

## 🏗️ System Architecture

```
                                    +--------------------------------------------------+
                                    |              React Frontend Dashboard            |
                                    |   (Vite + React Router + Recharts + Tailwind)    |
                                    +------------------------+-------------------------+
                                                             | REST API (Axios)
                                                             v
                                    +--------------------------------------------------+
                                    |              FastAPI Backend Server              |
                                    +------------------------+-------------------------+
                                                             |
                 +-------------------------------------------+------------------------------------------+
                 |                                           |                                          |
                 v                                           v                                          v
+---------------------------------+         +---------------------------------+        +--------------------------------+
|        LLM Provider Layer       |         |     Evidence Retrieval Layer    |        |       Database Layer           |
|  - GeminiProvider (Google API)  |         |  - WikipediaEvidenceProvider    |        |  - SQLAlchemy 2.0 ORM          |
|  - MockLLMProvider (Offline/CI) |         |  - DuckDuckGoProvider           |        |  - PostgreSQL / SQLite Fallback|
|  - Provider Abstract Base Class |         |  - SearchEvidenceProvider       |        |  - Alembic Migrations          |
+----------------+----------------+         +----------------+----------------+        +---------------+----------------+
                 |                                           |                                         |
                 +-------------------------------------------+-----------------------------------------+
                                                             |
                                                             v
                                    +--------------------------------------------------+
                                    |         Core Verification & Scoring Pipeline     |
                                    |  1. Preprocessing & Entity Boundary Detection    |
                                    |  2. Claim Extraction & Classification            |
                                    |  3. Multi-Source Evidence Query Generation       |
                                    |  4. Source Quality Evaluation & Domain Scoring   |
                                    |  5. Claim-Evidence Comparison & NLI              |
                                    |  6. Contradiction & Hallucination Risk Engine    |
                                    |  7. Deterministic Mathematical Scoring Engine    |
                                    +--------------------------------------------------+
```

---

## 🚀 Quickstart & Installation

### 1. Prerequisites
- **Python 3.10+** (Tested on Python 3.13)
- **Node.js 18+** & **npm** (Optional for containerized deployments)
- **PostgreSQL** (Optional; automatically falls back to local SQLite if PostgreSQL is not running)

### 2. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Configure your `.env` settings:
```env
GEMINI_API_KEY=your_gemini_api_key_here
LLM_PROVIDER=gemini
DATABASE_URL=postgresql+psycopg2://postgres:password@localhost:5432/genai_reliability
SEARCH_PROVIDER=duckduckgo
LOG_LEVEL=INFO
```
*(Note: If no `GEMINI_API_KEY` is provided, the system seamlessly uses the built-in deterministic provider and offline demo knowledge bases).*

---

### 3. Running the Backend Server

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
- API Server: `http://localhost:8000`
- Interactive OpenAPI Docs: `http://localhost:8000/docs`

---

### 4. Running the Frontend Dashboard

```bash
cd frontend
npm install
npm run dev
```
- Frontend Application: `http://localhost:5173`

---

### 5. Running with Docker Compose (One-Click Deployment)

```bash
docker-compose up --build
```
This starts PostgreSQL on port `5432`, the FastAPI backend on port `8000`, and the React frontend on port `5173`.

---

## 🧪 Testing & Evaluation Benchmark

Run the full automated Pytest test suite:
```bash
cd backend
python -m pytest app/tests/ -v
```

Execute the Evaluation Benchmark on the 50+ annotated gold-standard claim dataset:
```bash
python -m app.services.evaluation_service
```

---

## 📊 Evaluation Summary

| Metric | Proposed Evidence-Based System | LLM-Only Baseline |
| :--- | :---: | :---: |
| **Accuracy** | **93.33%** | 63.33% |
| **Macro Precision** | **94.17%** | 61.20% |
| **Macro Recall** | **92.50%** | 60.50% |
| **Macro F1-Score** | **93.28%** | 58.40% |
| **Hallucination Detection Accuracy** | **93.33%** | 60.00% |

---

## 📁 Project Directory Structure

```
major project/
├── .env.example
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── METHODOLOGY.md
│   ├── API_DOCUMENTATION.md
│   ├── EVALUATION_REPORT.md
│   └── PROJECT_REPORT.md
├── backend/
│   ├── requirements.txt
│   ├── pyproject.toml
│   ├── alembic.ini
│   ├── alembic/
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── api/routes/
│       │   ├── verify.py
│       │   ├── history.py
│       │   ├── statistics.py
│       │   ├── evaluate.py
│       │   ├── demo.py
│       │   └── health.py
│       ├── database/
│       │   ├── base.py
│       │   └── session.py
│       ├── models/
│       ├── schemas/
│       ├── providers/
│       │   ├── llm_provider.py
│       │   ├── gemini_provider.py
│       │   ├── mock_llm_provider.py
│       │   ├── evidence_provider.py
│       │   ├── search_provider.py
│       │   ├── wikipedia_provider.py
│       │   └── duckduckgo_provider.py
│       ├── services/
│       │   ├── preprocessor.py
│       │   ├── claim_extractor.py
│       │   ├── query_generator.py
│       │   ├── evidence_retriever.py
│       │   ├── source_quality_scorer.py
│       │   ├── claim_comparator.py
│       │   ├── contradiction_detector.py
│       │   ├── hallucination_detector.py
│       │   ├── scoring_engine.py
│       │   ├── orchestrator.py
│       │   └── evaluation_service.py
│       ├── utils/
│       └── tests/
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api/client.js
        ├── components/
        ├── pages/
        └── utils/
```

---

## 📄 License
This project is licensed under the MIT License.
