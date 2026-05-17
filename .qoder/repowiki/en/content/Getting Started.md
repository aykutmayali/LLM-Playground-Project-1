# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [vite.config.ts](file://vite.config.ts)
- [tsconfig.json](file://tsconfig.json)
- [tsconfig.app.json](file://tsconfig.app.json)
- [postcss.config.js](file://postcss.config.js)
- [tailwind.config.ts](file://tailwind.config.ts)
- [index.html](file://index.html)
- [src/main.tsx](file://src/main.tsx)
- [src/App.tsx](file://src/App.tsx)
- [src/index.css](file://src/index.css)
- [.gitignore](file://.gitignore)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Development Workflow](#development-workflow)
5. [Build and Deployment](#build-and-deployment)
6. [Project Structure](#project-structure)
7. [Verification Steps](#verification-steps)
8. [Troubleshooting](#troubleshooting)
9. [Conclusion](#conclusion)

## Introduction
This guide helps you quickly set up and run the LLM Playground project locally. It covers prerequisites, installation, development workflow, building for production, project structure, verification, and troubleshooting.

## Prerequisites
- Operating system: macOS, Linux, or Windows
- Node.js: Version matching the project’s TypeScript and Vite configuration (see below)
- Package manager: npm or yarn
- Git (optional, for cloning the repository)

Notes:
- The project uses TypeScript ~5.6.x and Vite ^6.0.5. Ensure your Node.js version is compatible with these tools.
- The project uses ES2020 target and bundler module resolution, so a modern Node.js LTS release is recommended.

**Section sources**
- [package.json:1-32](file://package.json#L1-L32)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)

## Installation
Follow these steps to install the project locally:

1. Install dependencies
   - Run the package manager command to install all dependencies defined in the project configuration.
   - Example command: npm install

2. Verify installation
   - After installation completes, confirm that node_modules is present and the lock file exists.

What this installs:
- Runtime dependencies include React, React Router, Tailwind utilities, and UI icons.
- Dev dependencies include Vite, TypeScript, PostCSS, Tailwind CSS, and related plugins.

**Section sources**
- [package.json:11-30](file://package.json#L11-L30)
- [.gitignore:1-6](file://.gitignore#L1-L6)

## Development Workflow
Start the local development server and begin editing:

1. Start the development server
   - Command: npm run dev
   - This launches the Vite dev server with React Fast Refresh enabled.

2. Open the application
   - Visit the URL shown by the dev server in your browser (typically http://localhost:5173).

3. Edit files
   - The app auto-reloads when you modify source files under src/.
   - The HTML entry point mounts the React root element and loads the main script.

Local development highlights:
- Vite handles hot module replacement and TypeScript transpilation.
- Tailwind CSS is configured with PostCSS and supports dark mode and custom animations.
- Path aliases resolve @/* to ./src for clean imports.

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [index.html:10-14](file://index.html#L10-L14)
- [src/main.tsx:1-11](file://src/main.tsx#L1-L11)

## Build and Deployment
Prepare the project for production deployment:

1. Build the project
   - Command: npm run build
   - This runs TypeScript checks and builds optimized static assets using Vite.

2. Preview the build locally
   - Command: npm run preview
   - This serves the built assets locally to validate the production build.

What the build does:
- Compiles TypeScript to JavaScript.
- Bundles the app with Vite for production.
- Emits static assets to the default dist directory.

**Section sources**
- [package.json:7-9](file://package.json#L7-L9)
- [.gitignore:2-2](file://.gitignore#L2)

## Project Structure
Key directories and files you should know:

- src/: Application source code
  - components/: Reusable UI components and layouts
  - lib/: Utilities, navigation helpers, and progress provider
  - pages/: Feature pages organized by topic
  - main.tsx: React root entry point
  - App.tsx: Root component orchestrating layout and routing
  - index.css: Global styles and Tailwind layers
- public/: Static assets referenced by index.html
- Configuration files:
  - vite.config.ts: Vite configuration with React plugin and path alias
  - tsconfig.json and tsconfig.app.json: TypeScript project references and compiler options
  - tailwind.config.ts: Tailwind CSS configuration with dark mode and custom animations
  - postcss.config.js: PostCSS pipeline enabling Tailwind and Autoprefixer
  - index.html: HTML shell with root div and module script entry

```mermaid
graph TB
A["index.html<br/>HTML entry"] --> B["src/main.tsx<br/>React root"]
B --> C["src/App.tsx<br/>App shell and routing"]
C --> D["src/components/*<br/>UI components"]
C --> E["src/pages/*<br/>Feature pages"]
F["vite.config.ts<br/>Vite config"] --> B
G["tsconfig.app.json<br/>TS compiler options"] --> B
H["tailwind.config.ts<br/>Tailwind config"] --> I["src/index.css<br/>Global styles"]
J["postcss.config.js<br/>PostCSS pipeline"] --> I
```

**Diagram sources**
- [index.html:10-14](file://index.html#L10-L14)
- [src/main.tsx:1-11](file://src/main.tsx#L1-L11)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [src/index.css:1-163](file://src/index.css#L1-L163)

**Section sources**
- [index.html:1-15](file://index.html#L1-L15)
- [src/main.tsx:1-11](file://src/main.tsx#L1-L11)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tsconfig.json:1-7](file://tsconfig.json#L1-L7)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [src/index.css:1-163](file://src/index.css#L1-L163)

## Verification Steps
Confirm the installation and runtime:

1. Local server
   - npm run dev starts the dev server and opens the browser automatically.
   - If the browser does not open, navigate to the URL printed by the terminal.

2. Build artifacts
   - npm run build creates production assets.
   - npm run preview serves the built assets locally to verify correctness.

3. CSS and themes
   - Tailwind utilities and custom gradients should render correctly in the browser.
   - Dark mode and custom animations should be visible.

4. Aliases and imports
   - Path alias @/* resolves to src/, ensuring clean imports across the app.

5. TypeScript configuration
   - The TypeScript project references tsconfig.app.json and uses strict compiler options.

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [src/index.css:1-163](file://src/index.css#L1-L163)
- [tsconfig.json:1-7](file://tsconfig.json#L1-L7)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [vite.config.ts:7-11](file://vite.config.ts#L7-L11)

## Troubleshooting
Common setup and runtime issues:

- Node.js version mismatch
  - Symptom: Build errors or unexpected behavior.
  - Action: Use a Node.js version compatible with TypeScript ~5.6.x and Vite ^6.0.5.

- Missing dependencies
  - Symptom: Errors during dev or build.
  - Action: Run npm install to install all dependencies defined in package.json.

- Port already in use
  - Symptom: Dev server fails to start or shows a port conflict.
  - Action: Stop the conflicting process or configure Vite to use another port via vite.config.ts.

- Tailwind classes not applying
  - Symptom: Styles missing or animations not working.
  - Action: Ensure Tailwind content paths include src/** and that postcss.config.js enables Tailwind and Autoprefixer.

- Path alias not resolving
  - Symptom: Import errors for @/*
  - Action: Confirm vite.config.ts defines the @ alias to src and tsconfig.app.json mirrors the path mapping.

- Preview server not serving assets
  - Symptom: npm run preview fails or shows blank page.
  - Action: Ensure the dist directory exists after build and that preview targets the correct output directory.

**Section sources**
- [package.json:11-30](file://package.json#L11-L30)
- [vite.config.ts:7-11](file://vite.config.ts#L7-L11)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [tailwind.config.ts:5-8](file://tailwind.config.ts#L5-L8)
- [tsconfig.app.json:20-22](file://tsconfig.app.json#L20-L22)

## Conclusion
You now have the essentials to install, develop, build, and troubleshoot the LLM Playground project. Use npm run dev for local development, npm run build for production, and verify your setup using the steps above. For deeper customization, explore the Vite, TypeScript, Tailwind, and PostCSS configurations.