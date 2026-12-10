# SmartSum

SmartSum is a bilingual (**Arabic RTL** & **English LTR**) AI-powered document and text summarization web application built with React, TypeScript, Tailwind CSS, Express, and the official Google Gen AI SDK (`@google/genai`).

It converts long pasted text, `.pdf` files, and `.txt` files into concise, structured, readable summaries with optional key points — designed with a calm, editorial productivity workspace aesthetic.

---

## Features

- **Text & Document Summarization:**
  - Paste or type long text (up to 50,000 characters) with live character/word counts.
  - Drag-and-drop or browse `.pdf` and `.txt` files (up to 10 MB).
  - In-memory document extraction (`multer` memory storage + `unpdf`) — uploaded files are never written to disk or retained after processing.
- **Configurable Summary Output:**
  - **Length:** `Short`, `Medium`, or `Detailed`.
  - **Output Language:** `Arabic` or `English` (independent of the UI language).
  - **Key Points:** Toggleable structured takeaways list.
- **Full Bilingual Support (i18n):**
  - Instant switching between **English (LTR, Inter)** and **Arabic (RTL, IBM Plex Sans Arabic)**.
  - Persists user preferences (interface language, default length, default output language, default key points) in `localStorage`.
- **Editorial Results Actions:**
  - One-click **Copy** to clipboard, **Download TXT**, **Summarize Again**, and **Reset**.
- **Clean, Extensible Backend Architecture:**
  - Provider-agnostic AI interface (`AiSummarizationProvider`) isolating `@google/genai`.
  - Strict Zod input & AI response validation, rate limiting, and sanitized error handling without exposing secrets.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **Backend:** Node.js, Express 5, TypeScript, Zod, `express-rate-limit`
- **AI Provider:** Google Gemini API via official `@google/genai` SDK (default model: `gemini-3.5-flash-lite`)
- **Document Processing:** `multer` (memory storage) + `unpdf` (PDF text extraction)

---

## Project Structure

```text
SMARTSUM/
├── package.json              # Root scripts (dev, typecheck, build)
├── samples/                  # Ready-to-use sample TXT & PDF files for testing
├── client/
│   └── src/
│       ├── components/
│       │   ├── layout/       # AppShell, Sidebar, Header
│       │   ├── summarizer/   # TextInputArea, FileUploadZone, SummaryControls, SummaryResultPanel
│       │   └── ui/           # Button, SegmentedControl, Toggle
│       ├── pages/            # WorkspacePage, HistoryPage, SettingsPage
│       ├── services/         # API client & sample texts
│       ├── i18n/             # English & Arabic translation dictionaries
│       ├── hooks/            # useSettings (localStorage + LTR/RTL sync)
│       └── types/            # Shared frontend TypeScript types
└── server/
    ├── .env.example          # Environment variable template
    └── src/
        ├── config/           # Zod-validated env loader
        ├── routes/           # /api/health, /api/summarize
        ├── controllers/      # Request handling (JSON & multipart)
        ├── services/
        │   ├── ai/           # AiSummarizationProvider, GeminiSummarizationProvider, promptBuilder
        │   ├── documentExtractor.service.ts
        │   └── summarize.service.ts
        ├── validators/       # Zod schemas for requests & AI output
        ├── middleware/       # errorHandler, rateLimit, upload
        └── __tests__/        # Automated backend unit & HTTP tests
```

---

## Quick Start

### 1. Prerequisites
- **Node.js** 20+ (tested on Node.js 24)
- A free **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/apikey)

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure Environment Variables
Copy `server/.env.example` to `server/.env` and set your `GEMINI_API_KEY`:

```env
PORT=3001
CLIENT_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

> Never commit `server/.env` or expose your API key to the browser. `server/.env` is listed in `.gitignore`.

### 4. Run in Development
```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start both frontend (Vite) and backend (Express `tsx watch`) concurrently |
| `npm run typecheck` | Run TypeScript typechecking for both `server` and `client` |
| `npm run build` | Build production bundles for `server` and `client` |
| `npm --prefix server test` | Run automated backend unit & HTTP integration tests |

---

## API Reference

### `GET /api/health`
Returns server status and timestamp.

### `POST /api/summarize`
Supports two content types:

1. **JSON (`application/json`)**
   ```json
   {
     "text": "Source text to summarize...",
     "length": "short | medium | detailed",
     "outputLanguage": "ar | en",
     "includeKeyPoints": true
   }
   ```

2. **Multipart Form Data (`multipart/form-data`)**
   - `file`: `.pdf` or `.txt` file (max 10 MB)
   - `length`: `short | medium | detailed`
   - `outputLanguage`: `ar | en`
   - `includeKeyPoints`: `"true"` or `"false"`

**Success Response (`200 OK`):**
```json
{
  "summary": "...",
  "keyPoints": ["..."],
  "length": "medium",
  "outputLanguage": "en",
  "provider": "gemini",
  "sourceFilename": "sample-report.pdf",
  "extractedCharCount": 512
}
```
