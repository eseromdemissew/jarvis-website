# J.A.R.V.I.S. Desktop

J.A.R.V.I.S. is a Windows desktop assistant designed to bring voice and chat interaction, computer monitoring, local command execution, workflows, searchable context, and execution history into one workspace. This repository contains the project website and product information for the desktop app.

## Download

Download the Windows desktop installer (**Windows 10 or 11, 64-bit**):

[**Download J.A.R.V.I.S. for Windows**](https://github.com/eseromdemissew/jarvis-website/releases/download/v0.1.0-beta.1/J.A.R.V.I.S_Setup.exe)

The installer is a beta release. Other desktop platforms are not currently offered from this download link.

## About the project

The website introduces the J.A.R.V.I.S. desktop experience and its key areas, including:

- **Voice and chat** for interacting with the assistant.
- **Control Center** for viewing computer telemetry and AI routing.
- **Mission Control** for running and reviewing local PowerShell or Python commands.
- **Workflow Builder** for creating repeatable trigger-and-action routines.
- **Universal Recall** for searching saved context.
- **Execution history and risk controls** for reviewing assistant actions.

J.A.R.V.I.S. is an independent project by [Eserom Demissew](https://eserom.vercel.app). Product capabilities may evolve as the desktop app develops.

## Website development

The website is built with React, TypeScript, Vite, and TanStack Start.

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

### Build and lint

```sh
npm run build
npm run lint
```

## Project structure

- `src/routes/` — website pages and routes
- `src/components/` — shared UI and site components
- `src/content/` — product and website content
- `public/` — static assets, branding, and screenshots

## License

No license is currently specified in this repository. Contact the project owner before redistributing or reusing the code.
