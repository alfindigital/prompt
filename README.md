# Promptly — AI Prompt Library

A fast, **local-first** library for your AI prompts. Save, tag, categorize, search,
and reuse your best prompts right in the browser. No sign-up, no servers: your data
lives in `localStorage` and stays on your device, unless you share a link or press
**Open in ChatGPT / Claude**.

**Live demo:** https://promptkit.web.id (data stays in your own browser; mirror `https://promptly-alfindigital.pages.dev` stays online).

Or run it on your own computer:

```bash
git clone https://github.com/alfindigital/prompt
cd prompt
npm install
npm run dev       # then open the address it prints
```

## Features

- **Save & organize** prompts with tags and **nested categories**
- **Fill-in `{{variables}}`** — placeholders are detected and you fill them in before copying
- **Command palette** (`Ctrl`/`Cmd` + `K`) for search and quick actions
- **Full-text search**, tag filters, and sort by name / newest / recently used / most used
- **Version history** with a comparison of the current and earlier versions before restore, plus automatic local snapshots
- **Markdown** editing + preview, with code-block copy buttons
- **Open in ChatGPT / Claude**, copy as formatted text, or share via link
- **Bulk actions**: favorite, move to category, add tags, delete (with undo)
- **Import / export** JSON backups, or import loose prompts from Markdown/text
- **Installable, offline-ready PWA** with light/dark themes

## Tech

Astro (static output) + React + TypeScript + Tailwind + shadcn/ui. The first-visit screen is
prerendered into the HTML, then the React app takes over. State persists to `localStorage`;
a service worker caches the app shell for offline use.

## Develop

Needs Node.js and npm (a `package-lock.json` is included).

```bash
npm install
npm run dev       # start dev server
npm run test      # unit tests (vitest)
npm run lint      # eslint
npm run build     # production build into dist/, then scripts/check-build.mjs checks the HTML
```

## Data & privacy

Everything is stored locally in your browser. Use **Export backup** regularly (and the
automatic local snapshots) to avoid losing data when clearing browser storage or
switching devices.

**Share links are not private.** A share link carries the whole prompt (title, text,
tags, category) inside the URL itself, encoded but not encrypted. Anyone who has the
link can read the prompt, and nothing is uploaded to a server. Do not share prompts
that contain secrets. The same goes for **Open in ChatGPT / Claude**: it puts the
prompt text in the address of chatgpt.com or claude.ai.

### Peringatan (Bahasa Indonesia)

**Tautan bagikan (share link) tidak privat.** Seluruh isi prompt (judul, teks, tag, kategori)
ikut tertanam di dalam URL, hanya di-encode, tidak dienkripsi. Siapa pun yang memegang
tautannya bisa membaca isi prompt Anda. Jangan bagikan prompt yang berisi kata sandi,
kunci API, atau data pribadi. Hal yang sama berlaku untuk **Open in ChatGPT / Claude**:
teks prompt dikirim lewat alamat chatgpt.com atau claude.ai.

## License

MIT. See [LICENSE](LICENSE).
