# Data Collection

<cite>
**Referenced Files in This Document**
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [App.tsx](file://src/App.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [DataCleaningPage.tsx](file://src/pages/DataCleaningPage.tsx)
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
This document explains the Data Collection educational page and its pedagogical approach to teaching students how training datasets for large language models (LLMs) are assembled. It covers:
- Fundamental data sources: web crawling, books, articles, code repositories, and specialized datasets
- Interactive visualizations that illustrate data distribution, quality assessment, and collection strategies
- Hands-on exercises that guide students to evaluate data sources, understand licensing considerations, and implement ethical data gathering practices
- Practical examples of data collection pipelines, sampling techniques, and bias mitigation strategies
- Pedagogical techniques using visual metaphors to simplify complex data engineering concepts

## Project Structure
The Data Collection page is part of a modular, React-based educational application. The page is composed of reusable layout and UI components, with navigation and progress tracking integrated across the app.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.tsx"]
SIDEBAR["Sidebar.tsx"]
NAV["navigation.ts"]
PROGRESS["progress.tsx"]
end
subgraph "Pages"
DC["DataCollectionPage.tsx"]
DCP["DataCleaningPage.tsx"]
end
subgraph "UI Components"
PL["PageLayout.tsx"]
CARD["card.tsx"]
UTILS["utils.ts"]
end
APP --> SIDEBAR
APP --> DC
APP --> DCP
SIDEBAR --> NAV
SIDEBAR --> PROGRESS
DC --> PL
PL --> CARD
PL --> UTILS
PROGRESS --> NAV
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [DataCollectionPage.tsx:3-89](file://src/pages/DataCollectionPage.tsx#L3-L89)
- [DataCleaningPage.tsx:3-71](file://src/pages/DataCleaningPage.tsx#L3-L71)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [card.tsx:4-79](file://src/components/ui/card.tsx#L4-L79)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Core Components
- DataCollectionPage: Renders the educational content for data collection, including data source distribution, manual vs. large-scale crawling, and a simplified Common Crawl processing pipeline.
- PageLayout: Provides a reusable layout with hero images, section cards, and a completion toggle for marking sections complete.
- Progress system: Tracks completion across pages and displays progress in the sidebar.
- Navigation: Defines the hierarchical navigation structure and page IDs used for progress tracking.
- Sidebar: Presents the navigation tree, progress bar, and completion indicators.

Key interactive elements:
- DataSourceBar: Visualizes the percentage contribution of each data source.
- MethodCard: Summarizes manual crawling and Common Crawl approaches.
- CodeBlock: Displays a simplified Python pipeline for processing Common Crawl WARC files.

**Section sources**
- [DataCollectionPage.tsx:3-89](file://src/pages/DataCollectionPage.tsx#L3-L89)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

## Architecture Overview
The Data Collection page is structured as a series of SectionCards within a PageLayout. It leverages shared UI primitives and integrates with the global progress system to support self-paced learning.

```mermaid
sequenceDiagram
participant User as "Student"
participant Sidebar as "Sidebar.tsx"
participant App as "App.tsx"
participant Page as "DataCollectionPage.tsx"
participant Layout as "PageLayout.tsx"
participant Progress as "progress.tsx"
User->>Sidebar : Click "Data Collection"
Sidebar->>App : onNavigate("data-collection")
App->>Page : Render DataCollectionPage
Page->>Layout : Render PageLayout with props
Layout->>Progress : useProgress()
Progress-->>Layout : isCompleted, togglePage
Layout-->>User : Display SectionCards and CodeBlock
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [DataCollectionPage.tsx:5-8](file://src/pages/DataCollectionPage.tsx#L5-L8)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)

## Detailed Component Analysis

### Data Sources Visualization
The Data Sources section presents a stacked distribution of major data categories used in LLM training. Each source is represented by a DataSourceBar that shows:
- Source name
- Percentage contribution
- Descriptive text
- Animated width transition to reflect proportions

```mermaid
flowchart TD
Start(["Render Data Sources"]) --> Iterate["Iterate over sources"]
Iterate --> Bar["DataSourceBar(source, pct, desc)"]
Bar --> Title["Display source name"]
Bar --> Percent["Display percentage"]
Bar --> BarFill["Animated width: pct%"]
Bar --> Desc["Display description"]
Desc --> End(["Rendered"])
BarFill --> End
```

**Diagram sources**
- [DataCollectionPage.tsx:42-53](file://src/pages/DataCollectionPage.tsx#L42-L53)
- [DataCollectionPage.tsx:107-123](file://src/pages/DataCollectionPage.tsx#L107-L123)

**Section sources**
- [DataCollectionPage.tsx:42-53](file://src/pages/DataCollectionPage.tsx#L42-L53)
- [DataCollectionPage.tsx:107-123](file://src/pages/DataCollectionPage.tsx#L107-L123)

### Web Crawling Methods
Two primary approaches are presented:
- Manual Crawling: Custom scrapers, robots.txt compliance, rate limiting, higher quality but limited scale, curated domain-specific data.
- Common Crawl: Open, free, petabytes of raw HTML from billions of pages since 2008; foundation for most LLM datasets.

```mermaid
classDiagram
class MethodCard {
+title : string
+items : string[]
+render()
}
class DataCollectionPage {
+Web Crawling at Scale
+Manual Crawling
+Common Crawl
}
DataCollectionPage --> MethodCard : "renders"
```

**Diagram sources**
- [DataCollectionPage.tsx:17-35](file://src/pages/DataCollectionPage.tsx#L17-L35)
- [DataCollectionPage.tsx:91-105](file://src/pages/DataCollectionPage.tsx#L91-L105)

**Section sources**
- [DataCollectionPage.tsx:11-35](file://src/pages/DataCollectionPage.tsx#L11-L35)

### Simplified Common Crawl Pipeline
A Python code block demonstrates a minimal pipeline for processing Common Crawl WARC files:
- Read WARC records
- Filter response records
- Extract URL and content
- Basic text extraction and language validation
- Quality thresholds (length and language)
- Output structured documents

```mermaid
flowchart TD
A["process_warc(warc_path)"] --> B["Open WARC file"]
B --> C["Iterate records"]
C --> D{"Record type == response?"}
D -- No --> C
D -- Yes --> E["Extract URL and content"]
E --> F["Extract text from HTML"]
F --> G{"Length > 100 and valid language?"}
G -- No --> C
G -- Yes --> H["Append {url, domain, text}"]
H --> C
C --> I["Return documents"]
```

**Diagram sources**
- [DataCollectionPage.tsx:57-85](file://src/pages/DataCollectionPage.tsx#L57-L85)

**Section sources**
- [DataCollectionPage.tsx:57-85](file://src/pages/DataCollectionPage.tsx#L57-L85)

### Pedagogical Approach and Visual Metaphors
- Data Source Distribution: The animated bars visually represent proportional contributions, helping learners grasp the dominance of web data and the role of books, code, and academic sources.
- Completion Toggle: The “Mark Complete” button reinforces mastery and provides immediate feedback, encouraging active engagement.
- Consistent UI Language: Cards, lists, and code blocks use a consistent visual vocabulary, reducing cognitive load.

**Section sources**
- [DataCollectionPage.tsx:107-123](file://src/pages/DataCollectionPage.tsx#L107-L123)
- [PageLayout.tsx:54-74](file://src/components/PageLayout.tsx#L54-L74)

### Hands-On Exercises and Ethical Practices
While the Data Collection page focuses on foundational concepts, the broader curriculum includes complementary pages that reinforce ethical and practical skills:
- Data Cleaning emphasizes quality filtering, deduplication, and content safety—directly impacting ethical data gathering outcomes.
- Progress tracking across pages encourages iterative learning and reflection on best practices.

Practical exercise ideas grounded in the codebase:
- Compare manual crawling and Common Crawl approaches using the MethodCard structure.
- Evaluate data source distributions using DataSourceBar to assess potential bias and coverage gaps.
- Implement quality filters similar to the Common Crawl pipeline to practice ethical data selection.

**Section sources**
- [DataCleaningPage.tsx:10-71](file://src/pages/DataCleaningPage.tsx#L10-L71)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Dependency Analysis
The Data Collection page depends on shared layout and UI components, and integrates with the global progress system.

```mermaid
graph LR
DC["DataCollectionPage.tsx"] --> PL["PageLayout.tsx"]
DC --> MC["MethodCard (inline)"]
DC --> DS["DataSourceBar (inline)"]
DC --> CB["CodeBlock (inline)"]
PL --> CARD["card.tsx"]
PL --> UTILS["utils.ts"]
SIDEBAR["Sidebar.tsx"] --> NAV["navigation.ts"]
SIDEBAR --> PROG["progress.tsx"]
APP["App.tsx"] --> DC
APP --> SIDEBAR
```

**Diagram sources**
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [card.tsx:4-79](file://src/components/ui/card.tsx#L4-L79)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)

**Section sources**
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)
- [PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)

## Performance Considerations
- Rendering efficiency: The Data Sources visualization uses a simple loop and animated transitions; keep the number of rendered bars reasonable for large datasets.
- Lazy loading: Hero images and code blocks are lazy-loaded to improve initial render performance.
- Progress updates: The progress provider updates efficiently via a Set-based state structure.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If the “Mark Complete” button does not update:
  - Verify the page ID matches the navigation configuration.
  - Confirm the progress provider is wrapping the application.
- If data bars do not animate:
  - Ensure the width transition is applied and CSS variables are defined.
- If navigation links do not change pages:
  - Check the page map in the application shell and the active page state.

**Section sources**
- [navigation.ts:69-93](file://src/lib/navigation.ts#L69-L93)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [DataCollectionPage.tsx:107-123](file://src/pages/DataCollectionPage.tsx#L107-L123)

## Conclusion
The Data Collection page provides a focused, visual introduction to how LLM training data is gathered. Through interactive components and a streamlined pipeline example, it equips students to evaluate data sources, understand collection strategies, and apply ethical practices. Combined with the broader curriculum and progress tracking, it supports a coherent, hands-on learning experience.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Strategies
- Data Collection Pipelines:
  - Use Common Crawl WARC processing as a template for scalable ingestion.
  - Apply quality filters early to reduce downstream costs.
- Sampling Techniques:
  - Stratified sampling by domain or language to balance coverage.
  - Random sampling with controlled shard sizes for reproducibility.
- Bias Mitigation:
  - Audit data distributions across sources and domains.
  - Apply language and content filters to reduce harmful content.
  - Document provenance and licensing considerations for transparency.

[No sources needed since this section provides general guidance]