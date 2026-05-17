# Evaluation Phase

<cite>
**Referenced Files in This Document**
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [BenchmarksPage.tsx](file://src/pages/BenchmarksPage.tsx)
- [HumanEvalPage.tsx](file://src/pages/HumanEvalPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [App.tsx](file://src/App.tsx)
- [index.css](file://src/index.css)
- [tailwind.config.ts](file://tailwind.config.ts)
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
This document explains the evaluation phase educational content that teaches three complementary approaches to assessing language model performance:
- Traditional Metrics: automated quantitative measures such as perplexity and text generation metrics
- Standardized Benchmarks: task-specific, reproducible evaluations across knowledge, reasoning, and code
- Human Evaluation: direct human judgment and leaderboards that capture helpfulness, safety, and nuanced qualities

It documents how each method addresses different aspects of model quality, the interactive learning components that demonstrate metric calculations, benchmark comparisons, and qualitative evaluation techniques, and the pedagogical approach to teaching evaluation methodologies and their relative strengths and limitations. It also provides guidance on when to use each approach and how they complement each other in practice.

## Project Structure
The evaluation phase is organized as a dedicated section within the learning application. The UI is structured around a sidebar navigation that groups evaluation topics under a single “Evaluation” category. Each evaluation topic is implemented as a separate page component with reusable layout and progress tracking.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.tsx"]
SIDEBAR["Sidebar.tsx"]
NAV["navigation.ts"]
PROGRESS["progress.tsx"]
end
subgraph "Evaluation Pages"
METRICS["MetricsPage.tsx"]
BENCHMARKS["BenchmarksPage.tsx"]
HUMAN["HumanEvalPage.tsx"]
end
subgraph "Shared UI"
LAYOUT["PageLayout.tsx"]
end
APP --> SIDEBAR
SIDEBAR --> NAV
APP --> PROGRESS
APP --> METRICS
APP --> BENCHMARKS
APP --> HUMAN
METRICS --> LAYOUT
BENCHMARKS --> LAYOUT
HUMAN --> LAYOUT
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:74-85](file://src/components/Sidebar.tsx#L74-L85)

## Core Components
- MetricsPage: Presents traditional automated metrics (perplexity, BLEU, ROUGE, BERTScore), their formulas, ranges, and use cases, plus a live code example for perplexity calculation and a discussion of limitations.
- BenchmarksPage: Explores standardized benchmarks (MMLU, HumanEval, GSM8K, ARC) with interactive benchmark selection, comparative leaderboards, and categories of evaluation tasks.
- HumanEvalPage: Teaches human evaluation via pairwise comparison, Likert-scale ratings, and task completion, and illustrates a leaderboard (Chatbot Arena-style) with Elo-based rankings and challenges.
- PageLayout: Provides a reusable layout for each page, including a completion toggle and code blocks.
- Progress Tracking: A global provider stores completion state for each page and computes overall progress percentage.

**Section sources**
- [MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Architecture Overview
The evaluation phase follows a modular React architecture:
- App orchestrates routing to page components via a page map.
- Sidebar renders navigation and progress indicators.
- Each evaluation page uses PageLayout to present content and collect completion status.
- ProgressProvider persists completion flags and calculates progress across all pages.

```mermaid
sequenceDiagram
participant User as "User"
participant Sidebar as "Sidebar.tsx"
participant App as "App.tsx"
participant Page as "Evaluation Page"
participant Layout as "PageLayout.tsx"
participant Provider as "progress.tsx"
User->>Sidebar : Click navigation item
Sidebar->>App : onNavigate(id)
App->>App : setActivePage(id)
App->>Page : Render page component
Page->>Layout : Render content
User->>Layout : Mark section complete
Layout->>Provider : togglePage(id)
Provider-->>Sidebar : Update progress
Sidebar-->>User : Show completion indicator
```

**Diagram sources**
- [App.tsx:39-42](file://src/App.tsx#L39-L42)
- [Sidebar.tsx:110-116](file://src/components/Sidebar.tsx#L110-L116)
- [PageLayout.tsx:59-74](file://src/components/PageLayout.tsx#L59-L74)
- [progress.tsx:17-27](file://src/lib/progress.tsx#L17-L27)

## Detailed Component Analysis

### Traditional Metrics
This page introduces automated metrics that quantify model performance:
- Purpose: Provide fast, reproducible baselines for comparing models and tracking improvements.
- Key Metrics:
  - Perplexity: Measures next-token prediction quality; lower is better.
  - BLEU: N-gram overlap for machine translation and text generation; higher is better.
  - ROUGE: Recall-based overlap for summarization; higher is better.
  - BERTScore: Semantic similarity via embeddings; robust to paraphrasing.
- Pedagogy: Each metric includes a formula, range, and use case, followed by a live code example for perplexity calculation and a limitations section.
- Interactive Learning: Students can explore formulas and ranges, then run the provided code example to compute perplexity on sample text.

```mermaid
flowchart TD
Start(["Open Metrics Page"]) --> Learn["Read metric definitions<br/>and formulas"]
Learn --> Example["Run perplexity code example"]
Example --> Compare["Compare scores across models"]
Compare --> Limitations["Review limitations"]
Limitations --> End(["Assess trade-offs"])
```

**Diagram sources**
- [MetricsPage.tsx:10-102](file://src/pages/MetricsPage.tsx#L10-L102)

**Section sources**
- [MetricsPage.tsx:10-102](file://src/pages/MetricsPage.tsx#L10-L102)

### Standardized Benchmarks
This page presents task-specific benchmarks that enable fair, reproducible comparisons:
- Purpose: Measure capabilities across knowledge, reasoning, and code generation.
- Benchmark Explorer: Interactive selector for MMLU, HumanEval, GSM8K, and ARC with animated bar charts showing comparative scores.
- Categories: Groups benchmarks by domain (knowledge, reasoning, code, instruction following).
- Pedagogy: Students learn benchmark names, tasks, and scoring, then compare model rankings across categories.

```mermaid
sequenceDiagram
participant User as "User"
participant Bench as "BenchmarksPage.tsx"
participant UI as "Benchmark Explorer"
User->>Bench : Select benchmark
Bench->>UI : Update active benchmark
UI-->>User : Animated leaderboard bars
User->>Bench : Explore categories
Bench-->>User : Metric families and descriptions
```

**Diagram sources**
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)

**Section sources**
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)

### Human Evaluation
This page explains human judgment and community-driven rankings:
- Purpose: Capture qualities that automated metrics miss—helpfulness, creativity, nuance, and safety.
- Methods: Pairwise comparison, Likert scale rating, and task completion.
- Leaderboard: Illustrative Chatbot Arena-style Elo ranking with license and organization metadata.
- Challenges: Annotator disagreement, position bias, contamination, and cost/scale.
- Pedagogy: Students learn evaluation methods, interpret rankings, and understand trade-offs and pitfalls.

```mermaid
flowchart TD
Start(["Open Human Evaluation"]) --> Methods["Learn evaluation methods"]
Methods --> Leaderboard["View leaderboard and rankings"]
Leaderboard --> Challenges["Understand evaluation challenges"]
Challenges --> End(["Apply insights to real-world use"])
```

**Diagram sources**
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)

**Section sources**
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)

### Interactive Learning Components
- MetricsPage:
  - Formula cards with ranges and use cases
  - Live code example for perplexity computation
  - Limitations cards highlighting surface-level matching, reference dependency, task mismatch, and gaming potential
- BenchmarksPage:
  - Interactive benchmark selector with animated score bars
  - Category cards enumerating benchmark families
- HumanEvalPage:
  - Leaderboard table with animated progress bars
  - Method cards describing pairwise comparison, Likert scale, and task completion
  - Challenge cards covering annotator disagreement, position bias, contamination, and cost/scale

**Section sources**
- [MetricsPage.tsx:104-144](file://src/pages/MetricsPage.tsx#L104-L144)
- [BenchmarksPage.tsx:82-164](file://src/pages/BenchmarksPage.tsx#L82-L164)
- [HumanEvalPage.tsx:127-144](file://src/pages/HumanEvalPage.tsx#L127-L144)

### Pedagogical Approach
- Three Pillars: The evaluation phase is framed as three complementary pillars—Traditional Metrics, Standardized Benchmarks, and Human Evaluation—each addressing distinct aspects of model quality.
- Progressive Exposure: Students first encounter automated metrics, then standardized benchmarks, and finally human evaluation, building a layered understanding.
- Hands-on Practice: Live code examples and interactive selectors encourage experimentation and deeper engagement.
- Critical Thinking: Limitations and challenges sections prompt reflection on trade-offs and contextual applicability.

[No sources needed since this section synthesizes pedagogical patterns across pages]

## Dependency Analysis
The evaluation pages share a common layout and rely on navigation and progress tracking.

```mermaid
graph LR
NAV["navigation.ts"] --> SIDEBAR["Sidebar.tsx"]
PROV["progress.tsx"] --> SIDEBAR
PROV --> LAYOUT["PageLayout.tsx"]
APP["App.tsx"] --> SIDEBAR
APP --> METRICS["MetricsPage.tsx"]
APP --> BENCHMARKS["BenchmarksPage.tsx"]
APP --> HUMAN["HumanEvalPage.tsx"]
METRICS --> LAYOUT
BENCHMARKS --> LAYOUT
HUMAN --> LAYOUT
```

**Diagram sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-88](file://src/components/Sidebar.tsx#L21-L88)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

**Section sources**
- [navigation.ts:69-93](file://src/lib/navigation.ts#L69-L93)
- [progress.tsx:29-36](file://src/lib/progress.tsx#L29-L36)

## Performance Considerations
- Automated metrics: Fast and scalable, but limited by reference dependency and potential gaming.
- Benchmarks: Standardized and comparable, but may overfit to benchmark-specific patterns.
- Human evaluation: Most reliable for nuanced qualities, but expensive and slow.
- Practical guidance: Use automated metrics for early-stage screening, benchmarks for reproducible comparisons, and human evaluation for final validation and real-world alignment.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Benchmark contamination: Verify training data provenance and use out-of-distribution datasets for evaluation.
- Position bias in pairwise comparisons: Randomize order and blind annotators.
- Annotator disagreement: Establish clear rubrics, inter-annotator agreement thresholds, and consensus mechanisms.
- Cost and scale of human evaluation: Use targeted sampling, tiered annotation, and synthetic prompts to reduce workload while maintaining reliability.

[No sources needed since this section provides general guidance]

## Conclusion
The evaluation phase educates learners to combine automated metrics, standardized benchmarks, and human evaluation to form a comprehensive assessment strategy. By understanding each method’s strengths and limitations and practicing with interactive components, learners can make informed decisions about when and how to apply these approaches in real-world scenarios.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### When to Use Each Evaluation Approach
- Traditional Metrics:
  - Use for rapid, reproducible baselines and early-stage comparisons.
  - Limitations: Surface-level matching, reference dependency, task mismatch, gaming potential.
- Standardized Benchmarks:
  - Use for fair, standardized comparisons across knowledge, reasoning, and code.
  - Limitations: Overfitting to benchmark patterns, limited real-world tasks.
- Human Evaluation:
  - Use for final validation of helpfulness, safety, and nuanced qualities.
  - Limitations: Cost, scale, annotator disagreement, position bias, contamination.

[No sources needed since this section provides general guidance]

### Visual Reference: Theme and Styling
The application uses a cohesive dark theme with gradient accents and animations to support an immersive learning experience.

```mermaid
graph TB
CSS["index.css"] --> THEME["Theme Tokens"]
CONFIG["tailwind.config.ts"] --> THEME
THEME --> COMPONENTS["Components and Animations"]
```

**Diagram sources**
- [index.css:6-69](file://src/index.css#L6-L69)
- [tailwind.config.ts:18-111](file://src/tailwind.config.ts#L18-L111)