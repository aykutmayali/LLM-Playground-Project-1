# UI Components

<cite>
**Referenced Files in This Document**
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [App.tsx](file://src/App.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [tailwind.config.ts](file://tailwind.config.ts)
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
8. [Accessibility and Responsive Design](#accessibility-and-responsive-design)
9. [Extending the Component Library](#extending-the-component-library)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
This document describes the UI component system used in the LLM Playground application. It focuses on reusable UI primitives (Button and Card), the Sidebar navigation and progress system, the standardized PageLayout content wrapper, and the utility functions that support styling and behavior. It also provides guidelines for extending the component library while maintaining consistency, along with accessibility and responsive design considerations.

## Project Structure
The UI system is organized around:
- Primitive UI components under src/components/ui
- Layout and navigation components under src/components
- Shared utilities under src/lib
- Example pages under src/pages
- Global styling and animations via Tailwind CSS

```mermaid
graph TB
subgraph "Components"
UI_Button["ui/button.tsx"]
UI_Card["ui/card.tsx"]
Comp_Sidebar["Sidebar.tsx"]
Comp_PageLayout["PageLayout.tsx"]
end
subgraph "Lib"
Lib_Utils["lib/utils.ts"]
Lib_Nav["lib/navigation.ts"]
Lib_Progress["lib/progress.tsx"]
end
subgraph "Pages"
Page_Overview["pages/OverviewPage.tsx"]
Page_DataCollection["pages/DataCollectionPage.tsx"]
Page_Architecture["pages/ArchitecturePage.tsx"]
end
App["App.tsx"]
App --> Comp_Sidebar
App --> Comp_PageLayout
App --> Page_Overview
App --> Page_DataCollection
App --> Page_Architecture
Comp_Sidebar --> Lib_Nav
Comp_Sidebar --> Lib_Progress
Comp_PageLayout --> Lib_Progress
UI_Button --> Lib_Utils
UI_Card --> Lib_Utils
Comp_Sidebar --> Lib_Utils
Comp_PageLayout --> Lib_Utils
Page_Overview --> Comp_PageLayout
Page_DataCollection --> Comp_PageLayout
Page_Architecture --> Comp_PageLayout
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [utils.ts:1-7](file://src/lib/utils.ts#L1-L7)
- [navigation.ts:18-67](file://src/lib/navigation.ts#L18-L67)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)

**Section sources**
- [package.json:11-19](file://package.json#L11-L19)
- [tailwind.config.ts:18-111](file://tailwind.config.ts#L18-L111)

## Core Components
This section documents the primitive UI components and their props, variants, and composition patterns.

- Button
  - Purpose: A versatile button primitive with variant and size variants, focus-visible styles, and forwardRef support.
  - Props: Inherits standard button attributes plus variant and size from the variant factory, plus asChild for composing with other elements.
  - Variants: default, destructive, outline, secondary, ghost, link.
  - Sizes: default, sm, lg, icon.
  - Composition: Uses class merging utility for consistent styling.

- Card
  - Purpose: A flexible card container with header, footer, title, description, and content subcomponents.
  - Props: Standard HTML div attributes for each subcomponent; uses class merging utility.
  - Composition: Composed as a group of related subcomponents for consistent spacing and typography.

**Section sources**
- [button.tsx:34-53](file://src/components/ui/button.tsx#L34-L53)
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Architecture Overview
The UI architecture centers on a shared progress state provider, a navigation-driven sidebar, and a standardized page layout with completion toggles. The App orchestrates routing and layout, delegating navigation and progress to the Sidebar and PageLayout respectively.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App.tsx"
participant Sidebar as "Sidebar.tsx"
participant Progress as "progress.tsx"
participant Page as "PageLayout.tsx"
participant Utils as "utils.ts"
User->>App : "Open app"
App->>Progress : "Wrap children with ProgressProvider"
App->>Sidebar : "Render with activePage, onNavigate, collapsed, onToggleCollapse"
Sidebar->>Progress : "useProgress()"
Sidebar->>Utils : "cn(...) for class merging"
User->>Sidebar : "Click nav item"
Sidebar->>App : "onNavigate(id)"
App->>App : "setActivePage(id)"
App->>Page : "Render PageLayout(id, title, subtitle, children)"
Page->>Progress : "useProgress()"
Page->>Utils : "cn(...) for class merging"
User->>Page : "Click Mark Complete"
Page->>Progress : "togglePage(id)"
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Detailed Component Analysis

### Button Component
- Implementation pattern: Uses a variant factory to define consistent styles for variants and sizes, merged with incoming className via a class merging utility.
- Props interface: Extends button HTML attributes and variant props, with an optional asChild flag for composition.
- Accessibility: Inherits focus-visible styles for keyboard navigation and maintains disabled state styling.
- Composition: Can be composed with other components using asChild to render as a different element while preserving styles.

```mermaid
classDiagram
class Button {
+ButtonProps props
+forwardRef<HTMLButtonElement, ButtonProps>()
+variant : "default|destructive|outline|secondary|ghost|link"
+size : "default|sm|lg|icon"
}
class Utils {
+cn(...inputs) string
}
Button --> Utils : "uses cn() for class merging"
```

**Diagram sources**
- [button.tsx:34-53](file://src/components/ui/button.tsx#L34-L53)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [button.tsx:5-32](file://src/components/ui/button.tsx#L5-L32)
- [button.tsx:34-53](file://src/components/ui/button.tsx#L34-L53)

### Card Component
- Implementation pattern: Provides a set of subcomponents (Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter) that share consistent spacing and typography.
- Props interface: Each subcomponent accepts standard HTML attributes for its element type.
- Composition: Encourages structured content grouping with consistent paddings and typography.

```mermaid
classDiagram
class Card {
+HTMLAttributes<HTMLDivElement>
}
class CardHeader {
+HTMLAttributes<HTMLDivElement>
}
class CardTitle {
+HTMLAttributes<HTMLHeadingElement>
}
class CardDescription {
+HTMLAttributes<HTMLParagraphElement>
}
class CardContent {
+HTMLAttributes<HTMLDivElement>
}
class CardFooter {
+HTMLAttributes<HTMLDivElement>
}
Card --> CardHeader : "composes"
Card --> CardTitle : "composes"
Card --> CardDescription : "composes"
Card --> CardContent : "composes"
Card --> CardFooter : "composes"
```

**Diagram sources**
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)

### Sidebar Component
- Responsibilities:
  - Renders a collapsible sidebar with branding and a toggle button.
  - Displays a progress bar indicating overall completion percentage.
  - Renders hierarchical navigation items with completion indicators and expand/collapse behavior.
  - Handles navigation callbacks and updates active page state.
- Props:
  - activePage: currently selected page identifier.
  - onNavigate: callback invoked with a page id when a navigation item is clicked.
  - collapsed: boolean controlling sidebar width and content visibility.
  - onToggleCollapse: callback to toggle collapsed state.
- Interaction handling:
  - Collapsible header with brand and toggle button.
  - Progress bar with percentage and animated width.
  - Expandable groups with chevron indicators; leaf nodes trigger navigation.
  - Completion badges for completed pages.
- Styling:
  - Uses class merging utility for consistent class composition.
  - Responsive width transitions and hover/focus states.

```mermaid
flowchart TD
Start(["Sidebar render"]) --> Header["Render header with brand and collapse toggle"]
Header --> Progress["Render progress bar with percentage"]
Progress --> Nav["Render navigation items"]
Nav --> ItemClick{"Item has children?"}
ItemClick --> |No| Navigate["Invoke onNavigate(id)"]
ItemClick --> |Yes| ToggleExpand["Toggle expanded state"]
Navigate --> End(["Done"])
ToggleExpand --> End
```

**Diagram sources**
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)

**Section sources**
- [Sidebar.tsx:14-88](file://src/components/Sidebar.tsx#L14-L88)
- [Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)

### PageLayout Component
- Responsibilities:
  - Provides a standardized page wrapper with optional hero image and title/subtitle.
  - Offers a completion toggle that marks the current page as complete/incomplete.
  - Exposes helper components: SectionCard, InfoGrid, and CodeBlock for consistent content presentation.
- Props:
  - id: unique page identifier used for progress tracking.
  - title: page title.
  - subtitle: optional page subtitle.
  - children: page content.
  - heroImage: optional hero image path.
- Behavior:
  - Uses progress context to determine completion state and to toggle completion.
  - Completion toggle switches between outline and default variants and applies a glow effect when complete.
- Helper components:
  - SectionCard: wraps content in a bordered card with optional title.
  - InfoGrid: renders a responsive grid of labeled values with optional color.
  - CodeBlock: displays code with language header and scrollable content area.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "PageLayout.tsx"
participant Progress as "progress.tsx"
participant Utils as "utils.ts"
Page->>Progress : "useProgress()"
Progress-->>Page : "isCompleted(id), togglePage(id), progressPercent"
User->>Page : "Click Mark Complete"
Page->>Progress : "togglePage(id)"
Progress-->>Page : "Updated completion state"
Page->>Utils : "cn(...) for class merging"
Page-->>User : "Render updated completion state"
```

**Diagram sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [PageLayout.tsx:7-13](file://src/components/PageLayout.tsx#L7-L13)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [PageLayout.tsx:79-94](file://src/components/PageLayout.tsx#L79-L94)
- [PageLayout.tsx:96-110](file://src/components/PageLayout.tsx#L96-L110)
- [PageLayout.tsx:112-124](file://src/components/PageLayout.tsx#L112-L124)

### Utility Functions and Helpers
- cn: A class merging utility combining clsx and tailwind-merge to prevent conflicting classes and reduce bundle size.
- Navigation: Defines NavItem interface and navigation tree used by Sidebar. Provides helpers to enumerate page ids and resolve labels.
- Progress: Implements a context provider for completion tracking, exposing togglePage, isCompleted, and progressPercent.

```mermaid
graph LR
Utils["utils.ts: cn(...)"] --> Button["button.tsx"]
Utils --> Card["card.tsx"]
Utils --> Sidebar["Sidebar.tsx"]
Utils --> PageLayout["PageLayout.tsx"]
Nav["navigation.ts: NavItem, navigation, helpers"] --> Sidebar
Progress["progress.tsx: ProgressProvider, useProgress"] --> Sidebar
Progress --> PageLayout
```

**Diagram sources**
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [button.tsx:3](file://src/components/ui/button.tsx#L3)
- [card.tsx:2](file://src/components/ui/card.tsx#L2)
- [Sidebar.tsx:2](file://src/components/Sidebar.tsx#L2)
- [PageLayout.tsx:2](file://src/components/PageLayout.tsx#L2)
- [navigation.ts:18-67](file://src/lib/navigation.ts#L18-L67)
- [progress.tsx:13-49](file://src/lib/progress.tsx#L13-L49)

**Section sources**
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [navigation.ts:18-93](file://src/lib/navigation.ts#L18-L93)
- [progress.tsx:4-49](file://src/lib/progress.tsx#L4-L49)

## Dependency Analysis
- Component dependencies:
  - Sidebar depends on navigation.ts for the navigation tree and progress.tsx for completion state.
  - PageLayout depends on progress.tsx for completion state and on utils.ts for class merging.
  - Button and Card depend on utils.ts for class merging.
- External dependencies:
  - class-variance-authority for variant factories.
  - lucide-react for icons.
  - Tailwind CSS and tailwind-merge for styling.

```mermaid
graph TB
Sidebar["Sidebar.tsx"] --> Nav["navigation.ts"]
Sidebar --> Progress["progress.tsx"]
Sidebar --> Utils["utils.ts"]
PageLayout["PageLayout.tsx"] --> Progress
PageLayout --> Utils
Button["button.tsx"] --> Utils
Card["card.tsx"] --> Utils
App["App.tsx"] --> Sidebar
App --> PageLayout
```

**Diagram sources**
- [Sidebar.tsx:2-4](file://src/components/Sidebar.tsx#L2-L4)
- [PageLayout.tsx:2-5](file://src/components/PageLayout.tsx#L2-L5)
- [button.tsx:2-3](file://src/components/ui/button.tsx#L2-L3)
- [card.tsx:2](file://src/components/ui/card.tsx#L2)
- [App.tsx:3-6](file://src/App.tsx#L3-L6)

**Section sources**
- [package.json:11-19](file://package.json#L11-L19)

## Performance Considerations
- Class merging: Using cn reduces redundant classes and minimizes Tailwind output.
- Context usage: ProgressProvider is used at the root, avoiding unnecessary re-renders by keeping state close to the UI boundary.
- Animations: Tailwind animations are used sparingly; ensure only necessary animations are applied to avoid layout thrashing.
- Image lazy loading: Hero images use lazy loading to improve initial load performance.

[No sources needed since this section provides general guidance]

## Accessibility and Responsive Design
- Accessibility:
  - Focus-visible styles on Button ensure keyboard navigation is clearly indicated.
  - Semantic HTML: Card components use appropriate headings and paragraphs.
  - Icons: Icons are used for visual cues; ensure meaningful aria-labels where needed.
- Responsive design:
  - Tailwind breakpoints are used across components (e.g., md:, lg:).
  - Grid layouts adapt to screen sizes (e.g., sm:grid-cols-2, lg:grid-cols-3).
  - Sidebar collapses to icons-only mode on small widths, preserving usability.

**Section sources**
- [button.tsx:5-6](file://src/components/ui/button.tsx#L5-L6)
- [PageLayout.tsx:96-110](file://src/components/PageLayout.tsx#L96-L110)
- [tailwind.config.ts:18-111](file://tailwind.config.ts#L18-L111)

## Extending the Component Library
Guidelines for adding new components while maintaining consistency:
- Use the class merging utility (cn) for all components to ensure consistent styling.
- Prefer variant factories for buttons and similar components to keep variants centralized.
- Follow the forwardRef pattern for components that need to expose refs.
- Use semantic HTML and ensure keyboard accessibility.
- Leverage Tailwind utilities for responsive behavior and consistent spacing.
- Keep component props minimal and focused; compose components rather than duplicating logic.

Examples of usage patterns and customization options:
- Button variants and sizes: Use variant and size props to switch styles; pass additional className to customize appearance.
- Card composition: Use CardHeader, CardTitle, CardDescription, CardContent, and CardFooter to structure content consistently.
- Sidebar navigation: Add new NavItem entries to the navigation tree; ensure icons are imported and used via NavItem.icon.
- PageLayout helpers: Use SectionCard for content sections, InfoGrid for data summaries, and CodeBlock for code snippets.

**Section sources**
- [button.tsx:34-53](file://src/components/ui/button.tsx#L34-L53)
- [card.tsx:4-78](file://src/components/ui/card.tsx#L4-L78)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:79-124](file://src/components/PageLayout.tsx#L79-L124)

## Troubleshooting Guide
Common issues and resolutions:
- useProgress must be used within ProgressProvider: Ensure the app is wrapped with ProgressProvider at the root level.
- Missing className merging: Verify cn is used for all components to avoid conflicting Tailwind classes.
- Navigation not updating: Confirm onNavigate is passed to Sidebar and that setActivePage is called in App.
- Completion state not persisting: Ensure togglePage is invoked from PageLayout’s completion toggle and that progress context is initialized.

**Section sources**
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [PageLayout.tsx:59-73](file://src/components/PageLayout.tsx#L59-L73)

## Conclusion
The LLM Playground’s UI component system emphasizes consistency, composability, and accessibility. Primitive components like Button and Card provide a solid foundation, while Sidebar and PageLayout deliver cohesive navigation and content structure. Utilities and context providers ensure predictable behavior and easy extension. Following the guidelines herein will help maintain design consistency and improve the developer experience as the component library grows.