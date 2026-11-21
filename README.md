# J.A.R.V.I.S. Desktop

J.A.R.V.I.S. is a Windows desktop assistant project exploring a more natural way to interact with a computer. The website presents the product and includes a browser-based AI chat preview; the preview cannot access or control your computer.

## Download for Windows

Download the beta installer for 64-bit Windows 10 or 11:

[Download J.A.R.V.I.S. for Windows](https://github.com/eseromdemissew/jarvis-website/releases/download/v0.1.0-beta.1/J.A.R.V.I.S_Setup.exe)

This is a beta release. The installer is for Windows desktop only; other platform downloads are not provided by this link.

## Project overview

The J.A.R.V.I.S. desktop project brings assistant interaction and computer workflows together. The website describes areas such as:

- Voice and chat interaction
- A Control Center for computer telemetry and AI routing
- Mission Control for local command workflows
- A Workflow Builder for repeatable routines
- Universal Recall for searching saved context
- Execution history and risk controls

Features may change as the desktop app develops. The browser demo is a text-only preview and does not execute commands or take actions on a visitor's device.

J.A.R.V.I.S. is an independent project by [Eserom Demissew](https://eserom.vercel.app).

## Website development

The marketing website is built with React, TypeScript, Vite, and TanStack Start.

### Requirements

- Node.js
- npm

### Run locally

```sh
git clone https://github.com/eseromdemissew/jarvis-website.git
cd jarvis-website
npm install
npm run dev
```

### Configure the AI demo

The browser demo sends requests through a server function to the Gemini API. Set `GEMINI_API_KEY` in the server environment before starting the website. Do not put the key in client-side code or commit it to the repository. If a key has been shared publicly, revoke it and create a replacement in Google AI Studio.

### Build and lint

```sh
npm run build
npm run lint
```

## Project structure

- `src/routes/` — website pages and routes
- `src/components/` — shared UI and site components
- `src/content/` — product and website content
- `src/lib/` — server functions and shared utilities
- `public/` — static assets, branding, and screenshots

## License

No license is currently specified in this repository. Contact the project owner before redistributing or reusing the code.
