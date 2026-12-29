# System Architecture & Technical Specifications

## 1. High-Level Architecture Overview

The **GenAI Reliability Checker** is designed as a decoupled, multi-tier evidence-based verification platform. It sits between AI response generation and end-user consumption to provide rigorous, explainable factual auditing.

```
+-----------------------------------------------------------------------------------+
|                                PRESENTATION TIER                                  |
|  React 18 Dashboard + Vite + Tailwind CSS + Recharts (Interactive UI & Visuals)  |
+-----------------------------------------+-----------------------------------------+
                                          | REST API (HTTP / JSON)
                                          v
+-----------------------------------------------------------------------------------+
|                                APPLICATION TIER                                   |
|               FastAPI High-Performance Async Python Microservice                  |
|                                                                                   |
|  +--------------------+  +----------------------+  +---------------------------+  |
|  | Input Preprocessor |  | Claim Extractor &    |  | Query Generator &         |  |
|  | & Sanitization     |  | 10-Type Classifier   |  | Search Dispatcher         |  |
|  +--------------------+  +----------------------+  +---------------------------+  |
|  +--------------------+  +----------------------+  +---------------------------+  |
|  | Multi-Source       |  | Domain Reputation &  |  | Semantic NLI &            |  |
|  | Evidence Retriever |  | Source Quality Tier  |  | Contradiction Detector   |  |
|  +--------------------+  +----------------------+  +---------------------------+  |
|  +--------------------+  +----------------------+  +---------------------------+  |
|  | Hallucination Risk |  | Deterministic Math   |  | Verification Pipeline     |  |
|  | Estimation Engine  |  | Scoring Engine       |  | Orchestrator              |  |
|  +--------------------+  +----------------------+  +---------------------------+  |
+-----------------------------------------+-----------------------------------------+
                                          |
                     +--------------------+--------------------+
                     |                                         |
                     v                                         v
+-----------------------------------------+   +-------------------------------------+
|             DATA STORAGE TIER           |   |       EXTERNAL PROVIDER LAYER       |
|  SQLAlchemy 2.0 ORM                     |   |  - Google Gemini API (LLM)          |
|  PostgreSQL (Production)                |   |  - Wikipedia API (Encyclopedia)     |
|  SQLite (Zero-Config Local Fallback)    |   |  - DuckDuckGo / Tavily (Live Web)   |
|  Alembic Migration Versioning           |   |  - Grounded Corpus (Offline / CI)   |
+-----------------------------------------+   +-------------------------------------+
```

---

## 2. Data Flow Diagrams (DFD)

### 2.1 DFD Level 0 (Context Diagram)
```
                  +--------------------------------+
                  |           End User             |
                  +---------------+----------------+
                                  |
          1. AI Text Input        |  8. Explainable Reliability Report,
                                  |     Hallucination Risk & Citations
                                  v
+--------------------------------------------------------------------+
|                                                                    |
|             0.0 GenAI Reliability Verification Engine              |
|                                                                    |
+-------------------+----------------------------+-------------------+
                    |                            |
    2. Query Search | 3. Evidence Passages       | 4. Audit Log Persistence
                    v                            v
      +----------------------------+   +----------------------------+
      |  External Knowledge Base   |   |   PostgreSQL / SQLite DB   |
      |  (Wikipedia, Web, .gov)    |   |  (Verifications, Claims)   |
      +----------------------------+   +----------------------------+
```

### 2.2 DFD Level 1 (Decomposition Diagram)
```
[User Input] 
     │
     ▼
(1.0 Preprocessing) ──► Cleaned Text & Entities
     │
     ▼
(2.0 Claim Extraction & Classification) ──► List of Atomic Classified Claims
     │
     ▼
(3.0 Query Generation) ──► Targeted Search Queries
     │
     ▼
(4.0 Evidence Retrieval & Deduplication) ◄──► [External Knowledge Corpora]
     │
     ▼
(5.0 Source Quality Evaluation) ──► Domain Reputation & Quality Q(s)
     │
     ▼
(6.0 NLI Claim-Evidence Comparison) ──► Support, Contradiction & Nuance
     │
     ▼
(7.0 Hallucination Risk Estimation) ──► Risk Score (0-100) & Indicators
     │
     ▼
(8.0 Deterministic Mathematical Scoring) ──► Document Reliability Score
     │
     ▼
(9.0 Storage & Report Generation) ──► [Database] & [User Dashboard]
```

---

## 3. Entity-Relationship (ER) Diagram

```
+------------------+         +-------------------------+
|      users       |         |      verifications      |
+------------------+         +-------------------------+
| id (PK)          |<---1:N--| id (PK)                 |
| email            |         | user_id (FK)            |
| username         |         | raw_input               |
| created_at       |         | overall_reliability     |
+------------------+         | reliability_category    |
                             | hallucination_risk      |
                             | confidence_score        |
                             | total_claims            |
                             | supported_count         |
                             | contradicted_count      |
                             | summary                 |
                             | execution_time_ms       |
                             | created_at              |
                             +------------+------------+
                                          |
                                         1:N
                                          |
                                          v
                             +-------------------------+
                             |         claims          |
                             +-------------------------+
                             | id (PK)                 |
                             | verification_id (FK)    |
                             | position                |
                             | claim_text              |
                             | claim_type              |
                             | is_verifiable           |
                             | verdict                 |
                             | reliability_score       |
                             | confidence_score        |
                             | hallucination_risk      |
                             | explanation             |
                             | contradiction_type      |
                             | search_query            |
                             | created_at              |
                             +------------+------------+
                                          |
                                         1:N
                                          |
                                          v
+------------------+         +-------------------------+
|     sources      |         |        evidence         |
+------------------+         +-------------------------+
| id (PK)          |<---1:N--| id (PK)                 |
| domain           |         | claim_id (FK)           |
| name             |         | source_id (FK)          |
| source_type      |         | text_snippet            |
| reputation_score |         | title                   |
| official_status  |         | url                     |
| peer_reviewed    |         | published_date          |
| created_at       |         | relevance_score         |
+------------------+         | is_used                 |
                             | provenance              |
                             | created_at              |
                             +-------------------------+
```

---

## 4. Provider Layer Abstraction

To ensure complete modularity and prevent vendor lock-in, external LLMs and search engines are decoupled behind abstract base classes:

1. **`LLMProvider` Abstract Base Class**:
   - `GeminiProvider`: Connects to Google Generative AI API using structured JSON schema.
   - `MockLLMProvider`: Deterministic fallback enabling 100% test coverage and offline operation.
2. **`EvidenceProvider` Abstract Base Class**:
   - `WikipediaEvidenceProvider`: Queries Wikimedia REST API directly.
   - `DuckDuckGoProvider`: Queries live web search without requiring API keys.
   - `SearchEvidenceProvider`: Multi-source aggregator with automated fallbacks.
   - `MockEvidenceProvider`: Deterministic grounded index for unit tests and benchmarks.
