# Security Policy — Design Critique AI

## Security Controls
- **In-Memory Processing**: Uploaded UI screenshots are resized in-memory via Pillow (`<= 1920x1920px`) and never written to disk or persisted in a database.
- **Server-Side API Keys**: `GEMINI_API_KEY` resides exclusively in the FastAPI backend environment and is never bundled into the React client.
- **Payload Caps**: Strict `10MB` maximum upload validation enforced server-side.

## Reporting a Vulnerability
Report vulnerabilities privately to **rahaman171920@gmail.com**.
