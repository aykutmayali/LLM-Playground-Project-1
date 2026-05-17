# Development Guide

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
- [src/lib/navigation.ts](file://src/lib/navigation.ts)
- [src/lib/progress.tsx](file://src/lib/progress.tsx)
- [src/lib/utils.ts](file://src/lib/utils.ts)
- [src/components/Sidebar.tsx](file://src/components/Sidebar.tsx)
- [src/components/PageLayout.tsx](file://src/components/PageLayout.tsx)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx)
- [src/components/ui/card.tsx](file://src/components/ui/card.tsx)
- [src/pages/OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [src/index.css](file://src/index.css)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Testing and Quality Assurance](#testing-and-quality-assurance)
9. [Code Style and Naming Conventions](#code-style-and-naming-conventions)
10. [Build System and Development Workflow](#build-system-and-development-workflow)
11. [Contribution Process and Code Review Standards](#contribution-process-and-code-review-standards)
12. [Debugging and Development Tools](#debugging-and-development-tools)
13. [Deployment and Production Optimization](#deployment-and-production-optimization)
14. [Troubleshooting Guide](#troubleshooting-guide)
15. [Conclusion](#conclusion)

## Introduction
This guide provides comprehensive development instructions for contributing to the LLM Playground project. It covers code organization, component development patterns, TypeScript usage best practices, the Vite build system, testing and quality assurance, style and naming conventions, contribution workflows, debugging techniques, performance optimization, and deployment considerations. The goal is to help contributors build, iterate, and ship improvements efficiently while maintaining consistency and quality.

## Project Structure
The project follows a feature-based and layer-based organization:
- src/components: Reusable UI components and layout helpers
- src/lib: Shared utilities, navigation, and state management
- src/pages: Feature-specific pages routed by the app shell
- src/index.css and Tailwind config: Global styles and design tokens
- Root configs: Vite, TypeScript, PostCSS, and Tailwind configurations

```mermaid
graph TB
A["index.html"] --> B["src/main.tsx"]
B --> C["src/App.tsx"]
C --> D["src/components/Sidebar.tsx"]
C --> E["src/pages/OverviewPage.tsx"]
C --> F["src/lib/progress.tsx"]
C --> G["src/lib/navigation.ts"]
C --> H["src/lib/utils.ts"]
H --> I["src/components/ui/button.tsx"]
H --> J["src/components/ui/card.tsx"]
K["src/index.css"] --> L["tailwind.config.ts"]
M["vite.config.ts"] --> N["package.json scripts"]
O["tsconfig.app.json"] --> P["tsconfig.json"]
Q["postcss.config.js"] --> L
```

**Diagram sources**
- [index.html:1-15](file://index.html#L1-L15)
- [src/main.tsx:1-11](file://src/main.tsx#L1-L11)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [src/components/Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [src/pages/OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [src/lib/navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [src/lib/utils.ts:1-7](file://src/lib/utils.ts#L1-L7)
- [src/components/ui/button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [src/components/ui/card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [src/index.css:1-163](file://src/index.css#L1-L163)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [package.json:1-32](file://package.json#L1-L32)
- [tsconfig.json:1-7](file://tsconfig.json#L1-L7)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)

**Section sources**
- [index.html:1-15](file://index.html#L1-L15)
- [src/main.tsx:1-11](file://src/main.tsx#L1-L11)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tsconfig.json:1-7](file://tsconfig.json#L1-L7)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [src/index.css:1-163](file://src/index.css#L1-L163)

## Core Components
- App shell orchestrates routing via a page map and renders the active page inside a layout with a sidebar and progress provider.
- Sidebar displays navigation items, nested children, completion indicators, and a progress bar.
- PageLayout provides reusable page scaffolding, completion toggling, hero images, cards, info grids, and code blocks.
- UI primitives (Button, Card) use variant systems and shared utility classes.
- Progress provider manages completion state and computes progress percentage across all pages.
- Navigation defines the hierarchical menu structure and helper functions to enumerate and label pages.
- Utilities consolidate Tailwind class merging and shared helpers.

Key patterns:
- Centralized navigation and page mapping enable easy addition of new pages.
- Provider pattern encapsulates progress state and exposes it via hooks.
- Utility functions reduce duplication and keep class composition predictable.

**Section sources**
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [src/components/Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [src/components/PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [src/components/ui/button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [src/components/ui/card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [src/lib/navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [src/lib/utils.ts:1-7](file://src/lib/utils.ts#L1-L7)

## Architecture Overview
The app is a single-page React application bootstrapped with Vite. It uses:
- React for UI composition
- React Router DOM for routing (configured via navigation and page map)
- Tailwind CSS for styling with a custom design system
- PostCSS and Autoprefixer for CSS processing
- TypeScript for type safety and module resolution

```mermaid
graph TB
subgraph "Runtime"
R["React Runtime"]
RR["React Router DOM"]
end
subgraph "UI Layer"
A["App Shell"]
S["Sidebar"]
PL["PageLayout"]
U1["Button"]
U2["Card"]
end
subgraph "State"
P["Progress Provider"]
end
subgraph "Routing"
N["Navigation Map"]
end
subgraph "Styling"
T["Tailwind CSS"]
TW["tailwind.config.ts"]
PC["postcss.config.js"]
end
subgraph "Build"
V["Vite"]
TS["TypeScript"]
end
A --> S
A --> PL
PL --> U1
PL --> U2
A --> P
A --> N
T --> TW
PC --> T
V --> TS
V --> R
R --> RR
```

**Diagram sources**
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [src/components/Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [src/components/PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [src/components/ui/button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [src/components/ui/card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [src/lib/navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)

## Detailed Component Analysis

### App Shell and Routing
The App component maintains the active page state and maps page IDs to page components. It also controls sidebar collapse state and smooth scrolling to top on navigation.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Sidebar"
participant A as "App"
participant PM as "Page Map"
participant P as "Page Component"
U->>S : Click navigation item
S->>A : onNavigate(id)
A->>A : setActivePage(id)
A->>PM : Resolve component by id
PM-->>A : Page component
A->>A : Scroll to top
A->>P : Render ActivePage
```

**Diagram sources**
- [src/App.tsx:18-42](file://src/App.tsx#L18-L42)
- [src/components/Sidebar.tsx:110-125](file://src/components/Sidebar.tsx#L110-L125)

**Section sources**
- [src/App.tsx:18-42](file://src/App.tsx#L18-L42)

### Sidebar Navigation and Progress
The Sidebar renders a collapsible navigation tree, shows completion icons, and displays a progress bar derived from the ProgressProvider.

```mermaid
flowchart TD
Start(["Render Sidebar"]) --> CheckCollapsed{"Collapsed?"}
CheckCollapsed --> |Yes| RenderIcons["Render top-level icons with tooltips"]
CheckCollapsed --> |No| RenderHeader["Render header and toggle"]
RenderHeader --> RenderProgress["Render progress bar"]
RenderProgress --> RenderNav["Render navigation items"]
RenderNav --> HasChildren{"Has children?"}
HasChildren --> |Yes| ToggleExpand["Toggle expanded state"]
HasChildren --> |No| Navigate["Call onNavigate(id)"]
ToggleExpand --> RenderChildren["Render child items with completion badges"]
RenderChildren --> End(["Done"])
Navigate --> End
RenderIcons --> End
```

**Diagram sources**
- [src/components/Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [src/lib/progress.tsx:34-36](file://src/lib/progress.tsx#L34-L36)

**Section sources**
- [src/components/Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [src/lib/progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

### Progress Provider and State
The ProgressProvider manages a Set of completed page IDs, exposes toggle and query functions, and calculates progress percentage.

```mermaid
classDiagram
class ProgressProvider {
+completedPages : Set<string>
+togglePage(id : string) void
+isCompleted(id : string) boolean
+progressPercent : number
}
class useProgress {
+returns : ProgressContextValue
}
ProgressProvider --> useProgress : "exposes via context"
```

**Diagram sources**
- [src/lib/progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)

### UI Primitives: Button and Card
Button uses a variant system with class-variance-authority and integrates with Tailwind utilities. Card composes header, title, description, content, and footer slots.

```mermaid
classDiagram
class Button {
+variant : "default|destructive|outline|secondary|ghost|link"
+size : "default|sm|lg|icon"
+props : ButtonHTMLAttributes
+displayName : "Button"
}
class Card {
+props : HTMLAttributes
+displayName : "Card"
}
class CardHeader
class CardTitle
class CardDescription
class CardContent
class CardFooter
Card --> CardHeader
Card --> CardTitle
Card --> CardDescription
Card --> CardContent
Card --> CardFooter
```

**Diagram sources**
- [src/components/ui/button.tsx:5-32](file://src/components/ui/button.tsx#L5-L32)
- [src/components/ui/card.tsx:4-77](file://src/components/ui/card.tsx#L4-L77)

**Section sources**
- [src/components/ui/button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [src/components/ui/card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)

### Page Layout and Content Patterns
PageLayout standardizes page scaffolding, hero imagery, completion toggling, and content containers. It leverages the progress hook and shared utility classes.

```mermaid
flowchart TD
Enter(["PageLayout(props)"]) --> HeroCheck{"Has heroImage?"}
HeroCheck --> |Yes| RenderHero["Render hero image with overlay and title"]
HeroCheck --> |No| RenderTitle["Render title and optional subtitle"]
RenderHero --> Content["Render children"]
RenderTitle --> Content
Content --> Completion["Show completion toggle with Button"]
Completion --> Exit(["Return"])
```

**Diagram sources**
- [src/components/PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [src/components/PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)

### Example Page: OverviewPage
OverviewPage demonstrates PageLayout usage, SectionCard composition, and reusable stat/pipeline/concept cards.

```mermaid
graph TB
OP["OverviewPage"] --> PL["PageLayout(id='overview')"]
PL --> SC1["SectionCard('What is an LLM')"]
PL --> SC2["SectionCard('The LLM Pipeline')"]
PL --> SC3["SectionCard('Key Concepts')"]
SC2 --> PS["PipelineStep components"]
SC3 --> CC["ConceptCard components"]
```

**Diagram sources**
- [src/pages/OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)

**Section sources**
- [src/pages/OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)

## Dependency Analysis
External dependencies include React, React DOM, React Router DOM, UI libraries (class-variance-authority, lucide-react), and Tailwind ecosystem. Build-time dependencies include Vite, TypeScript, Tailwind CSS, PostCSS, and Autoprefixer.

```mermaid
graph TB
subgraph "Runtime"
R["react"]
RD["react-dom"]
RRD["react-router-dom"]
end
subgraph "UI"
CVA["class-variance-authority"]
CLSX["clsx"]
LR["lucide-react"]
TM["tailwind-merge"]
TCA["tailwindcss-animate"]
end
subgraph "Build"
V["vite"]
TS["typescript"]
TW["tailwindcss"]
PC["postcss"]
AP["autoprefixer"]
VR["@vitejs/plugin-react"]
end
R --> RD
R --> RRD
R --> CVA
R --> LR
R --> TM
TW --> TCA
V --> VR
V --> TS
TW --> PC
PC --> AP
```

**Diagram sources**
- [package.json:11-30](file://package.json#L11-L30)

**Section sources**
- [package.json:1-32](file://package.json#L1-32)

## Performance Considerations
- Bundle size and chunking: Vite’s native ES module bundling and React plugin minimize overhead. Keep component lazy-loading in mind for future scaling.
- CSS extraction and purging: Tailwind scans configured paths; ensure content globs remain accurate to avoid unused CSS in production builds.
- Rendering: Prefer memoization for expensive computations and avoid unnecessary re-renders by passing stable callbacks and objects.
- Images: Lazy-load hero images and optimize assets to reduce initial payload.
- Animations: CSS animations are efficient; avoid heavy JavaScript-driven animations in large lists.
- Dev vs prod: Use Vite’s dev server for fast HMR; rely on production builds for bundle analysis and minification.

[No sources needed since this section provides general guidance]

## Testing and Quality Assurance
Recommended practices:
- Unit tests: Use a testing framework compatible with Vite and React (e.g., Vitest). Test pure functions in lib/utils and isolated UI components.
- Integration tests: Validate navigation flows and state transitions using React Testing Library.
- Accessibility: Ensure components meet accessibility guidelines (ARIA roles, keyboard navigation).
- Visual regression: Consider screenshot testing for UI stability across themes and screen sizes.
- Linting and formatting: Configure ESLint and Prettier to enforce style consistency.

[No sources needed since this section provides general guidance]

## Code Style and Naming Conventions
- File naming: PascalCase for components (e.g., Sidebar.tsx), kebab-case for pages (e.g., overview-page.tsx).
- Modules: Place shared logic under src/lib; UI primitives under src/components/ui; pages under src/pages.
- Props: Use descriptive prop names; prefer enums or union types for variants.
- Hooks: Prefix custom hooks with use (e.g., useProgress).
- Styling: Use Tailwind utilities; define variants via class-variance-authority; centralize design tokens in CSS variables.
- Imports: Use path aliases (e.g., @/) consistently for cleaner imports.

[No sources needed since this section provides general guidance]

## Build System and Development Workflow
- Scripts:
  - dev: Starts Vite dev server
  - build: Runs TypeScript project references then Vite build
  - preview: Serves built assets locally
- Vite configuration:
  - React plugin enabled
  - Path alias @ -> src
- TypeScript:
  - Project references isolate app configuration
  - Strict mode enabled with unused checks
- PostCSS and Tailwind:
  - Tailwind processes CSS with autoprefixer
  - Design tokens centralized in CSS variables

```mermaid
flowchart TD
DevStart["npm run dev"] --> ViteDev["Vite Dev Server"]
ViteDev --> HMR["Hot Module Replacement"]
Build["npm run build"] --> TSC["tsc -b"]
TSC --> ViteBuild["vite build"]
ViteBuild --> Dist["dist/"]
Preview["npm run preview"] --> ServeDist["Serve dist/"]
```

**Diagram sources**
- [package.json:6-10](file://package.json#L6-L10)
- [vite.config.ts:5-12](file://vite.config.ts#L5-L12)
- [tsconfig.json:3-4](file://tsconfig.json#L3-L4)
- [tsconfig.app.json:14-22](file://tsconfig.app.json#L14-L22)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [tailwind.config.ts:5-8](file://tailwind.config.ts#L5-L8)

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tsconfig.json:1-7](file://tsconfig.json#L1-L7)
- [tsconfig.app.json:1-26](file://tsconfig.app.json#L1-L26)
- [postcss.config.js:1-7](file://postcss.config.js#L1-L7)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)

## Contribution Process and Code Review Standards
- Branching: Use feature branches prefixed with feature/, fix/, chore/.
- Commits: Write clear, imperative commit messages; reference related issues.
- Pull requests: Open PRs early for visibility; include screenshots for UI changes; update docs and tests.
- Reviews: Require at least one approval; address comments promptly; ensure CI passes.
- Code quality: Enforce lint rules, type safety, and component reuse.

[No sources needed since this section provides general guidance]

## Debugging and Development Tools
- Browser DevTools: Inspect Tailwind-generated classes and CSS variables.
- React DevTools: Verify component props, state, and rendering order.
- Vite HMR: Leverage fast reload during development.
- Console logging: Add targeted logs for navigation and state changes.
- Network tab: Monitor asset loading and potential 404s for images.

[No sources needed since this section provides general guidance]

## Deployment and Production Optimization
- Build artifacts: Vite produces optimized static assets in dist/.
- Asset serving: Host dist/ behind a web server or CDN.
- Environment variables: Use Vite’s env prefix for runtime configuration.
- Performance: Enable gzip/brotli compression; preload critical fonts and images.
- Analytics: Integrate lightweight analytics for usage insights.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Alias not resolving: Ensure path alias @ is defined in Vite config and TypeScript path mapping matches.
- Tailwind classes not applied: Confirm Tailwind content globs include src/**/*.{ts,tsx}; rebuild after changes.
- Missing icons: Verify Lucide React icons are imported and used via NavItem.icon references.
- Navigation not working: Check page IDs match between navigation entries and page map keys.
- Build errors: Run tsc -b to check TypeScript diagnostics; fix strict-mode violations.
- Dev server port conflicts: Change port in Vite config or kill conflicting processes.

**Section sources**
- [vite.config.ts:7-11](file://vite.config.ts#L7-L11)
- [tsconfig.app.json:20-22](file://tsconfig.app.json#L20-L22)
- [tailwind.config.ts:5-8](file://tailwind.config.ts#L5-L8)
- [src/lib/navigation.ts:18-23](file://src/lib/navigation.ts#L18-L23)
- [src/App.tsx:18-31](file://src/App.tsx#L18-L31)

## Conclusion
By following this guide, contributors can confidently navigate the codebase, implement new features, maintain code quality, and deliver robust updates. Adhering to the established patterns ensures consistency across components, predictable styling, and a smooth developer experience.