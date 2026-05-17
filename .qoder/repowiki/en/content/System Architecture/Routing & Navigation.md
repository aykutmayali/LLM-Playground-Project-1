# Routing & Navigation

<cite>
**Referenced Files in This Document**
- [navigation.ts](file://src/lib/navigation.ts)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [App.tsx](file://src/App.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
- [SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [BenchmarksPage.tsx](file://src/pages/BenchmarksPage.tsx)
- [utils.ts](file://src/lib/utils.ts)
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
This document explains the client-side routing and navigation system of the LLM Playground. It details the hierarchical navigation structure, how navigation IDs map to page components, the dynamic page loading mechanism using a page map and component factory pattern, and the navigation state management including active page tracking and smooth scrolling. It also covers the integration with the Sidebar component and progress tracking, and provides practical guidance for extending the navigation with new pages while maintaining URL consistency.

## Project Structure
The routing and navigation system centers around three key areas:
- Navigation definition and helpers in a shared library module
- A Sidebar component that renders the navigation tree and triggers navigation actions
- An App shell that manages active page state and dynamically renders the current page component

```mermaid
graph TB
subgraph "Navigation Definition"
NAV["navigation.ts<br/>Defines NavItem tree and helpers"]
end
subgraph "UI Shell"
APP["App.tsx<br/>State: activePage<br/>Dynamic render via pageMap"]
SIDEBAR["Sidebar.tsx<br/>Renders NavItem tree<br/>Calls onNavigate"]
end
subgraph "Progress Tracking"
PROGRESS["progress.tsx<br/>ProgressProvider<br/>useProgress hook"]
end
subgraph "Page Components"
PAGE_OVERVIEW["OverviewPage.tsx"]
PAGE_ARCH["ArchitecturePage.tsx"]
PAGE_TEXTGEN["TextGenerationPage.tsx"]
PAGE_SFT["SFTPage.tsx"]
PAGE_RLHF["RLHFPage.tsx"]
PAGE_METRICS["MetricsPage.tsx"]
PAGE_BENCHMARKS["BenchmarksPage.tsx"]
end
NAV --> SIDEBAR
PROGRESS --> SIDEBAR
PROGRESS --> PAGE_OVERVIEW
PROGRESS --> PAGE_ARCH
PROGRESS --> PAGE_TEXTGEN
PROGRESS --> PAGE_SFT
PROGRESS --> PAGE_RLHF
PROGRESS --> PAGE_METRICS
PROGRESS --> PAGE_BENCHMARKS
APP --> SIDEBAR
APP --> PAGE_OVERVIEW
APP --> PAGE_ARCH
APP --> PAGE_TEXTGEN
APP --> PAGE_SFT
APP --> PAGE_RLHF
APP --> PAGE_METRICS
APP --> PAGE_BENCHMARKS
```

**Diagram sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [App.tsx:18-75](file://src/App.tsx#L18-L75)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)
- [SFTPage.tsx:1-148](file://src/pages/SFTPage.tsx#L1-L148)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)
- [MetricsPage.tsx:1-144](file://src/pages/MetricsPage.tsx#L1-L144)
- [BenchmarksPage.tsx:1-190](file://src/pages/BenchmarksPage.tsx#L1-L190)

**Section sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [App.tsx:18-75](file://src/App.tsx#L18-L75)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)

## Core Components
- Navigation definition and helpers
  - Defines the hierarchical navigation structure with IDs, labels, icons, and optional children
  - Provides helpers to enumerate all page IDs and resolve labels by ID
- Sidebar component
  - Renders the navigation tree, supports collapsing, expansion of parent nodes, and progress indicators
  - Invokes a navigation callback with a page ID when a leaf is selected
- App shell
  - Maintains active page state and applies smooth scrolling on navigation
  - Dynamically selects and renders the current page component using a page map (component factory pattern)
- Progress tracking
  - Tracks completion state per page and computes a global progress percentage
  - Exposes a provider and hook for consuming progress in page layouts and sidebar

**Section sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [App.tsx:18-75](file://src/App.tsx#L18-L75)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)

## Architecture Overview
The navigation system is a lightweight, client-side router driven by state and a page map. There is no URL synchronization or browser history manipulation; navigation is purely programmatic.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Sidebar"
participant A as "App"
participant PM as "pageMap"
participant P as "Page Component"
U->>S : Click navigation item
S->>A : onNavigate(id)
A->>A : setState(activePage=id)
A->>A : window.scrollTo(top=0, behavior="smooth")
A->>PM : lookup component by id
PM-->>A : Component
A->>P : Render ActivePage
Note over S,P : Sidebar highlights active item and shows completion status
```

**Diagram sources**
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

## Detailed Component Analysis

### Navigation Definition and Helpers
- NavItem structure
  - id: unique identifier used for routing and progress tracking
  - label: display text
  - icon: Lucide icon component type
  - children: optional subtree for grouped items
- Helper functions
  - getAllPageIds: flattens the navigation tree to a list of leaf IDs
  - getPageLabel: resolves a label by ID, falling back to the ID itself if not found

```mermaid
classDiagram
class NavItem {
+string id
+string label
+ComponentType icon
+NavItem[] children
}
class NavigationModule {
+getAllPageIds() string[]
+getPageLabel(id) string
}
NavigationModule --> NavItem : "defines"
```

**Diagram sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)

**Section sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)

### Sidebar Component
- Responsibilities
  - Renders the navigation tree from the shared NavItem definitions
  - Handles click-to-navigate for leaf items and expand/collapse for parents
  - Integrates with progress tracking to show completion indicators and progress bar
  - Supports a collapsed mode with compact icons
- Interaction flow
  - Leaf item clicks call the provided onNavigate callback with the item’s id
  - Parent items toggle their expanded state

```mermaid
flowchart TD
Start(["Sidebar Item Click"]) --> HasChildren{"Has children?"}
HasChildren --> |Yes| ToggleExpand["Toggle expanded state"]
HasChildren --> |No| CallNavigate["Call onNavigate(id)"]
ToggleExpand --> End(["Done"])
CallNavigate --> End
```

**Diagram sources**
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)

**Section sources**
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)

### App Shell and Dynamic Page Loading
- Active page state
  - Maintains activePage in component state
  - Updates on navigation and triggers smooth scroll to top
- Component factory pattern
  - pageMap maps navigation IDs to page components
  - ActivePage is resolved from pageMap and rendered inside the main content area
- Layout integration
  - Sidebar and main content are laid out with responsive margins and a top glow effect

```mermaid
sequenceDiagram
participant A as "App"
participant PM as "pageMap"
participant P as "Page Component"
A->>A : setState(activePage=id)
A->>PM : lookup component by id
PM-->>A : Component
A->>P : Render ActivePage
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

**Section sources**
- [App.tsx:18-75](file://src/App.tsx#L18-L75)

### Progress Tracking Integration
- Provider and hook
  - ProgressProvider initializes completion state and computes progress percentage
  - useProgress exposes completion toggling, checks, and progress percent
- Page layout integration
  - PageLayout consumes useProgress to render a “mark complete” control bound to the page’s id
- Sidebar integration
  - Sidebar receives isCompleted and displays completion indicators for each item

```mermaid
graph LR
PROV["ProgressProvider"] --> |completedPages, progressPercent| UI["Sidebar + PageLayout"]
UI --> |"togglePage(id)"| PROV
```

**Diagram sources**
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

**Section sources**
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

### Page Components and Rendering
- Each page component is a standalone React component that receives its id via PageLayout
- PageLayout handles hero images, subtitles, and the completion toggle
- Examples of page components include OverviewPage, ArchitecturePage, TextGenerationPage, SFTPage, RLHFPage, MetricsPage, and BenchmarksPage

```mermaid
classDiagram
class PageLayout {
+string id
+string title
+string subtitle
+ReactNode children
+string heroImage
}
class OverviewPage
class ArchitecturePage
class TextGenerationPage
class SFTPage
class RLHFPage
class MetricsPage
class BenchmarksPage
PageLayout <|-- OverviewPage
PageLayout <|-- ArchitecturePage
PageLayout <|-- TextGenerationPage
PageLayout <|-- SFTPage
PageLayout <|-- RLHFPage
PageLayout <|-- MetricsPage
PageLayout <|-- BenchmarksPage
```

**Diagram sources**
- [PageLayout.tsx:7-77](file://src/components/PageLayout.tsx#L7-L77)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)
- [SFTPage.tsx:1-148](file://src/pages/SFTPage.tsx#L1-L148)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)
- [MetricsPage.tsx:1-144](file://src/pages/MetricsPage.tsx#L1-L144)
- [BenchmarksPage.tsx:1-190](file://src/pages/BenchmarksPage.tsx#L1-L190)

**Section sources**
- [PageLayout.tsx:7-77](file://src/components/PageLayout.tsx#L7-L77)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)
- [SFTPage.tsx:1-148](file://src/pages/SFTPage.tsx#L1-L148)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)
- [MetricsPage.tsx:1-144](file://src/pages/MetricsPage.tsx#L1-L144)
- [BenchmarksPage.tsx:1-190](file://src/pages/BenchmarksPage.tsx#L1-L190)

## Dependency Analysis
- Navigation definition is consumed by Sidebar and used by ProgressProvider to initialize tracked pages
- Sidebar depends on ProgressProvider for completion state and on navigation definitions for structure
- App depends on Sidebar and pageMap for rendering
- Page components depend on PageLayout and useProgress for completion toggling

```mermaid
graph TD
NAV["navigation.ts"] --> SIDEBAR["Sidebar.tsx"]
NAV --> PROGRESS["progress.tsx"]
PROGRESS --> SIDEBAR
PROGRESS --> PAGELAYOUT["PageLayout.tsx"]
APP["App.tsx"] --> SIDEBAR
APP --> PAGEMAP["pageMap in App.tsx"]
PAGELAYOUT --> PAGECOMP["Page Components"]
PAGEMAP --> PAGECOMP
```

**Diagram sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [App.tsx:18-75](file://src/App.tsx#L18-L75)

**Section sources**
- [navigation.ts:18-97](file://src/lib/navigation.ts#L18-L97)
- [Sidebar.tsx:21-195](file://src/components/Sidebar.tsx#L21-L195)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [App.tsx:18-75](file://src/App.tsx#L18-L75)

## Performance Considerations
- Component factory pattern
  - Using a simple object map for page components avoids dynamic imports and keeps initial load predictable
  - Favor keeping page components lightweight and lazy-loading heavy assets within pages
- Rendering
  - Smooth scroll on navigation is inexpensive but avoid excessive re-renders by keeping page components pure and memoized where appropriate
- Progress tracking
  - Completion toggling uses a Set; ensure IDs remain stable and consistent across sessions to prevent unnecessary churn

## Troubleshooting Guide
- Symptom: Clicking a navigation item does nothing
  - Verify the clicked item has no children (leaf) or that the onNavigate prop is wired correctly
  - Confirm the item’s id exists in the pageMap
- Symptom: Active page does not highlight in Sidebar
  - Ensure activePage matches the item id and that the Sidebar receives the correct activePage prop
- Symptom: Progress indicator not updating
  - Confirm the page id passed to PageLayout matches the id used to toggle completion
  - Ensure ProgressProvider wraps the app and Sidebar
- Symptom: New page appears blank after navigation
  - Add an entry in pageMap mapping the new id to the page component
  - Ensure the page component is imported in App.tsx and exported properly

**Section sources**
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-50](file://src/lib/progress.tsx#L13-L50)

## Conclusion
The LLM Playground employs a straightforward, state-driven routing system:
- Navigation IDs define the structure and drive both UI and progress tracking
- A page map and component factory pattern enable dynamic page rendering
- Sidebar integrates navigation and progress, while App manages active page state and smooth scrolling
- Extending the system requires adding entries to the navigation tree, pageMap, and importing the new page component