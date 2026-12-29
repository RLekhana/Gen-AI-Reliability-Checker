# Verification Methodology & Mathematical Formulation

## 1. Overview

The primary challenge in evaluating GenAI factual reliability is that LLMs often generate ungrounded, hallucinated, or subtly distorted assertions with high syntactic fluency. Asking an LLM to evaluate itself ("Self-Reflection") often repeats the same hallucination. 

To eliminate this vulnerability, our system implements:
1. **External Multi-Corpora Retrieval Grounding**
2. **Source Quality & Credibility Weighting**
3. **Natural Language Inference (NLI) & Nuance Analysis**
4. **Deterministic, Explainable Mathematical Scoring Formulas**

---

## 2. Claim Classification Taxonomy

Input text is decomposed into atomic claims and categorized into 10 standard types:

| Type | Description | Weight ($w_i$) | Verifiability |
| :--- | :--- | :---: | :---: |
| `SCIENTIFIC` | Peer-reviewed laws, chemical/physical formulas, medical facts | 1.25 | Verifiable |
| `NUMERICAL` | Explicit measurements, quantitative metrics, or calculations | 1.20 | Verifiable |
| `HISTORICAL` | Documented past human events, treaties, dates, or inventions | 1.15 | Verifiable |
| `STATISTICAL` | Census figures, survey findings, demographic percentages | 1.15 | Verifiable |
| `GEOGRAPHICAL` | Capitals, boundaries, coordinates, topographical entities | 1.10 | Verifiable |
| `TEMPORAL` | Explicit chronological sequences and timelines | 1.10 | Verifiable |
| `FACTUAL` | General objective real-world assertions | 1.00 | Verifiable |
| `PREDICTION` | Future projections (evaluated on conditional consensus) | 0.50 | Neutral |
| `OPINION` | Subjective aesthetic or emotional viewpoints | 0.00 | Non-verifiable |
| `SUBJECTIVE` | Personal preferences, taste, or stylistic judgments | 0.00 | Non-verifiable |

---

## 3. Source Quality Scoring Formulation

Each retrieved evidence source $s$ is assigned an objective quality score $Q(s) \in [0.0, 1.0]$:

$$Q(s) = w_{\text{domain}} \cdot R(d) + w_{\text{type}} \cdot T(s) + w_{\text{official}} \cdot O(s)$$

Where:
- $w_{\text{domain}} = 0.50$: Weight of domain reputation $R(d)$.
- $w_{\text{type}} = 0.30$: Weight of content classification type $T(s)$.
- $w_{\text{official}} = 0.20$: Weight of official or peer-reviewed status $O(s)$.

### Domain Authority Hierarchy
1. **Government & Global Bodies** (`.gov`, `.mil`, NASA, WHO, UN): $R(d) = 1.00$, $Q(s) = 1.00$
2. **Academic & Peer-Reviewed** (`.edu`, Nature, Science, arXiv): $R(d) = 0.95$, $Q(s) = 0.95$
3. **Authoritative Encyclopedias** (Wikipedia, Britannica): $R(d) = 0.85$, $Q(s) = 0.85$
4. **Major Reputable News** (Reuters, AP News, BBC, NYT): $R(d) = 0.80$, $Q(s) = 0.80$
5. **Standards & Tech Documentation** (W3C, IETF, MDN): $R(d) = 0.75$, $Q(s) = 0.75$
6. **Commercial Blogs & General Web**: $R(d) = 0.40$, $Q(s) = 0.40$
7. **Unverified Forums & Social Media** (Reddit, Twitter, Quora): $R(d) = 0.15$, $Q(s) = 0.15$

---

## 4. Claim Reliability Score Formula

For each atomic claim $c_i$, the reliability score $S_i \in [0, 100]$ is computed as:

$$S_i = 100 \times \left( V_i \cdot \bar{Q}_i \cdot \text{Support}_i \cdot A_i \right) - P_{\text{contradiction}} - P_{\text{hallucination}}$$

Where:
- **$V_i$ (Verdict Base)**: `SUPPORTED` = 1.0, `PARTIALLY_SUPPORTED` = 0.5, `UNVERIFIED` = 0.2, `CONTRADICTED` = 0.0.
- **$\bar{Q}_i$**: Mean source quality of retrieved evidence passages for claim $i$.
- **$\text{Support}_i$**: NLI semantic entailment coefficient $\in [0.0, 1.0]$.
- **$A_i$ (Cross-Source Agreement Bonus)**: $1.0 + \min(0.20, (N_{\text{domains}} - 1) \times 0.08)$.
- **$P_{\text{contradiction}}$**: Direct contradiction penalty ($80 \times \text{Severity} \times \bar{Q}_i$).
- **$P_{\text{hallucination}}$**: Deduction scaled by flagged hallucination indicators ($15 \times \frac{H_i}{100}$).

---

## 5. Overall Document Reliability Score

$$\text{Reliability}_{\text{overall}} = \left( \frac{\sum_{i=1}^N w_i \cdot S_i}{\sum_{i=1}^N w_i} \right) \times \left( 1.0 - 0.6 \cdot \frac{N_{\text{contradicted}}}{N} \right)$$

### Reliability Tiers:
- **90 – 100**: HIGHLY RELIABLE (Authoritatively grounded)
- **75 – 89**: RELIABLE (Well-supported with solid evidence)
- **50 – 74**: PARTIALLY RELIABLE (Mixed support or partial qualification gaps)
- **25 – 49**: LOW RELIABILITY (Significant unverified assertions)
- **0 – 24**: UNRELIABLE (Direct factual contradictions or severe hallucination)

---

## 6. Invariant Verification Rules
1. **Missing Evidence Rule**: An absence of external evidence results strictly in `UNVERIFIED`. It is never classified as `CONTRADICTED` without reliable opposing evidence.
2. **Subjectivity Rule**: Subjective claims and opinions have weight $w_i = 0$ and do not drag down document factual reliability.
3. **Multi-Domain Corroboration**: Multiple independent sources discussing the same claim earn an agreement bonus $A_i$.
