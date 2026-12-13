# Security Policy — Design Critique AI

- **Vision API Key Protection:** Google Gemini (`GEMINI_API_KEY`) executes strictly within the Python FastAPI backend (`POST /api/audit/stream`).
- **Upload Validation:** Uploaded UI screenshots are validated for safe image MIME types and memory limits prior to inference.
- **No Persistent PII Retention:** Audit screenshots process transiently in memory to produce 15-category WCAG 2.1 reports without public storage exposure.
