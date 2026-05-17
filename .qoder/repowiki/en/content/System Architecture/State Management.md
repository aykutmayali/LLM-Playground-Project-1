# State Management

<cite>
**Referenced Files in This Document**
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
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
This document explains the state management for the LLM Playground’s React Context implementation. It focuses on the ProgressProvider component and its role in managing global completion state across all educational pages. It documents the state structure for tracking user progress, completion flags, and navigation state, and describes how the provider pattern wraps the application to distribute state to child components. It also covers state update mechanisms, subscription patterns, and how components consume progress context. Examples of state initialization, updates, and cleanup are included, along with the relationship between local component state (such as sidebar collapse) and global progress state. Finally, performance considerations and best practices for context usage in educational applications are addressed.

## Project Structure
The state management is centered around a small set of files:
- A context module defines the ProgressProvider and a custom hook to consume progress.
- A navigation module provides page identifiers used to compute progress.
- The application entry wraps the app with the provider and renders the active page.
- UI components subscribe to progress to reflect completion and show progress indicators.

```mermaid
graph TB
subgraph "Application Root"
MAIN["main.tsx"]
APP["App.tsx"]
end
subgraph "State Layer"
PROV["ProgressProvider<br/>progress.tsx"]
NAV["Navigation Utilities<br/>navigation.ts"]
end
subgraph "UI Layer"
SIDEBAR["Sidebar<br/>Sidebar.tsx"]
PAGELAYOUT["PageLayout<br/>PageLayout.tsx"]
PAGES["Educational Pages<br/>DataCollectionPage.tsx, ArchitecturePage.tsx, ..."]
end
MAIN --> APP
APP --> PROV
PROV --> NAV
APP --> SIDEBAR
APP --> PAGELAYOUT
PAGELAYOUT --> PROV
SIDEBAR --> PROV
PAGES --> PAGELAYOUT
```

