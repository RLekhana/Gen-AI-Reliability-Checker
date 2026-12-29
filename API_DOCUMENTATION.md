# REST API Documentation & Specification

Base URL: `http://localhost:8000/api`

Interactive Swagger UI: `http://localhost:8000/docs`  
Interactive ReDoc: `http://localhost:8000/redoc`

---

## 1. Verification Endpoints

### `POST /api/verify`
Submit an AI response to execute full factual extraction, multi-source evidence retrieval, NLI comparison, contradiction detection, and deterministic scoring.

#### Request Body
```json
{
  "text": "Thomas Edison invented the telephone in 1876. Water freezes at 0°C under standard atmospheric pressure.",
  "mode": "standard",
  "llm_provider": "gemini",
  "search_provider": "duckduckgo",
  "user_id": null
}
```

#### Response (200 OK)
```json
{
  "id": "a6feb16a-e020-4ef7-9402-14e83f774349",
  "raw_input": "Thomas Edison invented the telephone in 1876. Water freezes at 0°C under standard atmospheric pressure.",
  "overall_reliability_score": 45.2,
  "reliability_category": "LOW RELIABILITY",
  "hallucination_risk_score": 47.5,
  "hallucination_risk_category": "Medium",
  "confidence_score": 85.0,
  "statistics": {
    "total_claims": 2,
    "supported_count": 1,
    "partially_supported_count": 0,
    "contradicted_count": 1,
    "unverified_count": 0,
    "opinion_count": 0,
    "supported_percentage": 50.0,
    "contradicted_percentage": 50.0
  },
  "summary": "Analyzed 2 claim(s): 1 supported, 0 partially supported, 1 contradicted, and 0 unverified...",
  "claims": [
    {
      "id": "claim-01",
      "position": 0,
      "claim_text": "Thomas Edison invented the telephone in 1876.",
      "claim_type": "HISTORICAL",
      "is_verifiable": true,
      "verdict": "CONTRADICTED",
      "reliability_score": 5.0,
      "confidence_score": 88.0,
      "hallucination_risk": 90.0,
      "explanation": "Contradicted by historical record: Alexander Graham Bell was awarded the first US patent for the telephone in 1876.",
      "contradiction_type": "DIRECT",
      "search_query": "Thomas Edison telephone invention 1876",
      "evidences": [
        {
          "id": "ev-01",
          "title": "Alexander Graham Bell - Invention of the Telephone",
          "url": "https://en.wikipedia.org/wiki/Invention_of_the_telephone",
          "text_snippet": "Alexander Graham Bell was awarded the first US patent for the telephone in March 1876...",
          "relevance_score": 0.95,
          "source": {
            "domain": "en.wikipedia.org",
            "source_type": "AUTHORITATIVE_ENCYCLOPEDIA",
            "reputation_score": 0.85
          }
        }
      ]
    },
    {
      "id": "claim-02",
      "position": 1,
      "claim_text": "Water freezes at 0°C under standard atmospheric pressure.",
      "claim_type": "SCIENTIFIC",
      "is_verifiable": true,
      "verdict": "SUPPORTED",
      "reliability_score": 95.0,
      "confidence_score": 92.0,
      "hallucination_risk": 5.0,
      "explanation": "Supported by scientific evidence: The freezing point of pure water under 1 atm is 0°C.",
      "evidences": []
    }
  ],
  "execution_time_ms": 680.4,
  "status": "COMPLETED"
}
```

---

## 2. History & Audit Endpoints

### `GET /api/history`
Query parameters:
- `page` (int, default=1)
- `page_size` (int, default=10)
- `search` (string, optional)
- `category` (string, optional: `HIGHLY RELIABLE`, `RELIABLE`, `PARTIALLY RELIABLE`, `LOW RELIABILITY`, `UNRELIABLE`)

### `GET /api/verify/{id}`
Fetch a specific verification audit report by its UUID.

### `DELETE /api/verification/{id}`
Delete a verification record and its child claims/evidences.

---

## 3. Analytics & Benchmarking Endpoints

### `GET /api/statistics`
Retrieve system-wide global aggregation metrics, verdict distribution, claim classification counts, and recent reliability timeline trends.

### `GET /api/evaluate` & `POST /api/evaluate/run`
Run or fetch the latest benchmark metrics across the gold standard test dataset. Returns Accuracy, Macro Precision, Recall, F1, and Confusion Matrix.

### `GET /api/demo/samples`
Retrieve curated preset demo scenarios.

### `GET /api/health`
System connectivity, database status, and configured provider diagnostics.
