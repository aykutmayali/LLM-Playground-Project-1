# System Architecture

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [package.json](file://package.json)
- [vite.config.ts](file://vite.config.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document describes the LLM Playground system architecture, a React-based interactive learning platform built with TypeScript and TailwindCSS. The system emphasizes:
- Hierarchical navigation driven by a centralized navigation definition
- Provider pattern for global progress tracking and completion state
- Component composition with reusable UI primitives and standardized page layouts
- Data flow patterns that propagate user interactions from the sidebar to page components
- Design patterns including a factory-like page resolution mechanism and observer-style progress updates

## Project Structure
The project follows a feature-based organization with clear separation between pages, components, libraries, and UI primitives. The entry point initializes the React app and wraps the application with the progress provider. Navigation is defined centrally, and the sidebar consumes this definition to render a hierarchical menu. Pages use a shared layout component that integrates with the progress provider to track completion.

```mermaid
graph TB
subgraph "Entry Point"
MAIN["main.tsx"]
APP["App.tsx"]
end
subgraph "Libraries"
NAV["navigation.ts"]
PROG["progress.tsx"]
UTIL["utils.ts"]
end
subgraph "Components"
SIDEBAR["Sidebar.tsx"]
PAGELAYOUT["PageLayout.tsx"]
BTN["button.tsx"]
CARD["card.tsx"]
end
subgraph "Pages"
OVERVIEW["OverviewPage.tsx"]
ARCH["ArchitecturePage.tsx"]
RLHF["RLHFPage.tsx"]
end
MAIN --> APP
APP --> PROG
APP --> SIDEBAR
APP --> OVERVIEW
APP --> ARCH
APP --> RLHF
SIDEBAR --> NAV
PAGELAYOUT --> PROG
PAGELAYOUT --> BTN
PAGELAYOUT --> CARD
APP --> UTIL
```

**Diagram sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:1-75](file://src/App.tsx#L1-L75)
- [navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)

**Section sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:1-75](file://src/App.tsx#L1-L75)
- [navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)

## Core Components
- App: Orchestrates active page selection, sidebar state, and renders the main layout. It also wraps the entire app with the progress provider.
- Sidebar: Renders a collapsible navigation tree based on the central navigation definition, displays progress, and triggers navigation actions.
- PageLayout: Provides a standardized page shell with hero image support, content area, and a completion toggle bound to the progress provider.
- Progress Provider: Implements a context-based progress tracker with completion toggling and computed progress percentage.
- UI Primitives: Shared button and card components with variant and size controls for consistent styling.

Key implementation patterns:
- Factory pattern for dynamic page resolution via a page map keyed by route identifiers.
- Observer pattern for progress updates: components subscribe to progress context to receive reactive updates when completion state changes.

**Section sources**
- [App.tsx:18-42](file://src/App.tsx#L18-L42)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [button.tsx:34-54](file://src/components/ui/button.tsx#L34-L54)
- [card.tsx:4-79](file://src/components/ui/card.tsx#L4-L79)

## Architecture Overview
The system uses React Router DOM for client-side routing, though routing is implemented via an internal page map and handler in App rather than declarative routes. Navigation is centralized in navigation.ts, consumed by Sidebar to render a hierarchical menu. The ProgressProvider supplies global state to both Sidebar (progress bar and completion badges) and PageLayout (completion toggle).

```mermaid
graph TB
ROUTER["React Router DOM"]
NAVDEF["navigation.ts<br/>NavItem[], getAllPageIds(), getPageLabel()"]
APP["App.tsx<br/>pageMap + navigate handler"]
SIDEBAR["Sidebar.tsx<br/>renders nav tree"]
PAGELAYOUT["PageLayout.tsx<br/>completion toggle"]
PROV["progress.tsx<br/>ProgressProvider + useProgress()"]
ROUTER --> APP
NAVDEF --> SIDEBAR
APP --> SIDEBAR
APP --> PAGELAYOUT
PROV --> SIDEBAR
PROV --> PAGELAYOUT
```

**Diagram sources**
- [package.json:14](file://package.json#L14)
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [App.tsx:18-42](file://src/App.tsx#L18-L42)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)

## Detailed Component Analysis

### App Component and Page Factory
The App component defines a page map that associates route identifiers with page components. It maintains the active page state and a handler to update it. The handler also scrolls to the top smoothly. The active page component is resolved dynamically using the page map and rendered inside the main content area.

```mermaid
sequenceDiagram
participant User as "User"
participant Sidebar as "Sidebar"
participant App as "App"
participant Page as "ActivePage"
User->>Sidebar : Click navigation item
Sidebar->>App : onNavigate(id)
App->>App : setActivePage(id)
App->>App : window.scrollTo(top)
App->>Page : Render ActivePage component
Page-->>User : Display page content
```

**Diagram sources**
- [App.tsx:33-67](file://src/App.tsx#L33-L67)
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)

**Section sources**
- [App.tsx:18-42](file://src/App.tsx#L18-L42)
- [App.tsx:44-72](file://src/App.tsx#L44-L72)

### Sidebar Navigation and Progress Integration
Sidebar consumes the navigation definition to render a hierarchical menu. It tracks expansion state for grouped items, highlights the active page, and displays completion indicators per item. It also renders a progress bar and percentage derived from the progress provider.

```mermaid
flowchart TD
Start(["Sidebar render"]) --> LoadNav["Load navigation tree"]
LoadNav --> IterateItems["Iterate NavItems"]
IterateItems --> HasChildren{"Has children?"}
HasChildren --> |Yes| ExpandState["Compute expanded state"]
ExpandState --> RenderParent["Render parent item"]
RenderParent --> RenderChildren["Render children with completion badges"]
HasChildren --> |No| RenderLeaf["Render leaf item with completion badge"]
RenderLeaf --> End(["Done"])
RenderChildren --> End
```

**Diagram sources**
- [Sidebar.tsx:74-85](file://src/components/Sidebar.tsx#L74-L85)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

**Section sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)

### Progress Provider Pattern
The progress provider manages a set of completed page IDs, exposes a toggle function, a predicate to check completion, and a computed progress percentage. Components consume the provider via a hook to read and update completion state.

```mermaid
classDiagram
class ProgressProvider {
+completedPages : Set<string>
+togglePage(id)
+isCompleted(id) boolean
+progressPercent : number
}
class useProgress {
+returns : ProgressContextValue
}
class Sidebar {
+uses useProgress()
}
class PageLayout {
+uses useProgress()
}
ProgressProvider --> Sidebar : "provides context"
ProgressProvider --> PageLayout : "provides context"
useProgress --> ProgressProvider : "consumes"
```

**Diagram sources**
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)
- [Sidebar.tsx:22](file://src/components/Sidebar.tsx#L22)
- [PageLayout.tsx:16](file://src/components/PageLayout.tsx#L16)

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)

### Page Layout Composition
PageLayout standardizes page presentation with optional hero images, titles, subtitles, and a completion toggle bound to the progress provider. It composes reusable UI primitives for cards and buttons.

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant PL as "PageLayout"
participant UI as "UI Primitives"
participant Prov as "ProgressProvider"
Page->>PL : Pass id, title, subtitle, children
PL->>Prov : useProgress()
Prov-->>PL : isCompleted, togglePage, progressPercent
PL->>UI : Render SectionCard, Button
PL-->>Page : Rendered layout with completion toggle
```

**Diagram sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:34-54](file://src/components/ui/button.tsx#L34-L54)
- [card.tsx:4-79](file://src/components/ui/card.tsx#L4-L79)

**Section sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:34-54](file://src/components/ui/button.tsx#L34-L54)
- [card.tsx:4-79](file://src/components/ui/card.tsx#L4-L79)

### Example Pages: Overview, Architecture, RLHF
- OverviewPage demonstrates the standardized layout with hero image, statistics, pipeline steps, and concept cards.
- ArchitecturePage showcases interactive selection of architectures and a visual attention diagram.
- RLHFPage presents a pipeline visualization, preference comparison demo, and comparative algorithm cards.

These pages illustrate consistent composition patterns and leverage the shared layout and UI primitives.

**Section sources**
- [OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [RLHFPage.tsx:5-88](file://src/pages/RLHFPage.tsx#L5-L88)

## Dependency Analysis
The system relies on React and React Router DOM for rendering and routing. Vite resolves module aliases for clean imports. TailwindCSS provides design tokens and animations. The navigation and progress modules are consumed by components to drive UI behavior.

```mermaid
graph TB
REACT["react@^18.3.1"]
ROUTER["react-router-dom@^7.1.1"]
VITE["vite@^6.0.5"]
TWCSS["tailwindcss@^3.4.17"]
CLSX["clsx@^2.1.1"]
TWMERGE["tailwind-merge@^2.6.0"]
LUCIDE["lucide-react@^0.468.0"]
APP["App.tsx"] --> REACT
APP --> ROUTER
APP --> VITE
SIDEBAR["Sidebar.tsx"] --> LUCIDE
PAGELAYOUT["PageLayout.tsx"] --> CLSX
PAGELAYOUT --> TWMERGE
NAV["navigation.ts"] --> LUCIDE
PROG["progress.tsx"] --> REACT
UTIL["utils.ts"] --> CLSX
UTIL --> TWMERGE
```

**Diagram sources**
- [package.json:11-30](file://package.json#L11-L30)
- [vite.config.ts:7-11](file://vite.config.ts#L7-L11)
- [tailwind.config.ts:18-113](file://tailwind.config.ts#L18-L113)

**Section sources**
- [package.json:11-30](file://package.json#L11-L30)
- [vite.config.ts:1-13](file://vite.config.ts#L1-L13)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)

## Performance Considerations
- Component memoization: Prefer using React.memo for static lists in Sidebar to avoid unnecessary re-renders when navigation items do not change.
- Lazy loading: Consider lazy-loading page components to reduce initial bundle size, especially as the number of pages grows.
- Progress updates: The progress provider uses a Set for O(1) membership checks and recomputes percentage efficiently; keep page counts stable to minimize recalculation overhead.
- Rendering: The page map lookup is O(1); ensure page keys match navigation IDs to avoid fallback rendering.

## Troubleshooting Guide
- Missing ProgressProvider: If a component calls useProgress outside of a ProgressProvider, it throws an error. Ensure the provider wraps the application root.
- Navigation mismatch: If a navigation ID does not correspond to a registered page in the page map, the default page is rendered. Verify IDs in navigation.ts match page map keys.
- Styling issues: Utility class merging uses clsx and tailwind-merge; ensure Tailwind content globs include all component paths.
- Build alias: Vite alias '@' points to src; confirm imports use the alias consistently to avoid path resolution errors.

**Section sources**
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [App.tsx:37](file://src/App.tsx#L37)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [vite.config.ts:7-11](file://vite.config.ts#L7-L11)

## Conclusion
The LLM Playground employs a clean, modular architecture centered on a centralized navigation definition and a provider-based progress system. The factory-like page resolution and composition-driven layout enable scalable development while maintaining consistency. The design patterns—factory for dynamic component loading and observer for progress updates—provide predictable data flow and reactive UI updates across the application.