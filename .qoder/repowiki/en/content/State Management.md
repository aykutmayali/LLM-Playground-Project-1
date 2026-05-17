# State Management

<cite>
**Referenced Files in This Document**
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [App.tsx](file://src/App.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [main.tsx](file://src/main.tsx)
- [package.json](file://package.json)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Persistence Strategy](#persistence-strategy)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the state management system in the LLM Playground, focusing on the React Context implementation for global progress tracking and completion state management. It covers how the provider pattern manages application-wide state (user progress, completion flags, navigation state), how components subscribe to state changes, and how updates propagate. It also documents current limitations around persistence and offers practical guidance for extending the system while maintaining performance and clarity.

## Project Structure
The state management is encapsulated in a small set of files:
- A dedicated context provider and hook for progress state
- Navigation utilities that define the canonical set of pages
- Application shell that wires the provider into the app tree
- UI components that consume the progress state

```mermaid
graph TB
subgraph "App Shell"
APP["App.tsx<br/>- Manages activePage and sidebar state<br/>- Wraps children in ProgressProvider"]
end
subgraph "State Layer"
PROV["progress.tsx<br/>- ProgressProvider<br/>- useProgress hook"]
NAV["navigation.ts<br/>- getAllPageIds()<br/>- navigation tree"]
end
subgraph "UI Layer"
SIDEBAR["Sidebar.tsx<br/>- Reads progressPercent and isCompleted"]
PAGELAYOUT["PageLayout.tsx<br/>- Uses isCompleted and togglePage"]
end
APP --> PROV
PROV --> NAV
APP --> SIDEBAR
APP --> PAGELAYOUT
SIDEBAR --> PROV
PAGELAYOUT --> PROV
```

**Diagram sources**
- [App.tsx:33-71](file://src/App.tsx#L33-L71)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [App.tsx:33-71](file://src/App.tsx#L33-L71)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Core Components
- ProgressProvider: Creates and exposes a context with:
  - completedPages: a Set of page IDs marked as complete
  - togglePage: a memoized function to flip completion state for a given ID
  - isCompleted: a memoized predicate to test completion for a given ID
  - progressPercent: computed percentage of completed pages out of all pages
- useProgress: A typed hook to consume the context, throwing if used outside the provider
- Navigation utilities: Provide the canonical list of page IDs used to compute progress

Key implementation characteristics:
- State is initialized as an empty Set and updated immutably by cloning and mutating a copy
- Memoization via useCallback ensures stable references for callbacks, reducing unnecessary re-renders
- Computed progress depends on the static list of page IDs from navigation utilities

**Section sources**
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

## Architecture Overview
The state flows from the provider down to consumers. The App component sets up the provider and maintains UI-level state (active page and sidebar collapse). Consumers read and mutate progress state via the hook.

```mermaid
sequenceDiagram
participant Root as "App.tsx"
participant Provider as "ProgressProvider"
participant Nav as "navigation.ts"
participant Sidebar as "Sidebar.tsx"
participant Page as "PageLayout.tsx"
Root->>Provider : Render with children
Provider->>Nav : getAllPageIds()
Nav-->>Provider : List of page IDs
Provider-->>Sidebar : { progressPercent, isCompleted }
Provider-->>Page : { isCompleted, togglePage }
Sidebar->>Sidebar : Render progress bar and completion badges
Page->>Page : Render "Mark Complete" button
Page->>Provider : togglePage(id) on click
Provider->>Provider : Update completedPages (Set clone)
Provider-->>Sidebar : New progressPercent
Provider-->>Page : New isCompleted result
```

**Diagram sources**
- [App.tsx:44-71](file://src/App.tsx#L44-L71)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Detailed Component Analysis

### Progress Context Provider
The provider encapsulates:
- State initialization with an empty Set
- A togglePage function that flips membership for a given ID
- An isCompleted predicate bound to the current state
- A computed progressPercent based on total pages

```mermaid
classDiagram
class ProgressContextValue {
+Set~string~ completedPages
+togglePage(id) void
+isCompleted(id) boolean
+number progressPercent
}
class ProgressProvider {
+ReactNode children
+useState initial : Set<string>
+getAllPageIds() string[]
+togglePage(id) void
+isCompleted(id) boolean
+progressPercent number
}
class useProgress {
+returns ProgressContextValue
}
ProgressProvider --> ProgressContextValue : "provides"
useProgress --> ProgressContextValue : "consumes"
```

**Diagram sources**
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

### Consumer Pattern: Sidebar
Sidebar consumes:
- progressPercent to render the progress bar
- isCompleted to show completion indicators per item

It does not mutate state directly; navigation is handled by App-level props.

```mermaid
sequenceDiagram
participant Provider as "ProgressProvider"
participant Sidebar as "Sidebar.tsx"
participant App as "App.tsx"
App->>Sidebar : Pass activePage, onNavigate, collapsed, onToggleCollapse
Sidebar->>Provider : useProgress()
Provider-->>Sidebar : { progressPercent, isCompleted }
Sidebar->>Sidebar : Render progress bar and completion badges
```

**Diagram sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [App.tsx:39-52](file://src/App.tsx#L39-L52)

**Section sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)

### Consumer Pattern: Page Layout
PageLayout consumes:
- isCompleted to determine the button state and label
- togglePage to flip completion for the current page’s ID

This pattern demonstrates a common pattern for component-driven state updates: the consumer triggers a mutation via the shared hook, and the provider recalculates derived state for all subscribers.

```mermaid
sequenceDiagram
participant Page as "PageLayout.tsx"
participant Provider as "ProgressProvider"
Page->>Provider : useProgress()
Provider-->>Page : { isCompleted, togglePage }
Page->>Page : Render "Mark Complete" button
Page->>Provider : togglePage(id) when clicked
Provider->>Provider : Update Set and recompute progressPercent
Provider-->>Page : New isCompleted result
Provider-->>Sidebar : New progressPercent
```

**Diagram sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:17-36](file://src/lib/progress.tsx#L17-L36)

**Section sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

### State Update Flow
The update mechanism is straightforward:
- togglePage receives an ID
- The provider clones the previous Set and adds or removes the ID
- React re-renders all consumers with the new context value
- Derived values (like progressPercent) are recomputed based on the new state

```mermaid
flowchart TD
Start(["togglePage(id) called"]) --> Clone["Clone current Set"]
Clone --> HasId{"Set contains id?"}
HasId --> |Yes| Delete["Delete id"]
HasId --> |No| Add["Add id"]
Delete --> NextSet["New Set"]
Add --> NextSet
NextSet --> Update["setCompletedPages(next)"]
Update --> Recompute["Recompute progressPercent"]
Recompute --> Notify["Notify subscribers"]
Notify --> End(["Components re-render"])
```

**Diagram sources**
- [progress.tsx:17-36](file://src/lib/progress.tsx#L17-L36)

**Section sources**
- [progress.tsx:17-36](file://src/lib/progress.tsx#L17-L36)

## Dependency Analysis
- App.tsx depends on ProgressProvider to wrap the app subtree
- Sidebar.tsx and PageLayout.tsx depend on useProgress for rendering and interactivity
- ProgressProvider depends on navigation.ts for the canonical page list
- The provider is rendered at the root level, ensuring all UI components can access the state

```mermaid
graph LR
MAIN["main.tsx"] --> APP["App.tsx"]
APP --> PROV["progress.tsx"]
PROV --> NAV["navigation.ts"]
APP --> SIDEBAR["Sidebar.tsx"]
APP --> PAGELAYOUT["PageLayout.tsx"]
SIDEBAR --> PROV
PAGELAYOUT --> PROV
```

**Diagram sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:44-71](file://src/App.tsx#L44-L71)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [main.tsx:6-10](file://src/main.tsx#L6-L10)
- [App.tsx:44-71](file://src/App.tsx#L44-L71)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Performance Considerations
- Current state shape and updates:
  - completedPages is a Set, enabling O(1) membership checks and insertions/deletions
  - togglePage clones the Set and replaces the state atomically, minimizing accidental shared mutable state
- Derived computation:
  - progressPercent is computed from the static list of page IDs and the current Set size
  - This is inexpensive but occurs on every state change; it is acceptable for small to moderate page counts
- Potential optimizations:
  - Memoize progressPercent at the provider level to avoid recomputation if the Set did not change
  - Consider batching toggles if many pages are completed in quick succession
  - If the page list becomes dynamic, invalidate or refresh the canonical IDs cache appropriately
- Rendering:
  - Memoize callbacks and selectors in consumers to prevent unnecessary re-renders
  - Keep the provider near the root to minimize re-renders across the tree

[No sources needed since this section provides general guidance]

## Persistence Strategy
- Current behavior: The progress state is stored in memory and resets on page reload
- Persistence extension (recommended):
  - Store completedPages in localStorage or sessionStorage keyed by a unique app identifier
  - On mount, hydrate the provider’s state from storage
  - On subsequent toggles, persist updates to storage
  - Clear or migrate persisted data when the page list changes (e.g., after adding/removing pages)
- Example approach outline:
  - Serialize completedPages to JSON and save under a key like "llm_playground_progress"
  - Deserialize on startup and initialize the provider with the restored Set
  - Debounce or batch writes to storage to avoid excessive I/O

[No sources needed since this section proposes future enhancements]

## Troubleshooting Guide
- Error: "useProgress must be used within ProgressProvider"
  - Cause: A component called useProgress outside the provider boundary
  - Fix: Ensure the component is rendered inside the ProgressProvider wrapper
  - Validation: Confirm the provider appears above the component in the JSX tree
- Unexpected progress percentage
  - Cause: The page list from navigation.ts changed or is inconsistent
  - Fix: Verify getAllPageIds returns the expected IDs and that page IDs match those toggled
- No visible updates in UI
  - Cause: Consumers rely on the provider’s context value; if the provider is not wrapping the component, the hook will not receive updates
  - Fix: Move the component deeper into the provider’s subtree or adjust the provider boundary

**Section sources**
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [App.tsx:44-71](file://src/App.tsx#L44-L71)

## Conclusion
The LLM Playground employs a focused, idiomatic React Context pattern to manage progress and completion state across pages. The provider encapsulates state and derived values, while consumers subscribe via a typed hook. The design is simple, predictable, and easy to extend. To support long-term user engagement, consider integrating persistence to maintain progress across sessions. With careful attention to memoization and provider boundaries, the system remains performant and maintainable.