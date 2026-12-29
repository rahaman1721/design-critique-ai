# Architecture Overview — design-critique-ai

> **Project:** Design Critique AI 🎨  
> **Classification:** Applied Generative AI & Full-Stack Web Application  
> **Last Verified:** 2026-12-21

## 1. System Structure
- **Repository Footprints:** `66` tracked files across top-level directories:
- `.github/`
- `assets/`
- `backend/`
- `docs/`
- `frontend/`
- **Detected Stack & Libraries:** @types/react, @types/react-dom, @vitejs/plugin-react, FastAPI, Pydantic, Python, react, react-dom, typescript, vite
- **Automation & CI:** `.github/workflows/ci.yml`

## 2. Logical Data & Control Flow

```mermaid
flowchart LR
    User["User / Reviewer Client"] --> Surface["Presentation / Entry Layer (design-critique-ai)"]
    Surface --> Core["Core Processing / Static Assets / Domain Rules"]
    Core --> Storage["Persistence / Output Layer"]
```

## 3. Architectural Boundaries & Design Principles
- **Separation of Concerns:** UI views, domain logic, configuration templates, and security documentation live in distinct directories with zero mixed secret material.
- **Configuration Hygiene:** Runtime credentials (where applicable) are excluded via `.gitignore` and injected solely through server/build environment variables—never bundled into tracked source files.
- **Verification Discipline:** Repository changes follow branch-based PR review and automated status checks before landing on `main`.
