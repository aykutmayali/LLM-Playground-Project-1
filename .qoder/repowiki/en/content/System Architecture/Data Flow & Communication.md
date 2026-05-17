# Data Flow & Communication

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
- [SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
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
This document explains the data flow and component communication patterns in the LLM Playground. It traces how user interactions propagate from the Sidebar to the active page, how state updates occur, and how the unidirectional data flow ensures predictable rendering. It also documents the context propagation from ProgressProvider to child components and how they consume progress state to reflect visual feedback. Examples illustrate event handling, state updates, and re-rendering cycles across the educational interface.

## Project Structure
The application follows a layered structure:
- Entry point initializes the app and mounts the root component.
- App orchestrates global state, routing, and layout.
- Sidebar renders navigation and consumes progress context.
- Pages implement educational content and local state.
- ProgressProvider supplies shared progress state to all descendants.

```mermaid
graph TB
Main["main.tsx<br/>Mounts App"] --> App["App.tsx<br/>State: activePage, sidebarCollapsed<br/>Navigation handler"]
App --> Sidebar["Sidebar.tsx<br/>Consumes progress context<br/>Calls onNavigate"]
App --> ActivePage["Selected Page Component<br/>(e.g., OverviewPage)"]
Sidebar --> Navigation["navigation.ts<br/>NavItem definitions"]
App --> ProgressProvider["progress.tsx<br/>ProgressProvider"]
ProgressProvider --> PageLayout["PageLayout.tsx<br/>useProgress()"]
PageLayout --> Pages["Page Components<br/>(e.g., ArchitecturePage, TextGenerationPage)"]
```

**Diagram sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

## Core Components
- App: Manages active page selection, sidebar collapse state, and navigation handler. Renders the active page and wraps children in ProgressProvider.
- Sidebar: Renders navigation items, displays progress bar, and invokes onNavigate callbacks. Consumes progress context to render completion indicators.
- ProgressProvider: Maintains a Set of completed pages, exposes togglePage, isCompleted, and progressPercent, and provides them via context.
- PageLayout: Consumes progress context to render completion toggles and to mark/unmark the current page as complete.
- Navigation definitions: Provide hierarchical NavItem structures used by Sidebar.

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [navigation.ts:18-67](file://src/lib/navigation.ts#L18-L67)

## Architecture Overview
The system enforces a strict unidirectional data flow:
- User interactions occur in the Sidebar (toggle collapse, click nav items).
- Sidebar invokes callbacks passed down by App (onNavigate, onToggleCollapse).
- App’s navigation handler updates activePage and scrolls to top.
- App selects the ActivePage component based on activePage and renders it.
- ProgressProvider supplies progress state to all descendants, enabling visual feedback in Sidebar and PageLayout.

```mermaid
sequenceDiagram
participant User as "User"
participant Sidebar as "Sidebar.tsx"
participant App as "App.tsx"
participant Provider as "ProgressProvider"
participant Page as "Active Page Component"
User->>Sidebar : Click nav item or collapse toggle
Sidebar->>App : onNavigate(id) or onToggleCollapse()
App->>App : setState(activePage/id)
App->>App : window.scrollTo(top)
App->>Page : Render ActivePage based on activePage
Sidebar->>Provider : useProgress() to read progressPercent/isCompleted
Page->>Provider : useProgress() to togglePage(id)
Provider-->>Page : completedPages, progressPercent
Provider-->>Sidebar : progressPercent, isCompleted
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [Sidebar.tsx:22](file://src/components/Sidebar.tsx#L22)
- [PageLayout.tsx:16-17](file://src/components/PageLayout.tsx#L16-L17)
- [progress.tsx:29-36](file://src/lib/progress.tsx#L29-L36)

## Detailed Component Analysis

### Unidirectional Data Flow and Navigation Callback Pattern
- App defines handleNavigate(id) which updates activePage and scrolls to top. Sidebar receives onNavigate and calls it when clicking leaf nodes.
- The active page is resolved via a pageMap keyed by activePage, ensuring deterministic rendering.
- Sidebar also receives collapsed and onToggleCollapse to manage layout state.

```mermaid
sequenceDiagram
participant User as "User"
participant Sidebar as "Sidebar.tsx"
participant App as "App.tsx"
participant DOM as "window"
User->>Sidebar : Click nav item
Sidebar->>App : onNavigate(id)
App->>App : setActivePage(id)
App->>DOM : scrollTo(top, smooth)
App->>App : resolve ActivePage from pageMap
App-->>User : Render ActivePage
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:74-85](file://src/components/Sidebar.tsx#L74-L85)

### Context Propagation: ProgressProvider to Children
- ProgressProvider holds completedPages and calculates progressPercent. It exposes togglePage, isCompleted, and progressPercent via context.
- Sidebar reads progressPercent and isCompleted to render progress bar and completion badges.
- PageLayout reads isCompleted and togglePage to render a completion toggle and update progress when clicked.

```mermaid
flowchart TD
Start(["Render App"]) --> Provider["ProgressProvider<br/>completedPages, togglePage, isCompleted, progressPercent"]
Provider --> Sidebar["Sidebar<br/>useProgress()"]
Provider --> PageLayout["PageLayout<br/>useProgress()"]
Sidebar --> UI1["Progress bar<br/>Completion badges"]
PageLayout --> UI2["Mark Complete button<br/>Completion state"]
PageLayout --> Toggle["togglePage(id)"]
Toggle --> Update["completedPages Set updated"]
Update --> Recalc["progressPercent recalculated"]
Recalc --> Sidebar
Recalc --> PageLayout
```

**Diagram sources**
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [Sidebar.tsx:22](file://src/components/Sidebar.tsx#L22)
- [PageLayout.tsx:16-17](file://src/components/PageLayout.tsx#L16-L17)

**Section sources**
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [Sidebar.tsx:54-71](file://src/components/Sidebar.tsx#L54-L71)
- [PageLayout.tsx:54-74](file://src/components/PageLayout.tsx#L54-L74)

### Event Handling, State Updates, and Re-rendering Cycles
- SidebarItem handles clicks: expands/collapses groups or navigates to a leaf item. On navigation, it calls onNavigate(item.id).
- PageLayout toggles completion for the current page id via togglePage(id), updating the Set and recalculating progressPercent.
- App re-renders the active page whenever activePage changes, and Sidebar re-renders to reflect the new active page and progress updates.

```mermaid
flowchart TD
Click["User clicks nav item"] --> CheckChildren{"Has children?"}
CheckChildren -- Yes --> Expand["Expand/Collapse group"]
CheckChildren -- No --> Navigate["Call onNavigate(id)"]
Navigate --> UpdateActive["App sets activePage"]
UpdateActive --> Scroll["Scroll to top"]
Scroll --> RenderPage["Render ActivePage"]
RenderPage --> ConsumeCtx["PageLayout useProgress()"]
ConsumeCtx --> Toggle["togglePage(id)"]
Toggle --> UpdateSet["completedPages Set updated"]
UpdateSet --> Recalc["progressPercent recomputed"]
Recalc --> SidebarRender["Sidebar re-renders"]
SidebarRender --> UIFeedback["Progress bar and badges update"]
```

**Diagram sources**
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [PageLayout.tsx:60-61](file://src/components/PageLayout.tsx#L60-L61)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)

**Section sources**
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)

### Relationship Between User Input, Component State, and Visual Feedback
- User input: Clicks in Sidebar trigger navigation or expansion; clicking “Mark Complete” in PageLayout toggles completion.
- Component state: App manages activePage and sidebarCollapsed; PageLayout manages local UI state (e.g., interactive demos); ProgressProvider manages completedPages and progressPercent.
- Visual feedback: Sidebar shows progress percentage and completion badges; PageLayout shows completion toggle state; active page content reflects user-driven selections (e.g., architecture explorer, interactive decoding).

Examples across pages:
- ArchitecturePage: Local state for selected architecture drives content rendering.
- TextGenerationPage: Local state for decoding method and parameters drives interactive demo rendering.
- SFTPage, RLHFPage, MetricsPage: Educational content with static layouts; completion toggles integrate with progress context.

**Section sources**
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [TextGenerationPage.tsx:6-326](file://src/pages/TextGenerationPage.tsx#L6-L326)
- [SFTPage.tsx:3-148](file://src/pages/SFTPage.tsx#L3-L148)
- [RLHFPage.tsx:5-222](file://src/pages/RLHFPage.tsx#L5-L222)
- [MetricsPage.tsx:3-144](file://src/pages/MetricsPage.tsx#L3-L144)

## Dependency Analysis
- App depends on:
  - navigation.ts for NavItem definitions.
  - progress.tsx for ProgressProvider.
  - Page components for rendering.
- Sidebar depends on:
  - navigation.ts for NavItem definitions.
  - progress.tsx via useProgress().
- PageLayout depends on:
  - progress.tsx via useProgress().

```mermaid
graph LR
App["App.tsx"] --> Navigation["navigation.ts"]
App --> Progress["progress.tsx"]
App --> Pages["Page Components"]
Sidebar["Sidebar.tsx"] --> Navigation
Sidebar --> Progress
PageLayout["PageLayout.tsx"] --> Progress
Pages --> PageLayout
```

**Diagram sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [Sidebar.tsx:3-4](file://src/components/Sidebar.tsx#L3-L4)
- [PageLayout.tsx:3](file://src/components/PageLayout.tsx#L3)

## Performance Considerations
- Navigation handler performs minimal work: state update and smooth scroll. Rendering cost is dominated by the active page component.
- Progress calculations use a constant-time Set lookup and a single linear pass over page ids to compute progressPercent.
- Avoid unnecessary re-renders by keeping navigation and progress logic pure and memoized where appropriate (togglePage and isCompleted are memoized via useCallback).

## Troubleshooting Guide
- If navigation does not change the active page:
  - Verify onNavigate is passed correctly from App to Sidebar and invoked by SidebarItem.
  - Confirm activePage matches a key in pageMap.
- If progress bar or completion badges do not update:
  - Ensure ProgressProvider wraps App and all descendant components.
  - Confirm useProgress() is called in Sidebar and PageLayout.
  - Check that togglePage(id) is invoked with the correct page id.
- If scrolling does not occur after navigation:
  - Confirm handleNavigate calls window.scrollTo with top and smooth options.

**Section sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)

## Conclusion
The LLM Playground implements a clean, unidirectional data flow: user interactions in the Sidebar propagate to App, which updates state and re-renders the active page. Progress state is centrally managed by ProgressProvider and consumed by Sidebar and PageLayout to deliver immediate visual feedback. This design keeps event handling predictable, simplifies debugging, and scales cleanly across educational pages with mixed local and shared state.