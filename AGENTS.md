# AI Assistant — frontend

Next.js chat UI for the AI assistant: model picker (13 LLMs), temperature, light/dark theme, temporary chat, RAG controls (upload/pick PDFs, keyword + hybrid search), rendering of streamed markdown and reasoning, token counts, and sidebar chat history with auto-generated titles. Backend: `../AI_assistant_backend`.

## Stack

- Next.js 16 (App Router, `src/`), React 19, TypeScript strict
- MUI 7 + Emotion
- `pg` (Supabase Postgres) + `ioredis` for chat persistence, used server-side in route handlers
- `streamdown`, `react-markdown` + `remark-gfm` + `rehype-highlight` for rendering
- npm (`package-lock.json`)

## Commands

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev | `npm run dev` → http://localhost:3000 (backend expected on :8000) |
| Build / typecheck | `npm run build` |
| Lint | `npm run lint` (runs `eslint .`) |

There are no tests. Before finishing, run `npm run lint` and `npx tsc --noEmit`. ESLint already reports 12 errors and 9 warnings, so don't add new ones.

## Structure

| Path | Role |
|---|---|
| `src/app/page.tsx` | Main chat page (~930 lines): state, SSE parsing, wiring of all controls |
| `src/app/layout.tsx`, `globals.css` | Root layout, theme |
| `src/app/types.ts` | Shared types (messages, chats, RAG refs, token counts) |
| `src/app/api/chat/stream/route.ts` | Proxies to backend `POST /api/chats/generate` and passes the SSE through |
| `src/app/api/chat/email/rewrite/route.ts` | Proxies to backend email assistant |
| `src/app/api/chats/**` | Chat/message CRUD against Postgres + Redis via `src/lib/chatService.ts` |
| `src/app/api/ragAPI.ts` | **Client-side** axios calls straight to the backend `/rag`, `/files` |
| `src/lib/db.ts` | `pg` Pool, lazy Redis singleton, `CACHE_KEYS`, `CACHE_TTL` |
| `src/lib/chatService.ts` | Chat persistence logic (cache-aside: Redis in front of Postgres) |
| `src/lib/modelPricing.ts` | Per-model pricing + cost estimation shown in the chat |
| `src/lib/auth.ts` | `getUserId()` reads the user ID from env (single-user, no real auth) |
| `src/components/chat/` | Message list, streaming markdown, reasoning box, document dialog |
| `src/components/controls/` | Model/temperature/tone selectors, RAG controls, message input |
| `src/components/shared/` | Top bar, dialogs, welcome message |
| `src/components/data.ts` | Model catalogue (pricing, ideal use) for tooltips. Keep it in sync with backend `app/data/data.py` |

Postgres schema (`chats`, `messages` tables) is documented in README.md.

## Conventions

- Import with the `@/*` alias (→ `src/*`).
- `pg`, `ioredis` and secrets stay in server code (`src/app/api/**`, `src/lib/**`). Never import `src/lib/db.ts` from a `"use client"` component.
- Calls to the backend from the server go through `process.env.PY_BACKEND_URL`. Client calls use `NEXT_PUBLIC_PY_BACKEND_URL` (default `http://localhost:8000`).
- UI uses MUI components and `sx` props. Don't add another styling system.
- Backend contract changes: update `types.ts` and the SSE parser in `page.tsx` together with the backend.
- Routing is the Next.js App Router only.

## Environment

Copy `.env-template` to `.env` and fill in every value: `DATABASE_URL`, `REDIS_*`, `PY_BACKEND_URL` (server), `NEXT_PUBLIC_PY_BACKEND_URL` (browser), `NEXT_PUBLIC_USER_ID`. `NEXT_PUBLIC_*` values are shipped to the browser, so never put secrets in them.

## Constraints

- Never commit or print `.env`.
- Postgres SSL is disabled outside `NODE_ENV=production` (`src/lib/db.ts`).
