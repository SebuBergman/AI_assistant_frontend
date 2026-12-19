# Roadmap — frontend

Possible improvements to the AI Assistant web app. Nothing here is committed to a date. Backend items live in `AI_assistant_backend/ROADMAP.md`; items that span both repos are marked **↔ backend**.

Order: **Now** fixes real problems or risk, **Next** is the most useful new capability, **Later** is nice to have.

## Now: quality and maintainability

- **Split `src/app/page.tsx`.** ~940 lines with 26 `useState` calls: SSE parsing, chat loading, RAG and UI state in one component. Move streaming into a `useChatStream` hook, documents into `useDocuments`, and keep the page as layout only. Makes bugs easier to find and enables tests.
- **Fix lint.** ESLint reports 12 errors and 10 warnings (`no-explicit-any`, `prefer-const`, unused vars, hook deps). Fix them and fail CI on new ones. Update the count in `AGENTS.md`.
- **CI.** There is no `.github/workflows`. Add a GitHub Action that runs `npm ci`, `npm run lint`, `npx tsc --noEmit` and `npm run build` on every PR.
- **Tests.** There are none. Start with Vitest + React Testing Library for the SSE parser and `lib/modelPricing.ts`, then one Playwright smoke test (load page, switch feature, send a message against a mocked backend).
- **Remove dead code.** `components/chat/StreamingMarkdown.tsx` is not imported anywhere; the DeepSeek models are commented out in `page.tsx` and `ModelSelector.tsx`.
- **Mobile layout.** The sidebar is a fixed 300px persistent drawer. Use a temporary (overlay) drawer below the `md` breakpoint and check the top bar and composer at 390px.

## Next: features users notice

- **"Auto" model** **↔ backend.** A first entry in the model picker that lets the backend route each message by complexity. Show the chosen model on each answer (e.g. a small chip "Auto → Claude Haiku 4.5") with a one-click "Retry with a stronger model". See *Model routing* in the backend roadmap.
- **Model list from the backend** **↔ backend.** Read models, descriptions, prices and capabilities from `GET /api/chats/models` instead of `components/data.ts` + `lib/modelPricing.ts`, so the lists can't drift.
- **Stop and regenerate.** A Stop button while streaming (abort the fetch) and Regenerate / Edit on the last message.
- **Copy buttons.** Copy for whole answers and for code blocks.
- **Search chat history** in the sidebar, and group chats by Today / Last 7 days / Older.
- **Usage view.** Tokens and cost per chat and per month, built on the per-message usage chips that already exist.
- **Keyboard shortcuts.** New chat, focus input, switch model, toggle sidebar.

## Later

- **Authentication** **↔ backend.** `lib/auth.ts` reads the user id from `NEXT_PUBLIC_USER_ID`, which is shipped to the browser. Fine for local single-user use; replace with real sign-in (e.g. Supabase Auth) before deploying for others.
- **Route RAG calls through Next.js.** `api/ragAPI.ts` calls the backend directly from the browser. Proxying through route handlers (like chat already does) hides the backend URL and makes auth and CORS simpler.
- **Drag-and-drop PDF upload** into the composer, with upload progress.
- **Conversation sharing and export** (Markdown/PDF).
- **Accessibility pass.** Screen-reader announcements for streamed answers (`aria-live`), focus management in dialogs, contrast check of every state.
- **Theme follow-ups.** Respect the system theme on first visit, and apply the brand to the Document and Delete dialogs in more detail.
