# Data Cleaning

<cite>
**Referenced Files in This Document**
- [DataCleaningPage.tsx](file://src/pages/DataCleaningPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [card.tsx](file://src/components/ui/card.tsx)
- [App.tsx](file://src/App.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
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
This document explains the Data Cleaning educational page and how it presents the critical preprocessing steps required to transform raw data into high-quality training corpora. It covers the major cleaning datasets and pipelines, the core cleaning techniques (deduplication, quality filtering, content filtering, and language identification), and how the interactive UI conveys these concepts. It also outlines hands-on learning pathways that guide students to implement data quality metrics, handle noisy data, and maintain dataset integrity, while balancing data volume and quality trade-offs.

## Project Structure
The Data Cleaning page is part of a modular React application with a shared layout and navigation system. The page is composed of reusable UI components and integrates with a progress tracking system to mark completion.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.tsx"]
NAV["navigation.ts"]
end
subgraph "Layout System"
PAGELAYOUT["PageLayout.tsx"]
CARD["card.tsx"]
PROGRESS["progress.tsx"]
end
subgraph "Educational Pages"
DC["DataCleaningPage.tsx"]
DCP["DataCollectionPage.tsx"]
end
APP --> NAV
APP --> PAGELAYOUT
PAGELAYOUT --> DC
PAGELAYOUT --> DCP
PAGELAYOUT --> CARD
PAGELAYOUT --> PROGRESS
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [DataCleaningPage.tsx:3-72](file://src/pages/DataCleaningPage.tsx#L3-L72)
- [DataCollectionPage.tsx:63-89](file://src/pages/DataCollectionPage.tsx#L63-L89)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Core Components
The Data Cleaning page is structured around three primary sections:
- Why Data Cleaning Matters: contextualizes the importance of cleaning and shows typical data reductions.
- Major Cleaning Datasets & Pipelines: highlights real-world datasets and their preprocessing steps.
- Cleaning Techniques: describes the core techniques and their impact.

It also defines lightweight UI helpers:
- CleaningMetric: displays before/after/reduction metrics.
- DatasetCard: lists dataset name, organization, description, and steps.
- TechniqueCard: describes a technique with description and impact.

These components are composed within the shared PageLayout, which provides a consistent header, content container, and completion toggle.

**Section sources**
- [DataCleaningPage.tsx:10-21](file://src/pages/DataCleaningPage.tsx#L10-L21)
- [DataCleaningPage.tsx:23-44](file://src/pages/DataCleaningPage.tsx#L23-L44)
- [DataCleaningPage.tsx:46-69](file://src/pages/DataCleaningPage.tsx#L46-L69)
- [DataCleaningPage.tsx:74-86](file://src/pages/DataCleaningPage.tsx#L74-L86)
- [DataCleaningPage.tsx:88-118](file://src/pages/DataCleaningPage.tsx#L88-L118)
- [DataCleaningPage.tsx:120-130](file://src/pages/DataCleaningPage.tsx#L120-L130)
- [PageLayout.tsx:79-94](file://src/components/PageLayout.tsx#L79-L94)

## Architecture Overview
The Data Cleaning page is rendered by the main App component, which selects the active page based on navigation. The page uses a shared layout that provides:
- A title and subtitle area
- A content area for sections
- A completion toggle powered by a global progress provider

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App.tsx"
participant Layout as "PageLayout.tsx"
participant DC as "DataCleaningPage.tsx"
participant Progress as "progress.tsx"
User->>App : Navigate to "data-cleaning"
App->>DC : Render DataCleaningPage
DC->>Layout : Render with props (id, title, subtitle)
Layout->>Progress : Initialize progress provider
Layout-->>User : Display sections and completion toggle
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [DataCleaningPage.tsx:3-72](file://src/pages/DataCleaningPage.tsx#L3-L72)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Detailed Component Analysis

### Why Data Cleaning Matters
This section establishes the problem and the value proposition of cleaning:
- Raw web data is noisy and unsafe.
- Cleaning pipelines produce capable, reliable, and safe models.
- Data quality typically matters more than quantity.

It visually demonstrates typical data reductions using the CleaningMetric component:
- Raw Data
- After Cleaning
- Reduction Percentage

```mermaid
flowchart TD
Start(["Start"]) --> Noise["Raw web data<br/>boilerplate, duplicates,<br/>low-quality, harmful"]
Noise --> Pipeline["Data cleaning pipeline"]
Pipeline --> Quality["High-quality training data"]
Quality --> Impact["Capable, reliable, safe models"]
subgraph "Metrics"
Raw["Raw Data"]
Clean["After Cleaning"]
Reduce["Reduction"]
end
Noise --> Raw
Clean --> Quality
Reduce --> Quality
```

**Section sources**
- [DataCleaningPage.tsx:10-21](file://src/pages/DataCleaningPage.tsx#L10-L21)
- [DataCleaningPage.tsx:74-86](file://src/pages/DataCleaningPage.tsx#L74-L86)

### Major Cleaning Datasets & Pipelines
This section showcases three influential datasets and their preprocessing pipelines:
- RefinedWeb: aggressive deduplication with MinHash and strict quality filtering.
- Dolma: combines diverse sources with transparent preprocessing and mixing ratios.
- FineWeb: emphasis on reproducibility and English web data cleaning.

Each dataset is presented with a DatasetCard that includes:
- Name and organization
- Description
- Step-by-step preprocessing pipeline

```mermaid
graph LR
RW["RefinedWeb<br/>TIInnovation"] --> StepsRW["URL filtering<br/>Content extraction<br/>Language identification<br/>Quality filtering<br/>MinHash deduplication<br/>Exact substring dedup"]
DM["Dolma<br/>AI2"] --> StepsDM["Language filtering<br/>Quality classifier<br/>Content filtering<br/>Deduplication (Bloom filter)<br/>PII removal<br/>Mixing ratios"]
FW["FineWeb<br/>Hugging Face"] --> StepsFW["URL dedup<br/>Trafilatura extraction<br/>Language ID (fastText)<br/>Quality scoring<br/>MinHash dedup<br/>Custom heuristics"]
```

**Section sources**
- [DataCleaningPage.tsx:23-44](file://src/pages/DataCleaningPage.tsx#L23-L44)
- [DataCleaningPage.tsx:88-118](file://src/pages/DataCleaningPage.tsx#L88-L118)

### Cleaning Techniques
This section describes four core techniques and their typical impact:
- Deduplication: removes exact and near-duplicates using MinHash LSH and Bloom filters.
- Quality Filtering: scores documents using perplexity, text statistics, and classifiers.
- Content Filtering: removes toxic, NSFW, and PII using classifiers and pattern matching.
- Language Identification: detects document language using fastText to target specific languages.

Each technique is presented with a TechniqueCard that includes:
- Title
- Description
- Impact statement

```mermaid
flowchart TD
A["Raw Documents"] --> B["Deduplication<br/>MinHash LSH / Bloom filter"]
B --> C["Quality Filtering<br/>Perplexity, stats, classifiers"]
C --> D["Content Filtering<br/>Toxic/NSFW/PII removal"]
D --> E["Language Identification<br/>fastText target languages"]
E --> F["Cleaned Training Corpus"]
```

**Section sources**
- [DataCleaningPage.tsx:46-69](file://src/pages/DataCleaningPage.tsx#L46-L69)
- [DataCleaningPage.tsx:120-130](file://src/pages/DataCleaningPage.tsx#L120-L130)

### Interactive Completion Toggle
The PageLayout component provides a completion toggle that allows learners to mark the section as complete. This is powered by a global progress provider that tracks completion across pages.

```mermaid
sequenceDiagram
participant User as "User"
participant Layout as "PageLayout.tsx"
participant Provider as "progress.tsx"
participant Nav as "navigation.ts"
User->>Layout : Click "Mark Complete"
Layout->>Provider : togglePage("data-cleaning")
Provider->>Nav : getAllPageIds()
Provider-->>Layout : Update completion state
Layout-->>User : Show "Completed" state
```

**Diagram sources**
- [PageLayout.tsx:55-74](file://src/components/PageLayout.tsx#L55-L74)
- [progress.tsx:17-36](file://src/lib/progress.tsx#L17-L36)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

**Section sources**
- [PageLayout.tsx:55-74](file://src/components/PageLayout.tsx#L55-L74)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)

## Dependency Analysis
The Data Cleaning page depends on shared layout and UI primitives, and integrates with the global progress system. The App component maps page IDs to page components, enabling navigation to the Data Cleaning page.

```mermaid
graph TB
App["App.tsx"] --> DC["DataCleaningPage.tsx"]
App --> NAV["navigation.ts"]
DC --> PL["PageLayout.tsx"]
PL --> CARD["card.tsx"]
PL --> PROG["progress.tsx"]
DC --> DCARD["DatasetCard"]
DC --> TEC["TechniqueCard"]
DC --> CMET["CleaningMetric"]
```

**Diagram sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [DataCleaningPage.tsx:1-72](file://src/pages/DataCleaningPage.tsx#L1-L72)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [DataCleaningPage.tsx:1-72](file://src/pages/DataCleaningPage.tsx#L1-L72)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Performance Considerations
- Deduplication reduces training data by 30–50%, significantly lowering storage and compute costs.
- Quality filtering removes 60–80% of raw web content, improving signal-to-noise ratio and reducing downstream training overhead.
- Content filtering ensures model safety and reduces liability risks.
- Language identification targets specific languages, reducing cross-language noise and improving training focus.

Practical guidance:
- Use scalable hashing (MinHash LSH) and probabilistic structures (Bloom filters) for efficient deduplication.
- Combine lexical heuristics with trained classifiers for robust quality filtering.
- Apply content filters early to minimize false positives downstream.
- Use fastText for language identification to reduce latency and improve throughput.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Excessive memory usage during deduplication:
  - Use streaming approaches and batch processing.
  - Employ approximate methods (MinHash LSH) to reduce comparisons.
- Over-filtering removing valuable content:
  - Tune thresholds conservatively and validate on held-out samples.
  - Combine multiple signals (perplexity, length, symbol ratio) to avoid false positives.
- False negatives in content filtering:
  - Regularly update classifiers and pattern sets.
  - Introduce manual review for borderline cases.
- Language identification errors:
  - Prefer fastText for speed and accuracy on web text.
  - Apply domain-specific adjustments for specialized content.

[No sources needed since this section provides general guidance]

## Conclusion
The Data Cleaning page communicates the critical role of preprocessing in building safe, capable, and reliable language models. By showcasing real-world datasets and techniques, and by structuring content with reusable UI components and a completion toggle, it provides a focused, interactive learning experience. Students can understand the trade-offs between data volume and quality and apply best practices to maintain dataset integrity.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Hands-On Learning Pathways
- Implement data quality metrics:
  - Define thresholds for word count, symbol ratio, and perplexity.
  - Build a scoring pipeline that flags low-quality documents.
- Handle noisy data:
  - Apply language identification to filter non-target languages.
  - Use content filters to remove toxic or sensitive content.
- Maintain dataset integrity:
  - Deduplicate using MinHash LSH and Bloom filters.
  - Preserve provenance and document metadata for auditing.
- Balance volume and quality:
  - Prioritize quality when datasets are small or highly skewed.
  - Increase volume cautiously when quality remains high and coverage improves.

[No sources needed since this section provides general guidance]