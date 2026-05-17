# Page Layout System

<cite>
**Referenced Files in This Document**
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [App.tsx](file://src/App.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [index.css](file://src/index.css)
- [tailwind.config.ts](file://src/tailwind.config.ts)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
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
8. [Accessibility Features](#accessibility-features)
9. [Responsive Design Implementation](#responsive-design-implementation)
10. [Usage Examples Across Educational Modules](#usage-examples-across-educational-modules)
11. [Customization Options](#customization-options)
12. [Troubleshooting Guide](#troubleshooting-guide)
13. [Conclusion](#conclusion)

## Introduction
The Page Layout system serves as the standardized content wrapper for the LLM Playground's educational modules. It provides a consistent structure for presenting learning content while integrating seamlessly with the application's progress tracking, navigation, and UI primitive ecosystem. The system ensures visual coherence across diverse educational topics—from foundational concepts to advanced technical implementations—while supporting interactive elements and completion tracking.

## Project Structure
The Page Layout system is organized around three primary layers:
- Layout Container: Provides the main structural framework and completion tracking
- Composition Utilities: Offers reusable components for content organization
- Integration Layer: Connects with navigation, progress tracking, and UI primitives

```mermaid
graph TB
subgraph "Application Shell"
App[App.tsx]
Sidebar[Sidebar.tsx]
end
subgraph "Layout System"
PageLayout[PageLayout.tsx]
SectionCard[SectionCard]
InfoGrid[InfoGrid]
CodeBlock[CodeBlock]
end
subgraph "UI Primitives"
Button[Button]
Card[Card]
end
subgraph "State Management"
Progress[Progress Provider]
Navigation[Navigation]
end
App --> Sidebar
App --> PageLayout
PageLayout --> SectionCard
PageLayout --> InfoGrid
PageLayout --> CodeBlock
SectionCard --> Card
PageLayout --> Button
App --> Progress
Sidebar --> Progress
App --> Navigation
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:7-13](file://src/components/PageLayout.tsx#L7-L13)

## Core Components
The Page Layout system consists of four primary components that work together to create a cohesive educational experience:

### Main Layout Container
The PageLayout component serves as the primary content wrapper, managing:
- Hero section with optional image overlay
- Title and subtitle presentation
- Interactive completion tracking
- Responsive content spacing

### Composition Utilities
Supporting components that enable flexible content organization:
- SectionCard: Enhanced card component with title support
- InfoGrid: Responsive grid for displaying structured information
- CodeBlock: Syntax-highlighted code display with language identification

### Integration Layer
The system integrates with external systems through:
- Progress tracking via useProgress hook
- Navigation mapping through page IDs
- UI primitive composition with Button and Card components

**Section sources**
- [PageLayout.tsx:15-124](file://src/components/PageLayout.tsx#L15-L124)
- [button.tsx:40-50](file://src/components/ui/button.tsx#L40-L50)
- [card.tsx:4-16](file://src/components/ui/card.tsx#L4-L16)

## Architecture Overview
The Page Layout system operates within a provider-based architecture that manages state and coordinates between components:

```mermaid
sequenceDiagram
participant User as User
participant App as App Shell
participant Layout as PageLayout
participant Progress as Progress Provider
participant Button as Completion Button
participant Sidebar as Sidebar
User->>App : Navigate to page
App->>Layout : Render with page props
Layout->>Progress : Check completion status
Progress-->>Layout : Return completion state
Layout->>Button : Render with current state
User->>Button : Click completion toggle
Button->>Progress : Update completion status
Progress->>Sidebar : Notify progress change
Sidebar-->>User : Update progress indicator
Note over Layout,Progress : State synchronization
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Detailed Component Analysis

### PageLayout Component
The PageLayout component implements a sophisticated content wrapper with the following key features:

#### Hero Section Implementation
The component supports two presentation modes:
- Hero image with gradient overlay and text positioning
- Simple title/subtitle layout for pages without hero imagery

#### Completion Tracking Integration
The layout integrates with the progress system through:
- useProgress hook for state management
- Dynamic button rendering based on completion status
- Visual feedback through variant changes and glow effects

#### Content Organization Patterns
The component uses a hierarchical structure:
- Title area with responsive typography
- Content area with consistent spacing
- Completion section with clear affordances

```mermaid
classDiagram
class PageLayout {
+string id
+string title
+string subtitle
+ReactNode children
+string heroImage
+boolean completed
+togglePage() void
+renderHero() JSX
+renderTitle() JSX
+renderCompletion() JSX
}
class ProgressContext {
+Set~string~ completedPages
+togglePage(id) void
+isCompleted(id) boolean
+number progressPercent
}
class Button {
+variant default|outline
+size default|sm|lg
+onClick handler
}
PageLayout --> ProgressContext : "uses"
PageLayout --> Button : "renders"
```

**Diagram sources**
- [PageLayout.tsx:7-13](file://src/components/PageLayout.tsx#L7-L13)
- [progress.tsx:4-9](file://src/lib/progress.tsx#L4-L9)
- [button.tsx:34-38](file://src/components/ui/button.tsx#L34-L38)

**Section sources**
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:17-32](file://src/lib/progress.tsx#L17-L32)

### SectionCard Component
The SectionCard provides enhanced card functionality with:
- Optional title header support
- Consistent padding and border styling
- Flexible content container

### InfoGrid Component
Implements responsive information display:
- Grid layout with automatic column scaling
- Hover effects and visual feedback
- Color customization support

### CodeBlock Component
Provides syntax-highlighted code display:
- Language identification header
- Scrollable content area
- Consistent typography and spacing

**Section sources**
- [PageLayout.tsx:79-124](file://src/components/PageLayout.tsx#L79-L124)

## Dependency Analysis
The Page Layout system maintains loose coupling through well-defined interfaces and shared utilities:

```mermaid
graph LR
subgraph "External Dependencies"
React[React Core]
Lucide[Lucide Icons]
Tailwind[Tailwind CSS]
end
subgraph "Internal Dependencies"
Utils[utils.ts]
Progress[progress.tsx]
Navigation[navigation.ts]
UIComponents[UI Primitives]
end
subgraph "PageLayout System"
PageLayout[PageLayout.tsx]
Compositions[Composition Utilities]
end
React --> PageLayout
Lucide --> PageLayout
Tailwind --> PageLayout
Utils --> PageLayout
Progress --> PageLayout
Navigation --> PageLayout
UIComponents --> PageLayout
PageLayout --> Compositions
```

**Diagram sources**
- [PageLayout.tsx:1-6](file://src/components/PageLayout.tsx#L1-L6)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [progress.tsx:1-2](file://src/lib/progress.tsx#L1-L2)
- [navigation.ts:1-16](file://src/lib/navigation.ts#L1-L16)

**Section sources**
- [PageLayout.tsx:1-6](file://src/components/PageLayout.tsx#L1-L6)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Performance Considerations
The Page Layout system implements several performance optimizations:

### Lazy Loading Strategy
- Hero images use lazy loading to improve initial load times
- Conditional rendering prevents unnecessary DOM elements
- Animation classes are applied only when needed

### State Management Efficiency
- useProgress hook uses memoized callbacks to prevent re-renders
- Set-based completion tracking provides O(1) lookup performance
- Context provider minimizes prop drilling overhead

### CSS Optimization
- Utility-first approach reduces bundle size
- Custom animations use hardware acceleration
- Gradient backgrounds leverage GPU rendering

## Accessibility Features
The system incorporates comprehensive accessibility features:

### Semantic HTML Structure
- Proper heading hierarchy (h1-h2) for content organization
- Descriptive alt text for all images
- Accessible button labeling with clear completion states

### Keyboard Navigation
- Full keyboard support for all interactive elements
- Focus management for modal-like interactions
- Tab order follows logical content flow

### Screen Reader Support
- ARIA labels for interactive elements
- Live regions for progress updates
- Descriptive completion status announcements

### Color Contrast
- High contrast ratios for text and backgrounds
- Sufficient color differentiation for interactive states
- Alternative focus indicators beyond color alone

**Section sources**
- [PageLayout.tsx:24-29](file://src/components/PageLayout.tsx#L24-L29)
- [PageLayout.tsx:59-73](file://src/components/PageLayout.tsx#L59-L73)

## Responsive Design Implementation
The Page Layout system implements a comprehensive responsive design strategy:

### Breakpoint Strategy
- Mobile-first approach with progressive enhancement
- Tailwind's default breakpoints (sm, md, lg, xl)
- Custom container sizing with 1400px max-width

### Typography Scaling
- Responsive font sizes for headings and body text
- Line height adjustments for readability
- Letter spacing optimization for different screen sizes

### Grid Systems
- Flexible grid layouts with automatic column adjustment
- Consistent spacing using rem units
- Max-width constraints for optimal reading density

### Component Adaptation
- Hero section height adjusts from 48 to 100 pixels
- Card layouts stack vertically on mobile
- Button sizing adapts to touch targets

**Section sources**
- [tailwind.config.ts:14-17](file://src/tailwind.config.ts#L14-L17)
- [PageLayout.tsx:22-49](file://src/components/PageLayout.tsx#L22-L49)

## Usage Examples Across Educational Modules

### Overview Module
The OverviewPage demonstrates comprehensive layout usage:
- Full hero image with gradient overlay
- Three-section content organization
- Integrated statistics and pipeline visualization
- Responsive grid layouts for concept cards

### Data Collection Module
Highlights specialized content patterns:
- Code block integration for technical procedures
- Data visualization components
- Comparative method cards
- Progress tracking integration

### Architecture Exploration
Showcases interactive content patterns:
- Dynamic content switching with state management
- Interactive attention mechanism visualization
- Feature-based architecture comparison
- Responsive layout adaptation

```mermaid
flowchart TD
Start([Page Load]) --> CheckHero{"Has Hero Image?"}
CheckHero --> |Yes| HeroLayout["Render Hero Section<br/>+ Gradient Overlay<br/>+ Title/Subtitle"]
CheckHero --> |No| TitleLayout["Render Title/Subtitle Only"]
HeroLayout --> ContentArea["Render Content Area<br/>+ Space Y: 8"]
TitleLayout --> ContentArea
ContentArea --> CompletionSection["Render Completion Section<br/>+ Progress Button<br/>+ Status Text"]
CompletionSection --> End([Complete])
```

**Diagram sources**
- [OverviewPage.tsx:3-87](file://src/pages/OverviewPage.tsx#L3-L87)
- [DataCollectionPage.tsx:3-87](file://src/pages/DataCollectionPage.tsx#L3-L87)
- [ArchitecturePage.tsx:48-127](file://src/pages/ArchitecturePage.tsx#L48-L127)

**Section sources**
- [OverviewPage.tsx:3-87](file://src/pages/OverviewPage.tsx#L3-L87)
- [DataCollectionPage.tsx:3-87](file://src/pages/DataCollectionPage.tsx#L3-L87)
- [ArchitecturePage.tsx:48-127](file://src/pages/ArchitecturePage.tsx#L48-L127)

## Customization Options
The Page Layout system provides extensive customization capabilities:

### Content Customization
- Optional hero image support with custom positioning
- Flexible subtitle content with max-width constraints
- Arbitrary child content composition
- Custom CSS class injection for advanced styling

### Interactive Elements
- Completion button with variant switching
- Glow effects for visual feedback
- Transition animations for state changes
- Icon integration with lucide-react library

### Composition Patterns
- SectionCard for modular content blocks
- InfoGrid for structured data presentation
- CodeBlock for technical documentation
- Custom component integration through standard React patterns

### Styling Flexibility
- Tailwind utility class extension
- CSS variable integration for theme consistency
- Custom animation support
- Responsive breakpoint customization

**Section sources**
- [PageLayout.tsx:79-124](file://src/components/PageLayout.tsx#L79-L124)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Troubleshooting Guide

### Common Issues and Solutions

#### Progress Tracking Not Working
- Verify ProgressProvider wraps the application root
- Ensure page IDs match navigation configuration
- Check useProgress hook usage within PageLayout

#### Hero Image Display Problems
- Confirm image paths are correct and accessible
- Verify CSS background gradient overlay
- Check responsive height adjustments

#### Button State Synchronization
- Ensure completion button receives correct variant props
- Verify togglePage function is properly bound
- Check CSS transition classes are loaded

#### Layout Spacing Issues
- Review Tailwind spacing utilities
- Verify responsive breakpoint classes
- Check container width constraints

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx:59-73](file://src/components/PageLayout.tsx#L59-L73)

## Conclusion
The Page Layout system provides a robust foundation for the LLM Playground's educational content architecture. Through its integration of progress tracking, responsive design, and UI primitive composition, it ensures consistent user experience across diverse learning modules. The system's extensibility and customization options support future expansion while maintaining design coherence and accessibility standards.