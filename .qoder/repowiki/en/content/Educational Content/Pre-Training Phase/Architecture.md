# Architecture

<cite>
**Referenced Files in This Document**
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [utils.ts](file://src/lib/utils.ts)
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
- [index.html](file://index.html)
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
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document explains the Architecture educational page that teaches foundational neural network architectures enabling modern large language model (LLM) capabilities. It focuses on the Transformer architecture and attention mechanisms, documents interactive visualizations demonstrating self-attention computation, multi-head attention, and positional encoding, and outlines hands-on exercises for understanding model scaling, layer configurations, and computational efficiency. It also covers pedagogical approaches using animated diagrams to make complex mathematical operations accessible.

## Project Structure
The Architecture page is part of a modular React application with a shared layout, navigation, and progress tracking system. The page is organized into reusable components and follows a consistent design system using Tailwind CSS utilities.

```mermaid
graph TB
subgraph "Application Root"
APP["App.tsx"]
MAIN["main.tsx"]
HTML["index.html"]
end
subgraph "Routing and Layout"
NAV["navigation.ts"]
PROG["progress.tsx"]
SIDEBAR["Sidebar.tsx"]
PAGELAYOUT["PageLayout.tsx"]
end
subgraph "Pages"
ARCH["ArchitecturePage.tsx"]
end
subgraph "Utilities"
UTILS["utils.ts"]
end
HTML --> MAIN
MAIN --> APP
APP --> SIDEBAR
APP --> PAGELAYOUT
PAGELAYOUT --> ARCH
APP --> PROG
PROG --> NAV
SIDEBAR --> NAV
PAGELAYOUT --> UTILS
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [index.html:1-15](file://index.html#L1-L15)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Core Components
- ArchitecturePage: Renders the educational content, architecture explorer, and interactive attention visualization.
- PageLayout: Provides a consistent page container with hero image support, completion toggle, and progress integration.
- Sidebar: Implements navigation with collapsible groups, progress indicators, and completion badges.
- Progress system: Tracks completion state across pages and computes progress percentage.
- Utilities: Shared utility functions for class merging and responsive layouts.

Key responsibilities:
- ArchitecturePage orchestrates content sections and interactive components.
- PageLayout encapsulates page-level UI and completion tracking.
- Sidebar integrates with navigation and progress to guide learners.
- Progress system persists completion state and updates UI accordingly.

**Section sources**
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Architecture Overview
The Architecture page presents:
- Neural network foundations: embedding, attention, feed-forward, and normalization building blocks.
- Architecture explorer: selectable architectures (Transformer, GPT family, DeepSeek, Qwen, Gemma) with key innovations and references.
- Self-attention visualization: an interactive diagram demonstrating attention weights across tokens.

```mermaid
sequenceDiagram
participant User as "Learner"
participant Page as "ArchitecturePage"
participant Layout as "PageLayout"
participant Sidebar as "Sidebar"
participant Progress as "Progress System"
User->>Page : "Open Architecture page"
Page->>Layout : "Render with hero image and sections"
Layout->>Progress : "Check completion status"
Progress-->>Layout : "Completion state"
Layout-->>User : "Display completion toggle"
User->>Sidebar : "Navigate to other sections"
Sidebar->>Progress : "Update progress on completion"
Progress-->>Sidebar : "Updated progress percentage"
```

**Diagram sources**
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Detailed Component Analysis

### Architecture Explorer
The architecture explorer allows learners to select among several influential architectures and view their key innovations and associated papers. The selection state is managed locally and drives the active architecture display.

```mermaid
flowchart TD
Start(["Select Architecture"]) --> Choose["Click architecture button"]
Choose --> UpdateState["Update selected ID state"]
UpdateState --> FindActive["Find active architecture by ID"]
FindActive --> RenderDetails["Render description, features, and paper"]
RenderDetails --> End(["View Details"])
```

**Diagram sources**
- [ArchitecturePage.tsx:48-116](file://src/pages/ArchitecturePage.tsx#L48-L116)

**Section sources**
- [ArchitecturePage.tsx:5-46](file://src/pages/ArchitecturePage.tsx#L5-L46)
- [ArchitecturePage.tsx:48-116](file://src/pages/ArchitecturePage.tsx#L48-L116)

### Self-Attention Visualization
The interactive attention diagram demonstrates how each token attends to others. Learners can hover over a token to see attention weights across the sequence, with dynamic opacity reflecting relative weights.

```mermaid
sequenceDiagram
participant User as "Learner"
participant Diagram as "AttentionDiagram"
participant Tokens as "Token Nodes"
User->>Diagram : "Hover over a token"
Diagram->>Diagram : "Compute attention weights for hovered token"
Diagram->>Tokens : "Update opacity and labels for each token"
Tokens-->>User : "Visual feedback of attention distribution"
User->>Diagram : "Move mouse away"
Diagram->>Diagram : "Reset opacity and hide labels"
```

**Diagram sources**
- [ArchitecturePage.tsx:139-191](file://src/pages/ArchitecturePage.tsx#L139-L191)

**Section sources**
- [ArchitecturePage.tsx:118-191](file://src/pages/ArchitecturePage.tsx#L118-L191)

### Neural Network Foundations
The page introduces four foundational building blocks:
- Embedding: maps tokens to dense vector representations.
- Attention: enables each token to attend to all other tokens.
- Feed-Forward: applies independent two-layer MLP per position.
- Normalization: stabilizes training by normalizing activations.

These blocks form the basis for Transformer-style architectures and are presented as a grid of cards for quick scanning.

**Section sources**
- [ArchitecturePage.tsx:59-71](file://src/pages/ArchitecturePage.tsx#L59-L71)

### Page Layout and Completion Tracking
PageLayout provides:
- Hero image area with gradient overlay and title/subtitle.
- Completion toggle with visual feedback and glow effect.
- Consistent spacing and typography for readability.

Completion state is provided by the progress system and toggled via the layout’s button.

**Section sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

### Sidebar Navigation and Progress
Sidebar integrates:
- Collapsible navigation groups with icons and labels.
- Progress bar showing overall completion percentage.
- Completion badges for visited pages.
- Smooth navigation between pages.

Navigation items are defined centrally and rendered dynamically.

**Section sources**
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Dependency Analysis
The Architecture page depends on shared layout and utility components. The app routes to the active page using a page map, while the sidebar consumes navigation definitions and progress state.

```mermaid
graph LR
ARCH["ArchitecturePage.tsx"] --> PAGELAYOUT["PageLayout.tsx"]
ARCH --> UTILS["utils.ts"]
APP["App.tsx"] --> SIDEBAR["Sidebar.tsx"]
APP --> PROG["progress.tsx"]
APP --> ARCH
SIDEBAR --> NAV["navigation.ts"]
PROG --> NAV
```

**Diagram sources**
- [ArchitecturePage.tsx:1-4](file://src/pages/ArchitecturePage.tsx#L1-L4)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [ArchitecturePage.tsx:1-4](file://src/pages/ArchitecturePage.tsx#L1-L4)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Performance Considerations
- Interactive rendering: The attention diagram uses lightweight state updates and CSS opacity transitions to minimize reflows during hover interactions.
- Conditional rendering: The active architecture panel animates fade-in transitions to reduce layout shifts.
- Utility composition: The class merging utility ensures minimal CSS overhead by combining Tailwind classes efficiently.
- Navigation efficiency: Centralized navigation definitions and progress computations avoid redundant calculations across components.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing hero image: Ensure the hero image path exists and is accessible. The layout expects a valid image URL.
- Completion toggle not updating: Verify the progress provider wraps the application and that the page ID matches the navigation definition.
- Sidebar collapse anomalies: Confirm the sidebar state is controlled by the parent component and that the toggle handler updates the collapsed flag.
- Hover effects not appearing: Check that the attention weights are defined for all tokens and that the hover state is reset on mouse leave.

**Section sources**
- [PageLayout.tsx:22-41](file://src/components/PageLayout.tsx#L22-L41)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [Sidebar.tsx:46-51](file://src/components/Sidebar.tsx#L46-L51)
- [ArchitecturePage.tsx:139-191](file://src/pages/ArchitecturePage.tsx#L139-L191)

## Conclusion
The Architecture educational page provides a structured, interactive foundation for understanding LLM architectures. Through the architecture explorer and attention visualization, learners can grasp core concepts like self-attention, multi-head attention, and positional encoding. The integrated progress tracking and navigation enhance the learning experience, while the modular component design supports future extensions for additional visualizations and exercises.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Pedagogical Approach
- Animated diagrams: Use hover-driven attention distributions to illustrate attention weights dynamically.
- Layered explanations: Present foundational building blocks before advancing to complex architectures.
- Hands-on exploration: Allow learners to switch between architectures and observe differences in key innovations.
- Practical insights: Include references to seminal papers and real-world implementations to ground theory in practice.

[No sources needed since this section provides general guidance]

### Example Exercises and Activities
- Model scaling exercise: Compare parameter counts and compute budgets across architectures and derive trade-offs.
- Layer configuration challenge: Adjust hidden dimensions, feed-forward sizes, and residual connections to observe training stability.
- Computational efficiency lab: Explore attention variants (e.g., grouped-query attention) and measure throughput differences.
- Training stability investigation: Experiment with normalization and activation choices to improve convergence.

[No sources needed since this section provides general guidance]