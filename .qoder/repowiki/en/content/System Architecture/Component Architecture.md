# Component Architecture

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
- [index.css](file://src/index.css)
- [main.tsx](file://src/main.tsx)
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
This document describes the component architecture of the LLM Playground system. It focuses on how the main orchestrator App composes reusable UI components, how the PageLayout standardizes content structure, and how the Sidebar provides navigation and progress tracking. It also explains utility components like Button and Card, their props and styling patterns, and how component communication avoids prop drilling through a shared ProgressProvider. Finally, it demonstrates composition patterns used across educational content pages.

## Project Structure
The application follows a feature-based layout with clear separation between:
- Application shell and routing orchestration
- Reusable UI primitives and layout helpers
- Educational content pages
- Shared utilities for navigation, progress tracking, and styling

```mermaid
graph TB
subgraph "Entry Point"
M["main.tsx"]
end
subgraph "Application Shell"
A["App.tsx"]
S["Sidebar.tsx"]
PL["PageLayout.tsx"]
end
subgraph "UI Primitives"
BTN["ui/button.tsx"]
CRD["ui/card.tsx"]
end
subgraph "Pages"
O["OverviewPage.tsx"]
AR["ArchitecturePage.tsx"]
DC["DataCollectionPage.tsx"]
TG["TextGenerationPage.tsx"]
end
subgraph "Utilities"
NAV["lib/navigation.ts"]
PROG["lib/progress.tsx"]
U["lib/utils.ts"]
end
subgraph "Styling"
CSS["index.css"]
end
M --> A
A --> S
A --> O
A --> AR
A --> DC
A --> TG
O --> PL
AR --> PL
DC --> PL
TG --> PL
PL --> BTN
PL --> CRD
S --> NAV
A --> PROG
PL --> PROG
S --> PROG
A --> U
PL --> U
BTN --> U
CRD --> U
CSS --> BTN
CSS --> CRD
CSS --> S
CSS --> A
```

**Diagram sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:1-75](file://src/App.tsx#L1-L75)
- [Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)
- [index.css:1-163](file://src/index.css#L1-L163)

**Section sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:1-75](file://src/App.tsx#L1-L75)

## Core Components
This section documents the primary building blocks and their roles.

- App: Orchestrates navigation state, sidebar collapse state, and renders the active page component. It wraps the app with a ProgressProvider to enable progress tracking across pages.
- Sidebar: Renders the navigation tree, handles collapse/expand, and displays progress. It receives navigation callbacks from App and updates the active page.
- PageLayout: Provides a standardized page wrapper with hero image support, title/subtitle, content area, and a completion toggle using Button and progress hooks.
- Button: A configurable primitive with variants and sizes, forwarding refs and attributes to the underlying button element.
- Card: A composite component exposing Card, CardHeader, CardTitle, CardDescription, CardContent, and CardFooter for structured content blocks.

Key props and behaviors:
- App
  - activePage: string
  - sidebarCollapsed: boolean
  - onNavigate: (id: string) => void
  - onToggleCollapse: () => void
- Sidebar
  - activePage: string
  - onNavigate: (id: string) => void
  - collapsed: boolean
  - onToggleCollapse: () => void
- PageLayout
  - id: string
  - title: string
  - subtitle?: string
  - heroImage?: string
  - children: ReactNode
- Button
  - variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  - size: "default" | "sm" | "lg" | "icon"
  - className?: string
  - asChild?: boolean
- Card
  - Card: div with border, background, and shadow
  - CardHeader: stacked header area
  - CardTitle: large title
  - CardDescription: muted description
  - CardContent: padded content area
  - CardFooter: footer area

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:14-88](file://src/components/Sidebar.tsx#L14-L88)
- [PageLayout.tsx:7-77](file://src/components/PageLayout.tsx#L7-L77)
- [button.tsx:34-50](file://src/components/ui/button.tsx#L34-L50)
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)

## Architecture Overview
The system uses a clear separation of concerns:
- App manages global state (active page, sidebar collapse) and renders the active page component.
- Sidebar consumes navigation definitions and progress state to render a collapsible navigation tree.
- PageLayout standardizes page content and integrates with progress tracking.
- Utility components (Button, Card) encapsulate styling and behavior for consistent UI.

```mermaid
sequenceDiagram
participant Root as "main.tsx"
participant App as "App.tsx"
participant Provider as "ProgressProvider"
participant Sidebar as "Sidebar.tsx"
participant Page as "Active Page Component"
participant Layout as "PageLayout.tsx"
participant Util as "Button/Card"
Root->>App : Render <App/>
App->>Provider : Wrap children with <ProgressProvider>
App->>Sidebar : Pass activePage, onNavigate, collapsed, onToggleCollapse
App->>Page : Resolve component via pageMap and render
Page->>Layout : Render <PageLayout id, title, subtitle, heroImage>
Layout->>Util : Use Button and Card for UI
Sidebar->>App : onNavigate(id) triggers setActivePage(id)
App->>App : window.scrollTo({ top : 0 })
```

**Diagram sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:40-50](file://src/components/ui/button.tsx#L40-L50)
- [card.tsx:4-17](file://src/components/ui/card.tsx#L4-L17)

## Detailed Component Analysis

### App Component
App is the orchestrator:
- Holds state for activePage and sidebarCollapsed.
- Uses a pageMap to resolve the active page component.
- Handles navigation by updating activePage and scrolling to top.
- Wraps the entire app with ProgressProvider so all pages can access progress state.

Communication patterns:
- Prop drilling is minimized by passing only the necessary props to Sidebar and the active page.
- ProgressProvider eliminates prop drilling for progress-related state.

```mermaid
flowchart TD
Start(["App render"]) --> State["Initialize activePage and sidebarCollapsed"]
State --> Resolve["Resolve ActivePage from pageMap"]
Resolve --> RenderMain["Render main content area"]
RenderMain --> Glow["Render top glow effect"]
Glow --> LayoutWrap["Wrap content in PageLayout"]
LayoutWrap --> End(["App exit"])
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)

### Sidebar Component
Sidebar renders a hierarchical navigation tree:
- Reads navigation definitions from navigation.ts.
- Tracks progress via useProgress and shows completion indicators.
- Supports collapsing/expanding with animated transitions.
- Manages expansion state for grouped items and highlights the active page.

```mermaid
classDiagram
class Sidebar {
+activePage : string
+onNavigate(id) : void
+collapsed : boolean
+onToggleCollapse() : void
+render() : JSX.Element
}
class SidebarItem {
+item : NavItem
+activePage : string
+onNavigate(id) : void
+collapsed : boolean
+isCompleted(id) : boolean
+render() : JSX.Element
}
Sidebar --> SidebarItem : "renders"
```

**Diagram sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [navigation.ts:18-23](file://src/lib/navigation.ts#L18-L23)

**Section sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

### PageLayout Component
PageLayout provides a standardized page structure:
- Accepts id, title, subtitle, optional heroImage, and children.
- Integrates with progress via useProgress to show completion toggles.
- Exposes helper components:
  - SectionCard: A bordered card with optional title.
  - InfoGrid: A responsive grid of labeled values.
  - CodeBlock: A code snippet container with language header.

```mermaid
classDiagram
class PageLayout {
+id : string
+title : string
+subtitle? : string
+heroImage? : string
+children : ReactNode
+render() : JSX.Element
}
class SectionCard {
+title? : string
+className? : string
+children : ReactNode
+render() : JSX.Element
}
class InfoGrid {
+items : {label : string, value : string, color? : string}[]
+render() : JSX.Element
}
class CodeBlock {
+code : string
+language? : string
+render() : JSX.Element
}
PageLayout --> SectionCard : "exports"
PageLayout --> InfoGrid : "exports"
PageLayout --> CodeBlock : "exports"
```

**Diagram sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [PageLayout.tsx:79-94](file://src/components/PageLayout.tsx#L79-L94)
- [PageLayout.tsx:96-110](file://src/components/PageLayout.tsx#L96-L110)
- [PageLayout.tsx:112-124](file://src/components/PageLayout.tsx#L112-L124)

**Section sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [PageLayout.tsx:79-124](file://src/components/PageLayout.tsx#L79-L124)

### Utility Components: Button and Card
- Button
  - Uses class-variance-authority (cva) to define variants and sizes.
  - Accepts standard button attributes and forwards them to the DOM element.
  - Integrates with Tailwind-based theme tokens via cn utility.
- Card
  - Composite component with multiple parts for structured content.
  - Uses Tailwind classes and theme tokens for consistent appearance.

```mermaid
classDiagram
class Button {
+variant : "default"|"destructive"|"outline"|"secondary"|"ghost"|"link"
+size : "default"|"sm"|"lg"|"icon"
+className? : string
+asChild? : boolean
+render() : JSX.Element
}
class Card {
+render() : JSX.Element
}
class CardHeader {
+render() : JSX.Element
}
class CardTitle {
+render() : JSX.Element
}
class CardDescription {
+render() : JSX.Element
}
class CardContent {
+render() : JSX.Element
}
class CardFooter {
+render() : JSX.Element
}
Card --> CardHeader
Card --> CardTitle
Card --> CardDescription
Card --> CardContent
Card --> CardFooter
```

**Diagram sources**
- [button.tsx:5-32](file://src/components/ui/button.tsx#L5-L32)
- [button.tsx:40-50](file://src/components/ui/button.tsx#L40-L50)
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)

**Section sources**
- [button.tsx:5-32](file://src/components/ui/button.tsx#L5-L32)
- [button.tsx:40-50](file://src/components/ui/button.tsx#L40-L50)
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)

### Component Communication Patterns and Prop Drilling Prevention
- App passes only the necessary props to Sidebar and the active page, avoiding deep prop chains.
- ProgressProvider supplies progress state and helpers to any descendant via useProgress, eliminating prop drilling for progress data.
- Navigation definitions are centralized in navigation.ts, consumed by Sidebar and used to construct pageMap in App.

```mermaid
sequenceDiagram
participant App as "App.tsx"
participant Provider as "ProgressProvider"
participant Sidebar as "Sidebar.tsx"
participant Page as "Active Page"
participant Progress as "useProgress()"
App->>Provider : Wrap children
Sidebar->>Progress : useProgress()
Page->>Progress : useProgress()
Note over Sidebar,Page : Both consume progress without receiving it via props
```

**Diagram sources**
- [App.tsx:3-4](file://src/App.tsx#L3-L4)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [Sidebar.tsx:22](file://src/components/Sidebar.tsx#L22)
- [PageLayout.tsx:16](file://src/components/PageLayout.tsx#L16)

**Section sources**
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [App.tsx:3-4](file://src/App.tsx#L3-L4)

### Example Composition Patterns Across Educational Pages
- OverviewPage
  - Uses PageLayout with heroImage and multiple SectionCard instances.
  - Demonstrates reusable cards and grid layouts.
- ArchitecturePage
  - Uses PageLayout with heroImage and interactive components.
  - Leverages SectionCard and custom helper components for building blocks and attention diagrams.
- DataCollectionPage
  - Uses PageLayout with heroImage and CodeBlock for code snippets.
  - Demonstrates responsive grids and progress-aware UI.
- TextGenerationPage
  - Uses PageLayout with interactive demos.
  - Integrates Button and custom components for decoding strategies and temperature scaling.

```mermaid
graph LR
OP["OverviewPage.tsx"] --> PL["PageLayout.tsx"]
AP["ArchitecturePage.tsx"] --> PL
DCP["DataCollectionPage.tsx"] --> PL
TGP["TextGenerationPage.tsx"] --> PL
PL --> BTN["ui/button.tsx"]
PL --> CRD["ui/card.tsx"]
```

**Diagram sources**
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:40-50](file://src/components/ui/button.tsx#L40-L50)
- [card.tsx:4-17](file://src/components/ui/card.tsx#L4-L17)

**Section sources**
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)

## Dependency Analysis
The following diagram shows key dependencies among components and utilities:

```mermaid
graph TB
App["App.tsx"] --> Sidebar["Sidebar.tsx"]
App --> Progress["lib/progress.tsx"]
App --> Utils["lib/utils.ts"]
Sidebar --> Nav["lib/navigation.ts"]
Sidebar --> Progress
Sidebar --> Utils
PageLayout["PageLayout.tsx"] --> Progress
PageLayout --> Button["ui/button.tsx"]
PageLayout --> Card["ui/card.tsx"]
PageLayout --> Utils
Button --> Utils
Card --> Utils
Pages["Educational Pages"] --> PageLayout
Pages --> Button
Pages --> Card
```

**Diagram sources**
- [App.tsx:1-16](file://src/App.tsx#L1-L16)
- [Sidebar.tsx:1-12](file://src/components/Sidebar.tsx#L1-L12)
- [PageLayout.tsx:1-5](file://src/components/PageLayout.tsx#L1-L5)
- [button.tsx:1-3](file://src/components/ui/button.tsx#L1-L3)
- [card.tsx:1-2](file://src/components/ui/card.tsx#L1-L2)
- [progress.tsx:1-2](file://src/lib/progress.tsx#L1-L2)
- [navigation.ts:1-16](file://src/lib/navigation.ts#L1-L16)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)

**Section sources**
- [App.tsx:1-16](file://src/App.tsx#L1-L16)
- [Sidebar.tsx:1-12](file://src/components/Sidebar.tsx#L1-L12)
- [PageLayout.tsx:1-5](file://src/components/PageLayout.tsx#L1-L5)
- [button.tsx:1-3](file://src/components/ui/button.tsx#L1-L3)
- [card.tsx:1-2](file://src/components/ui/card.tsx#L1-L2)
- [progress.tsx:1-2](file://src/lib/progress.tsx#L1-L2)
- [navigation.ts:1-16](file://src/lib/navigation.ts#L1-L16)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)

## Performance Considerations
- Prefer memoization for heavy computations in interactive pages (e.g., temperature scaling and probability normalization) to avoid unnecessary re-renders.
- Use lazy loading for hero images and large assets to improve initial load performance.
- Keep navigation definitions static and centralized to minimize re-renders when navigating between pages.
- Use CSS transitions and gradients sparingly to avoid layout thrashing; leverage hardware-accelerated properties where possible.

## Troubleshooting Guide
- Progress not updating:
  - Ensure ProgressProvider is rendered at the root level and that useProgress is used inside the provider.
  - Verify that page ids match between navigation definitions and pageMap keys.
- Sidebar not responding to clicks:
  - Confirm that onNavigate is passed down correctly and that activePage is updated.
  - Check that collapsed state toggles are wired to onToggleCollapse.
- Button styles not applying:
  - Verify that cn utility merges classes correctly and that Tailwind theme tokens are defined in index.css.
- Card layout issues:
  - Ensure Card parts are used consistently and that className overrides do not conflict with Tailwind utilities.

**Section sources**
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [Sidebar.tsx:46-51](file://src/components/Sidebar.tsx#L46-L51)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [index.css:52-56](file://src/index.css#L52-L56)

## Conclusion
The LLM Playground’s component architecture emphasizes composability and separation of concerns. App orchestrates navigation and state, Sidebar provides a collapsible navigation tree with progress awareness, and PageLayout standardizes content presentation. Utility components like Button and Card offer consistent styling and behavior. ProgressProvider prevents prop drilling for cross-cutting concerns, while centralized navigation definitions keep the system maintainable and extensible.