**Diagram sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [DataCollectionPage.tsx:3-88](file://src/pages/DataCollectionPage.tsx#L3-L88)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)

**Section sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

## Core Components
- ProgressProvider: Creates and manages the global progress state, exposes a context value with completion tracking and helpers, and wraps the app subtree.
- useProgress: A custom hook that consumers use to subscribe to progress context and access completion state and helpers.
- Navigation utilities: Provide the canonical list of page IDs used to compute progress percentage.

Key responsibilities:
- Global state: Tracks which pages the user has marked as completed.
- Computed state: Calculates progress percentage based on total pages and completed count.
- Actions: Provides a toggle function to flip completion flags for a given page ID.
- Subscription: Exposes a helper to check completion status for a given page ID.

**Section sources**
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

## Architecture Overview
The ProgressProvider is mounted at the application root and distributes progress state to all descendants. Components that need to reflect or update completion status subscribe via useProgress. The navigation module supplies the authoritative list of page IDs used to compute progress.

```mermaid
sequenceDiagram
participant Root as "App.tsx"
participant Provider as "ProgressProvider"
participant Nav as "navigation.ts"
participant Consumer as "PageLayout.tsx"
participant Sidebar as "Sidebar.tsx"
Root->>Provider : Render with children
Provider->>Nav : getAllPageIds()
Nav-->>Provider : string[] ids
Provider-->>Consumer : useProgress() returns { isCompleted, togglePage, progressPercent }
Provider-->>Sidebar : useProgress() returns { isCompleted, progressPercent }
Consumer->>Provider : togglePage(id)
Provider-->>Consumer : progressPercent recomputed
Provider-->>Sidebar : progressPercent recomputed
```

**Diagram sources**
- [App.tsx:44-71](file://src/App.tsx#L44-L71)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)

## Detailed Component Analysis

### ProgressProvider and Context Contract
The provider encapsulates:
- State: A Set of completed page IDs.
- Helpers:
  - togglePage(id): Adds or removes a page ID from the completed set.
  - isCompleted(id): Checks membership in the completed set.
  - progressPercent: Percentage computed from completed pages against all known page IDs.

It uses a Set for O(1) membership checks and immutable updates to ensure predictable re-renders. The progress percentage is computed once per render based on the current completed set and the static list of page IDs.

```mermaid
classDiagram
class ProgressContextValue {
+Set~string~ completedPages
+togglePage(id : string) void
+isCompleted(id : string) boolean
+progressPercent number
}
class ProgressProvider {
+children ReactNode
+state : completedPages : Set~string~
+getAllPageIds() : string[]
+togglePage(id) : void
+isCompleted(id) : boolean
+progressPercent : number
}
ProgressProvider --> ProgressContextValue : "provides"
```

**Diagram sources**
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

### Application Bootstrap and Provider Mount
The application mounts the ProgressProvider at the root so that all pages and UI components can access progress state. The App component maintains local state for active page and sidebar collapse, while delegating global progress to the provider.

```mermaid
sequenceDiagram
participant DOM as "main.tsx"
participant App as "App.tsx"
participant Provider as "ProgressProvider"
participant UI as "Sidebar, PageLayout"
DOM->>App : render(<App />)
App->>Provider : wrap children with <ProgressProvider>
Provider-->>UI : provide context to descendants
UI-->>Provider : useProgress() subscription
```

**Diagram sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:44-71](file://src/App.tsx#L44-L71)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)

### Consuming Progress in UI Components
- Sidebar subscribes to progress to display the overall progress bar and per-item completion indicators.
- PageLayout subscribes to progress to render a “mark complete” control and reflect completion status for the current page.

Both components rely on the same context value, ensuring consistent state across the UI.

```mermaid
sequenceDiagram
participant Sidebar as "Sidebar.tsx"
participant PageLayout as "PageLayout.tsx"
participant Provider as "ProgressProvider"
Sidebar->>Provider : useProgress()
PageLayout->>Provider : useProgress()
Note over Sidebar,PageLayout : Both receive { isCompleted, togglePage, progressPercent }
```

**Diagram sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

### State Initialization, Updates, and Cleanup
- Initialization: The provider initializes an empty Set of completed pages and computes the total number of pages from navigation utilities.
- Updates: Calling togglePage(id) flips the completion flag for the given page ID. The provider recomputes progressPercent on each render based on the current completed set and total page count.
- Cleanup: There is no explicit cleanup in the provider. The Set is held in memory for the lifetime of the provider. If persistence is desired, it can be added by extending the provider to load from storage on mount and persist on change.

```mermaid
flowchart TD
Start(["Mount ProgressProvider"]) --> Init["Initialize completedPages = new Set()"]
Init --> ComputeTotal["Compute allPages via getAllPageIds()"]
ComputeTotal --> Render["Render children with context value"]
Render --> Toggle["togglePage(id) invoked"]
Toggle --> UpdateSet["Add or remove id from completedPages"]
UpdateSet --> Recompute["Recompute progressPercent"]
Recompute --> Render
```

**Diagram sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

### Relationship Between Local Component State and Global Progress State
- Local state: App manages active page and sidebar collapse. These are independent of progress and do not depend on the provider.
- Global progress state: Managed by ProgressProvider and consumed by UI components. The sidebar displays progress and per-item completion, while PageLayout reflects completion for the current page and toggles it.

This separation keeps UI layout concerns (local state) distinct from learning progress (global state), improving modularity and reducing unnecessary re-renders.

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

### Example Workflows

#### Marking a Page as Completed
- A user clicks the “Mark Complete” button in PageLayout.
- PageLayout invokes togglePage(id) from useProgress().
- The provider updates the completed set and recomputes progressPercent.
- Sidebar and PageLayout re-render to reflect the updated completion state.

```mermaid
sequenceDiagram
participant User as "User"
participant PL as "PageLayout.tsx"
participant Prov as "ProgressProvider"
participant SB as "Sidebar.tsx"
User->>PL : Click "Mark Complete"
PL->>Prov : togglePage(id)
Prov-->>SB : progressPercent updated
Prov-->>PL : completion state updated
SB-->>User : Progress bar and item icon updated
PL-->>User : Button state updated
```

**Diagram sources**
- [PageLayout.tsx:59-74](file://src/components/PageLayout.tsx#L59-L74)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)
- [Sidebar.tsx:54-71](file://src/components/Sidebar.tsx#L54-L71)

**Section sources**
- [PageLayout.tsx:59-74](file://src/components/PageLayout.tsx#L59-L74)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)
- [Sidebar.tsx:54-71](file://src/components/Sidebar.tsx#L54-L71)

#### Navigating Between Pages
- The App component handles navigation and scrolls to the top of the page.
- The active page component renders PageLayout, which subscribes to progress to reflect completion for the current page.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App.tsx"
participant PL as "PageLayout.tsx"
participant Prov as "ProgressProvider"
User->>App : Select a navigation item
App->>App : setActivePage(id)
App-->>PL : Render ActivePage
PL->>Prov : useProgress() to check completion
PL-->>User : Show completion state for current page
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [PageLayout.tsx:15-17](file://src/components/PageLayout.tsx#L15-L17)
- [progress.tsx:29-32](file://src/lib/progress.tsx#L29-L32)

**Section sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [PageLayout.tsx:15-17](file://src/components/PageLayout.tsx#L15-L17)
- [progress.tsx:29-32](file://src/lib/progress.tsx#L29-L32)

## Dependency Analysis
- App depends on ProgressProvider to supply global progress state.
- PageLayout and Sidebar depend on useProgress to read and update completion state.
- ProgressProvider depends on navigation utilities to enumerate all pages for progress calculation.
- Educational pages depend on PageLayout to expose completion controls.

```mermaid
graph LR
App["App.tsx"] --> Provider["ProgressProvider"]
Provider --> Nav["navigation.ts"]
Sidebar["Sidebar.tsx"] --> Provider
PageLayout["PageLayout.tsx"] --> Provider
Pages["Educational Pages"] --> PageLayout
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Performance Considerations
- Use of Set for completedPages ensures O(1) lookups and toggles, minimizing re-render costs.
- Computation of progressPercent is derived from completedPages and the static list of page IDs; it is recalculated on each render of the provider. This is acceptable for typical educational apps with a small to moderate number of pages.
- Memoization: The provider uses useCallback for togglePage and isCompleted to prevent unnecessary re-renders of consumers that depend on these functions.
- Avoid unnecessary subscriptions: Consumers should only subscribe to the parts of the context they need (e.g., isCompleted or progressPercent) to reduce re-renders.
- Persistence: If persistence is required, consider hydrating the completed set from storage on mount and persisting changes to avoid losing progress across sessions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Error: useProgress must be used within ProgressProvider
  - Cause: A component called useProgress without being wrapped by ProgressProvider.
  - Fix: Ensure the component tree is wrapped by ProgressProvider at the root.
  - Reference: [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)

- Progress does not update after marking a page complete
  - Cause: The component may not be subscribed to the context or may be memoized incorrectly.
  - Fix: Verify that the component calls useProgress and that togglePage is invoked with the correct page ID.
  - References:
    - [PageLayout.tsx:59-74](file://src/components/PageLayout.tsx#L59-L74)
    - [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)

- Progress percentage remains at 0%
  - Cause: The provider could not compute all page IDs.
  - Fix: Confirm navigation utilities return the expected list of page IDs.
  - References:
    - [progress.tsx:14-15](file://src/lib/progress.tsx#L14-L15)
    - [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

**Section sources**
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [PageLayout.tsx:59-74](file://src/components/PageLayout.tsx#L59-L74)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

## Conclusion
The LLM Playground’s state management centers on a lightweight React Context provider that tracks user completion across educational pages. The ProgressProvider encapsulates state, exposes helpers for toggling completion and checking status, and computes progress percentage from a canonical list of page IDs. Components consume progress via a custom hook, enabling consistent UI feedback across the app. The design cleanly separates local UI state (e.g., sidebar collapse) from global progress state, keeping the system modular and easy to extend. For production readiness, consider adding persistence and optimizing rendering for large numbers of pages.