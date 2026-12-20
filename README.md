<div align="center">
  <img src="assets/animated-banner.svg" width="100%" alt="Design Critique AI — Vision UX Audit" />
</div>

# Design Critique AI 🎨

> **15-Category AI-Powered UI/UX Audit Tool — Gemini 2.0 Flash Vision × FastAPI × React 19**

Upload any UI screenshot and receive a comprehensive, real-time streaming design critique across **15 professional audit categories** — from visual hierarchy and WCAG accessibility to brand alignment and micro-interaction quality.

[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Gemini](https://img.shields.io/badge/Gemini_2.0_Flash-Vision-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev)
[![React](https://img.shields.io/badge/React_19-TypeScript-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br/>

<div align="center">

<img src="docs/screenshots/design-critique-ai-hero.jpg" alt="Design Critique AI Production Showcase" width="100%" />

*Figure 1: Authentic Design Critique AI dashboard — uploaded UI screenshot (left) alongside live streaming 15-category critique, health score ring, and priority fixes (right).*

</div>

---

## 🖼️ Interface Walkthrough

<div align="center">

| 1. Drag & Drop Upload Zone | 2. Full 15-Category Audit Dashboard |
|:---:|:---:|
| <img src="docs/screenshots/01-upload-screen.png" width="100%" /> | <img src="docs/screenshots/02-audit-dashboard.png" width="100%" /> |
| *Dark-theme upload portal with instant category chips* | *Dual-panel streaming critique & WCAG compliance breakdown* |

</div>

---

## 🏛️ System Architecture & SSE Streaming Pipeline

```mermaid
flowchart LR
    subgraph Client["Frontend (React 19 + TypeScript)"]
        Upload["UploadZone (Drag & Drop <= 10MB)"]
        Preview["ImagePreview (Left Panel)"]
        StreamUI["AnalysisPanel (SSE EventSource)"]
    end

    subgraph Backend["FastAPI Server (Python 3.11)"]
        Endpoint["POST /api/critique"]
        Pillow["Pillow In-Memory Resize (<= 1920x1920)"]
        Prompt["15-Category Heuristic Prompt Builder"]
    end

    subgraph AI["Google Cloud AI"]
        Gemini["Gemini 2.0 Flash Vision"]
    end

    Upload --> Preview
    Upload --> Endpoint
    Endpoint --> Pillow
    Pillow --> Prompt
    Prompt --> Gemini
    Gemini -->|"Structured JSON Output"| Endpoint
    Endpoint -->|"Progressive SSE Chunks"| StreamUI
```

### Real-Time Audit Sequence

```mermaid
sequenceDiagram
    actor Designer
    participant ReactUI as React 19 Client
    participant FastAPI as FastAPI Backend
    participant Pillow as Pillow Optimizer
    participant Gemini as Gemini 2.0 Flash Vision

    Designer->>ReactUI: Drops UI Screenshot (PNG/JPG/WebP)
    ReactUI->>ReactUI: Render local ImagePreview + loading skeleton
    ReactUI->>FastAPI: POST multipart image payload
    FastAPI->>Pillow: Validate size (<=10MB) & resize (max 1920px)
    Pillow-->>FastAPI: Optimized in-memory buffer (never persisted)
    FastAPI->>Gemini: Send image + 15-category WCAG/UX rubric
    Gemini-->>FastAPI: Return structured audit scores & fixes
    loop Progressive Category Streaming
        FastAPI-->>ReactUI: SSE event (category score, grade, remediation)
        ReactUI-->>Designer: Animate score ring & category cards live
    end
```

---

## 🔬 How It Works

| Step | Execution Stage | Key Benefit |
|:--:|:--|:--|
| **1** | Drag & drop any UI screenshot (`PNG` / `JPG` / `WebP`) into the upload zone | Instant local preview with zero page reloads |
| **2** | FastAPI validates size (`<= 10MB`) & Pillow downscales in-memory (`<= 1920x1920px`) | Lower token latency & zero disk persistence |
| **3** | Gemini 2.0 Flash Vision evaluates design against 15 heuristic & WCAG 2.1 rules | Structured, objective scoring rather than vague text |
| **4** | Frontend renders categories progressively via **Server-Sent Events (SSE)** | Immediate perceived responsiveness |
| **5** | Inspect overall Health Score (`0-100`), letter grade, priority fixes & highlights | Actionable engineering & design checklist |

---

## 📋 15 Audit Categories

| # | Category | What's Evaluated |
|:--:|:--|:--|
| 1 | **Visual Hierarchy** | Z-pattern, F-pattern, focal points, contrast of importance |
| 2 | **Color & Contrast** | WCAG contrast ratios, color harmony, semantic color use |
| 3 | **Typography** | Type scale, readability, line height, font pairing |
| 4 | **Spacing & Layout** | Grid consistency, whitespace, padding rhythm |
| 5 | **Accessibility (WCAG)** | AA/AAA compliance, alt text, focus states, keyboard nav |
| 6 | **CTA Clarity** | Button visibility, action language, conversion friction |
| 7 | **Navigation & Wayfinding** | IA clarity, breadcrumbs, menu structure |
| 8 | **Consistency & Design System** | Token consistency, component reuse, visual language |
| 9 | **Mobile Responsiveness** | Breakpoint behavior, viewport adaptation |
| 10 | **Touch Target Sizing** | 44×44px minimums, tap target density |
| 11 | **Information Architecture** | Content grouping, cognitive load, data density |
| 12 | **Loading & Empty States** | Skeleton screens, zero-data handling, progress indicators |
| 13 | **Error Handling UX** | Error messaging, recovery paths, inline validation |
| 14 | **Micro-interactions & Feedback** | Hover states, transitions, system feedback signals |
| 15 | **Overall Brand Alignment** | Visual identity cohesion, tone, personality |

---

## 🚀 Tech Stack

| Layer | Technology |
|:--|:--|
| **AI Engine** | Google Gemini 2.0 Flash (Vision multimodal) |
| **Backend** | Python 3.11 · FastAPI · SSE Streaming |
| **Image Processing** | Pillow (resize + compress before Gemini) |
| **Frontend** | React 19 · TypeScript · Vite |
| **Styling** | Pure CSS-in-JS (zero dependency, dark-theme SaaS) |
| **Communication** | Server-Sent Events (SSE) for progressive streaming |

---

## ⚡ Getting Started

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your GEMINI_API_KEY to .env
uvicorn main:app --reload --port 8000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

---

## 🏗️ Project Structure

```text
design-critique-ai/
├── backend/
│   ├── main.py              # FastAPI app — SSE streaming endpoint
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.tsx           # Two-panel layout orchestration
    │   ├── types.ts          # TypeScript interfaces
    │   └── components/
    │       ├── Header.tsx         # Top bar with branding
    │       ├── UploadZone.tsx     # Drag & drop image upload
    │       ├── ImagePreview.tsx   # Left panel — uploaded image + status
    │       └── AnalysisPanel.tsx  # Right panel — streaming critique cards
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

---

## 🔒 Security & Privacy

- Images are processed **in-memory only** — never persisted to disk or database.
- `GEMINI_API_KEY` is stored server-side only — never exposed to the browser bundle.
- Input size limit: **10MB** per image.
- Image resized to max **1920×1920px** before API call to minimize latency and cost.

---

---

## 👨‍💻 Author, Engineering Scope & Hiring Availability

**Obaidhur Rahaman** — **Multimodal AI & UI/UX Systems Engineer (Gemini 2.0 Vision · Starlette/FastAPI · React 19)**  
**Education:** B.E. ECE (Anna University Regional Campus Madurai) · Diploma CSE · Webflow & UI/UX Certified  
**Languages:** Tamil · English · Hindi  

- **Project Verified Impact (`design-critique-ai`):** Automated 15-category UI/UX & WCAG 2.1 AA/AAA screenshot audit engine streaming real-time progressive findings over SSE, secured with Starlette 1.10 & strict ALLOWED_ORIGINS CORS controls.
- **Career Transition — Immediate Joining (Currently Working):** Seeking a stronger **career growth opportunity** and ready for an **immediate / fast-track transition** across full-time, hybrid, on-site, or remote roles:
  - **Priority 1 (India):** **Chennai · Madurai · Coimbatore · Tamil Nadu · Bengaluru**
  - **Priority 2 (APAC):** **Singapore** *(Open to relocation / remote)*
  - **Priority 3 (GCC):** **Dubai (UAE) · Abu Dhabi · Saudi Arabia (Riyadh / Jeddah / KSA)**

<div align="center">

[![Career Switch](https://img.shields.io/badge/Career_Switch-Immediate_Transition-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)](mailto:rahaman171920@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-rahaman1721.framer.website-6366F1?style=for-the-badge&logo=framer&logoColor=white)](https://rahaman1721.framer.website)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-obaidhur--rahaman--1721z-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/obaidhur-rahaman-1721z)
[![Email](https://img.shields.io/badge/Email-rahaman171920@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rahaman171920@gmail.com)

<br/>

[![GitHub Profile](https://img.shields.io/badge/Explore_All_Repositories-github.com%2Frahaman1721-0F172A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahaman1721)

</div>

### 🔍 ATS Search Tags & Hiring Hashtags
#AIApplicationDeveloper #GeminiVision #Python #FastAPI #UIUXEngineer #WCAG #React19 #TypeScript #Accessibility #ChennaiJobs #MaduraiJobs #SingaporeJobs #DubaiJobs #SaudiArabiaJobs #ImmediateJoiner

<div align="center">
  <sub>Designed, Engineered & Security-Verified by Obaidhur Rahaman © 2026</sub>
</div>
