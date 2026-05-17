# Card Component

<cite>
**Referenced Files in This Document**
- [card.tsx](file://src/components/ui/card.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [BenchmarksPage.tsx](file://src/pages/BenchmarksPage.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [DataCleaningPage.tsx](file://src/pages/DataCleaningPage.tsx)
- [HumanEvalPage.tsx](file://src/pages/HumanEvalPage.tsx)
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [tailwind.config.ts](file://tailwind.config.ts)
- [index.css](file://src/index.css)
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
10. [Appendices](#appendices)

## Introduction
This document describes the Card component system used throughout the LLM Playground. It explains the default Card primitive, the SectionCard wrapper, and related specialized card-like patterns used for content sections, feature displays, and interactive elements. It also documents the prop interfaces, styling patterns, responsive behavior, accessibility considerations, and guidelines for extending the system.

## Project Structure
The Card system is centered around a small set of UI primitives and page layouts:
- Default Card primitive: a flexible container with header, title, description, content, and footer slots.
- SectionCard: a page-level wrapper that groups related content under a section title.
- Specialized cards: lightweight containers used for feature displays, lists, and data visualization within pages.

```mermaid
graph TB
subgraph "UI Primitives"
Card["Card<br/>Header/Title/Description/Content/Footer"]
Button["Button"]
end
subgraph "Page Layout"
PageLayout["PageLayout<br/>SectionCard"]
end
subgraph "Pages"
Overview["OverviewPage"]
Architecture["ArchitecturePage"]
Benchmarks["BenchmarksPage"]
DataCollection["DataCollectionPage"]
DataCleaning["DataCleaningPage"]
HumanEval["HumanEvalPage"]
Metrics["MetricsPage"]
end
Card --> PageLayout
Button --> PageLayout
PageLayout --> Overview
PageLayout --> Architecture
PageLayout --> Benchmarks
PageLayout --> DataCollection
PageLayout --> DataCleaning
PageLayout --> HumanEval
PageLayout --> Metrics
```

**Diagram sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [PageLayout.tsx:78-94](file://src/components/PageLayout.tsx#L78-L94)
- [OverviewPage.tsx:1-125](file://src/pages/OverviewPage.tsx#L1-L125)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [BenchmarksPage.tsx:1-190](file://src/pages/BenchmarksPage.tsx#L1-L190)
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [DataCleaningPage.tsx:1-131](file://src/pages/DataCleaningPage.tsx#L1-L131)
- [HumanEvalPage.tsx:1-144](file://src/pages/HumanEvalPage.tsx#L1-L144)
- [MetricsPage.tsx:1-144](file://src/pages/MetricsPage.tsx#L1-L144)

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [PageLayout.tsx:78-94](file://src/components/PageLayout.tsx#L78-L94)

## Core Components
- Card: A generic container with rounded corners, border, and subtle shadow. Intended to wrap content sections and group related elements. Supports a ref-forwarding pattern and accepts arbitrary HTML attributes.
- CardHeader: A vertical stack container for section headers with tight spacing.
- CardTitle: A heading element with consistent typography sizing and weight.
- CardDescription: A muted paragraph for concise explanatory text.
- CardContent: A padded area for main content inside a card.
- CardFooter: A horizontal stack container for actions or supplementary controls.

Usage patterns:
- Default Card is used for focused content blocks, often paired with CardHeader/CardTitle/CardDescription/CardContent/CardFooter.
- SectionCard is used at the page level to group related educational content under a section title.

Styling patterns:
- Consistent use of rounded corners, border, and card background via Tailwind tokens.
- Typography hierarchy via semantic heading sizes and muted foreground colors.
- Utility classes for spacing and alignment.

Accessibility:
- Semantic headings and paragraphs improve screen reader navigation.
- Interactive elements inside cards should maintain sufficient color contrast against card backgrounds.

Responsive behavior:
- Cards adapt to different viewport widths using grid layouts and padding utilities.
- Hover states and transitions are used to indicate interactivity without relying solely on color.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [PageLayout.tsx:78-94](file://src/components/PageLayout.tsx#L78-L94)

## Architecture Overview
The Card system integrates with the page layout and theme to deliver a cohesive design language. The default Card primitive provides a reusable foundation, while SectionCard offers a higher-level grouping for page sections. Specialized cards appear within pages to display data, features, and interactive elements.

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant PL as "PageLayout"
participant SC as "SectionCard"
participant Card as "Card"
participant Theme as "Tailwind Theme"
Page->>PL : Render with props (id, title, subtitle, heroImage)
PL->>SC : Render SectionCard(title, children)
SC->>Card : Wrap content in Card (optional)
Card->>Theme : Apply card/background/border tokens
Theme-->>Card : Resolved styles (rounded, shadow, colors)
Card-->>SC : Rendered card content
SC-->>PL : SectionCard rendered
PL-->>Page : Page content assembled
```

**Diagram sources**
- [PageLayout.tsx:15-94](file://src/components/PageLayout.tsx#L15-L94)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [tailwind.config.ts:18-66](file://tailwind.config.ts#L18-L66)
- [index.css:11-62](file://src/index.css#L11-L62)

## Detailed Component Analysis

### Default Card Primitive
The default Card primitive exposes a set of subcomponents that compose a cohesive card layout. Each subcomponent is a forwardRef component that merges incoming className with default styling and forwards all other props to the underlying DOM element.

```mermaid
classDiagram
class Card {
+forwardRef<HTMLDivElement>()
+className : string
+HTMLAttributes<HTMLDivElement>
}
class CardHeader {
+forwardRef<HTMLDivElement>()
+className : string
+HTMLAttributes<HTMLDivElement>
}
class CardTitle {
+forwardRef<HTMLHeadingElement>()
+className : string
+HTMLAttributes<HTMLHeadingElement>
}
class CardDescription {
+forwardRef<HTMLParagraphElement>()
+className : string
+HTMLAttributes<HTMLParagraphElement>
}
class CardContent {
+forwardRef<HTMLDivElement>()
+className : string
+HTMLAttributes<HTMLDivElement>
}
class CardFooter {
+forwardRef<HTMLDivElement>()
+className : string
+HTMLAttributes<HTMLDivElement>
}
Card --> CardHeader : "contains"
Card --> CardTitle : "contains"
Card --> CardDescription : "contains"
Card --> CardContent : "contains"
Card --> CardFooter : "contains"
```

**Diagram sources**
- [card.tsx:4-76](file://src/components/ui/card.tsx#L4-L76)

Implementation highlights:
- Uses a utility function to merge class names safely.
- Applies consistent border, background, and shadow tokens.
- Provides semantic headings and muted text for descriptions.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)

### SectionCard Wrapper
SectionCard is a page-level convenience component that wraps content in a bordered, padded container with an optional title. It is used extensively across pages to organize educational content.

```mermaid
flowchart TD
Start(["Render SectionCard"]) --> HasTitle{"Has title?"}
HasTitle --> |Yes| AddTitle["Render title with font and spacing"]
HasTitle --> |No| SkipTitle["Skip title"]
AddTitle --> RenderChildren["Render children"]
SkipTitle --> RenderChildren
RenderChildren --> End(["Return SectionCard"])
```

**Diagram sources**
- [PageLayout.tsx:78-94](file://src/components/PageLayout.tsx#L78-L94)

Usage examples:
- OverviewPage uses SectionCard to group concept explanations and feature grids.
- ArchitecturePage uses SectionCard to separate foundational concepts, architecture exploration, and interactive diagrams.
- BenchmarksPage uses SectionCard to present benchmark categories and leaderboards.

**Section sources**
- [PageLayout.tsx:78-94](file://src/components/PageLayout.tsx#L78-L94)
- [OverviewPage.tsx:11-85](file://src/pages/OverviewPage.tsx#L11-L85)
- [ArchitecturePage.tsx:58-125](file://src/pages/ArchitecturePage.tsx#L58-L125)
- [BenchmarksPage.tsx:73-139](file://src/pages/BenchmarksPage.tsx#L73-L139)

### Specialized Card Patterns
Beyond the default Card primitive, pages define lightweight card-like components for specific content types. These are not exported from the UI module but are part of the overall card ecosystem.

Patterns observed:
- Feature cards: small, bordered containers with title and description for feature highlights.
- Data cards: containers for metrics, lists, and tabular data with hover states and transitions.
- Code blocks: monospace containers with language headers and scrollable content areas.

Examples:
- StatCard, PipelineStep, ConceptCard in OverviewPage.
- BuildingBlock, AttentionDiagram in ArchitecturePage.
- CategoryCard, MethodCard, TechniqueCard in DataCollectionPage and DataCleaningPage.
- MetricCard, LimitationCard in MetricsPage.
- MethodCard, ChallengeCard in HumanEvalPage.

```mermaid
graph LR
subgraph "OverviewPage"
OC1["StatCard"]
OC2["PipelineStep"]
OC3["ConceptCard"]
end
subgraph "ArchitecturePage"
OA1["BuildingBlock"]
OA2["AttentionDiagram"]
end
subgraph "DataCollectionPage"
OD1["MethodCard"]
end
subgraph "DataCleaningPage"
OE1["CleaningMetric"]
OE2["DatasetCard"]
OE3["TechniqueCard"]
end
subgraph "MetricsPage"
OM1["MetricCard"]
OM2["LimitationCard"]
end
subgraph "HumanEvalPage"
OH1["MethodCard"]
OH2["ChallengeCard"]
end
OC1 --- OC2 --- OC3
OA1 --- OA2
OD1
OE1 --- OE2 --- OE3
OM1 --- OM2
OH1 --- OH2
```

**Diagram sources**
- [OverviewPage.tsx:90-124](file://src/pages/OverviewPage.tsx#L90-L124)
- [ArchitecturePage.tsx:130-191](file://src/pages/ArchitecturePage.tsx#L130-L191)
- [DataCollectionPage.tsx:91-105](file://src/pages/DataCollectionPage.tsx#L91-L105)
- [DataCleaningPage.tsx:74-130](file://src/pages/DataCleaningPage.tsx#L74-L130)
- [MetricsPage.tsx:104-143](file://src/pages/MetricsPage.tsx#L104-L143)
- [HumanEvalPage.tsx:127-143](file://src/pages/HumanEvalPage.tsx#L127-L143)

**Section sources**
- [OverviewPage.tsx:90-124](file://src/pages/OverviewPage.tsx#L90-L124)
- [ArchitecturePage.tsx:130-191](file://src/pages/ArchitecturePage.tsx#L130-L191)
- [DataCollectionPage.tsx:91-105](file://src/pages/DataCollectionPage.tsx#L91-L105)
- [DataCleaningPage.tsx:74-130](file://src/pages/DataCleaningPage.tsx#L74-L130)
- [MetricsPage.tsx:104-143](file://src/pages/MetricsPage.tsx#L104-L143)
- [HumanEvalPage.tsx:127-143](file://src/pages/HumanEvalPage.tsx#L127-L143)

### Prop Interfaces and Styling Patterns
Default Card subcomponents accept standard HTML attributes and merge them with default classes. This ensures consistent styling while allowing customization.

- Card: Accepts HTMLDivElement attributes; applies rounded borders, card background, and subtle shadow.
- CardHeader: Vertical stack with tight spacing and padding.
- CardTitle: Heading with consistent typography sizing and weight.
- CardDescription: Muted paragraph for concise text.
- CardContent: Standard padding with top margin reset for nested content.
- CardFooter: Horizontal stack with top margin reset.

Styling tokens and theme integration:
- Tailwind theme defines card and background tokens; Card uses these to maintain consistent appearance across modes.
- Utility classes provide spacing, rounded corners, and hover transitions.
- Gradient tokens and shadows are used for accents and elevated surfaces.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [tailwind.config.ts:18-66](file://tailwind.config.ts#L18-L66)
- [index.css:11-62](file://src/index.css#L11-L62)

### Responsive Design Considerations
Cards adapt responsively through:
- Grid layouts that reflow content at different breakpoints.
- Padding and spacing utilities that scale with viewport size.
- Hover and transition utilities that enhance interactivity without breaking layout.

Examples:
- OverviewPage uses responsive grids for stats and concepts.
- ArchitecturePage uses responsive grids for building blocks and feature lists.
- BenchmarksPage uses responsive tables and bars with percentage-based widths.

**Section sources**
- [OverviewPage.tsx:18-84](file://src/pages/OverviewPage.tsx#L18-L84)
- [ArchitecturePage.tsx:65-115](file://src/pages/ArchitecturePage.tsx#L65-L115)
- [BenchmarksPage.tsx:107-137](file://src/pages/BenchmarksPage.tsx#L107-L137)

### Accessibility Features
- Semantic headings and paragraphs improve navigation for assistive technologies.
- Color contrast is maintained against card backgrounds using theme tokens.
- Interactive elements inside cards (buttons, links) should preserve focus states and keyboard navigation.

Integration with Button:
- Buttons inside cards use the Button component with variant and size props for consistent affordances.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [button.tsx:34-53](file://src/components/ui/button.tsx#L34-L53)

## Dependency Analysis
The Card system depends on shared utilities and theme tokens. The utility function merges class names safely, and Tailwind theme tokens define the visual language.

```mermaid
graph TB
Utils["utils.ts"]
Card["card.tsx"]
Theme["tailwind.config.ts"]
CSS["index.css"]
Utils --> Card
Theme --> Card
CSS --> Card
```

**Diagram sources**
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [card.tsx:2](file://src/components/ui/card.tsx#L2)
- [tailwind.config.ts:18-66](file://tailwind.config.ts#L18-L66)
- [index.css:11-62](file://src/index.css#L11-L62)

**Section sources**
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [tailwind.config.ts:18-66](file://tailwind.config.ts#L18-L66)
- [index.css:11-62](file://src/index.css#L11-L62)

## Performance Considerations
- Prefer composition over duplication: use Card subcomponents to avoid repeating styles.
- Keep hover effects subtle and performant; leverage hardware-accelerated properties where possible.
- Use responsive utilities judiciously to minimize layout thrashing on small screens.

## Troubleshooting Guide
Common issues and resolutions:
- Incorrect nesting: Ensure CardTitle and CardDescription are placed inside CardHeader or CardContent as appropriate.
- Overlapping styles: Use the utility function to merge classes and avoid conflicting Tailwind directives.
- Contrast problems: Verify that text remains readable against card backgrounds using theme tokens.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Conclusion
The Card component system provides a consistent, accessible, and extensible foundation for content presentation across the LLM Playground. By combining the default Card primitive with the SectionCard wrapper and lightweight specialized patterns, the system supports clear information hierarchy, responsive layouts, and a cohesive design language.

## Appendices

### Extending Card Variants and Customizing Appearance
Guidelines for extending the system:
- Variant patterns: Introduce new variants by adding additional class combinations or wrappers similar to SectionCard.
- Theming: Extend theme tokens to support new color roles or gradients for specialized content types.
- Composition: Encapsulate frequently used patterns into dedicated components (e.g., StatCard, MethodCard) to keep pages clean and maintainable.
- Accessibility: Ensure any new variants preserve semantic structure and color contrast.

**Section sources**
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [tailwind.config.ts:18-66](file://tailwind.config.ts#L18-L66)
- [index.css:11-62](file://src/index.css#L11-L62)