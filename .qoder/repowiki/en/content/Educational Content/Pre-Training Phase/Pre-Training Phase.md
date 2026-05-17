# Pre-Training Phase

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [DataCleaningPage.tsx](file://src/pages/DataCleaningPage.tsx)
- [TokenizationPage.tsx](file://src/pages/TokenizationPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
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
This document explains the pre-training phase educational content designed to teach foundational Large Language Model (LLM) capabilities through self-supervised learning. It covers five core stages:
- Data Collection: How massive text corpora are gathered from the internet and curated sources.
- Data Cleaning: Filtering, deduplication, and quality assessment to produce high-quality training data.
- Tokenization: Breaking text into tokens and understanding subword algorithms like Byte Pair Encoding (BPE).
- Architecture: The Transformer and modern LLM architectures, focusing on self-attention mechanisms.
- Text Generation: How LLMs generate text using deterministic and stochastic decoding strategies.

Each stage is presented as an interactive learning module with data visualization, hands-on demonstrations, and practical exercises. The pedagogical progression moves from basic concepts to advanced implementations, enabling learners to understand both theory and practice. Instructors can use these materials to teach data science and machine learning principles grounded in real-world LLM development.

## Project Structure
The application is a React-based educational platform organized around a navigation-driven layout. The pre-training section is a dedicated route group containing five pages, each focused on a core stage. Shared components provide consistent layouts, cards, and interactive elements.

```mermaid
graph TB
subgraph "App Shell"
App["App.tsx"]
Sidebar["Sidebar (via navigation.ts)"]
Layout["PageLayout.tsx"]
end
subgraph "Pre-Training Pages"
DC["DataCollectionPage.tsx"]
DCL["DataCleaningPage.tsx"]
TK["TokenizationPage.tsx"]
AR["ArchitecturePage.tsx"]
TG["TextGenerationPage.tsx"]
end
subgraph "Shared UI"
Btn["button.tsx"]
Card["card.tsx"]
Progress["progress.tsx"]
end
App --> Sidebar
App --> Layout
Layout --> DC
Layout --> DCL
Layout --> TK
Layout --> AR
Layout --> TG
Layout --> Btn
Layout --> Card
App --> Progress
```

**Diagram sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)

## Core Components
- Navigation and routing: The navigation tree defines the pre-training section with five pages. The app maps page IDs to components and handles smooth scrolling to the top upon navigation.
- Page layout: Each page uses a shared layout with a hero image area, title/subtitle, content sections, and a “mark complete” action integrated with progress tracking.
- Interactive UI primitives: Buttons and cards provide consistent styling and behavior across pages.

These components enable a cohesive, learner-friendly experience where each stage can be explored independently while maintaining a unified interface.

**Section sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)

## Architecture Overview
The pre-training educational architecture follows a staged, progressive learning design. Learners move through Data Collection, Data Cleaning, Tokenization, Architecture, and Text Generation. Each stage includes:
- Conceptual explanations
- Data visualizations (bars, charts, diagrams)
- Hands-on demos (interactive tokenizers, interactive decoders)
- Practical exercises (adjusting parameters, selecting strategies)

```mermaid
sequenceDiagram
participant User as "Learner"
participant App as "App.tsx"
participant Nav as "navigation.ts"
participant Page as "PageLayout.tsx"
participant Stage as "Stage Page"
participant UI as "UI Primitives"
User->>Nav : Select "Pre-Training" -> "Data Collection"
Nav-->>App : Resolve page id
App->>Page : Render PageLayout with id, title, subtitle
Page->>Stage : Render stage-specific content
Stage->>UI : Use buttons, cards, code blocks
User->>Stage : Interact (e.g., adjust parameters, click buttons)
Stage-->>User : Immediate feedback (visualizations, outputs)
User->>Page : Mark section complete
Page-->>App : Update progress via progress.tsx
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Detailed Component Analysis

### Data Collection
This stage explains how massive text corpora are gathered from the internet and curated sources. It contrasts manual crawling with large-scale datasets like Common Crawl and illustrates the composition of training data across sources.

Key learning outcomes:
- Understand the scale and diversity of raw data sources.
- Recognize the role of Common Crawl and curated datasets.
- Explore a simplified pipeline for processing WARC files.

Interactive elements:
- Visual percentage bars for data source composition.
- Method comparison cards for manual crawling vs. Common Crawl.
- Code block showcasing a simplified Common Crawl processing pipeline.

Pedagogical progression:
- Start with the problem: noisy, unstructured web data.
- Introduce solutions: filtering, deduplication, and quality assessment.
- Provide a practical example of processing WARC files.

```mermaid
flowchart TD
Start(["Begin"]) --> Gather["Collect raw data<br/>from web and curated sources"]
Gather --> Scale["Scale up via Common Crawl"]
Scale --> Manual["Manual crawling for domain-specific data"]
Manual --> Compose["Compose dataset composition<br/>web, books, code, papers, etc."]
Compose --> Pipeline["Process WARC files<br/>extract text, apply filters"]
Pipeline --> End(["Ready for cleaning"])
```

**Diagram sources**
- [DataCollectionPage.tsx:56-86](file://src/pages/DataCollectionPage.tsx#L56-L86)
- [DataCollectionPage.tsx:38-54](file://src/pages/DataCollectionPage.tsx#L38-L54)

**Section sources**
- [DataCollectionPage.tsx:1-124](file://src/pages/DataCollectionPage.tsx#L1-L124)

### Data Cleaning
This stage emphasizes why data cleaning matters and demonstrates major datasets and pipelines used in industry. It covers techniques like deduplication, quality filtering, content filtering, and language identification.

Key learning outcomes:
- Understand the impact of data quality on model performance.
- Learn major cleaning datasets and their preprocessing steps.
- Explore techniques for removing duplicates and low-quality content.

Interactive elements:
- Cleaning metrics showing before/after data volumes and reduction percentages.
- Dataset cards detailing preprocessing steps.
- Technique cards explaining deduplication, quality filtering, content filtering, and language identification.

Pedagogical progression:
- Motivate the need for cleaning with real-world statistics.
- Present canonical datasets and their methodologies.
- Teach practical techniques with impact assessments.

```mermaid
flowchart TD
Raw["Raw Web Data"] --> Filter["Filter by URL/content/language"]
Filter --> Quality["Quality scoring<br/>perplexity, heuristics"]
Quality --> Dedup["Deduplication<br/>MinHash, Bloom filters"]
Dedup --> Safety["Content filtering<br/>toxic, PII, NSFW"]
Safety --> Final["High-quality training data"]
```

**Diagram sources**
- [DataCleaningPage.tsx:23-44](file://src/pages/DataCleaningPage.tsx#L23-L44)
- [DataCleaningPage.tsx:46-69](file://src/pages/DataCleaningPage.tsx#L46-L69)

**Section sources**
- [DataCleaningPage.tsx:1-131](file://src/pages/DataCleaningPage.tsx#L1-L131)

### Tokenization
This stage introduces tokenization as the bridge between raw text and model inputs. It compares character-level, word-level, and subword tokenization, with a focus on Byte Pair Encoding (BPE). An interactive tokenizer demonstrates how text is split into tokens.

Key learning outcomes:
- Understand tokenization’s role in balancing vocabulary size and sequence length.
- Compare tokenization strategies and trade-offs.
- Implement and experiment with a simplified BPE-like algorithm.

Interactive elements:
- Token type comparison cards with examples and trade-offs.
- Interactive tokenizer demo allowing learners to enter text and observe token splits.
- Code block showing a simplified BPE algorithm.

Pedagogical progression:
- Start with conceptual differences between tokenization approaches.
- Demonstrate BPE with a simplified algorithm.
- Provide an interactive demo for hands-on experimentation.

```mermaid
sequenceDiagram
participant User as "Learner"
participant Demo as "Interactive Tokenizer"
participant Algo as "Simplified BPE-like Algorithm"
participant UI as "Token Display"
User->>Demo : Enter text
Demo->>Algo : Run tokenization
Algo-->>Demo : Return tokens
Demo->>UI : Render tokens with colored badges
User-->>UI : Observe tokenization result
```

**Diagram sources**
- [TokenizationPage.tsx:111-185](file://src/pages/TokenizationPage.tsx#L111-L185)
- [TokenizationPage.tsx:42-75](file://src/pages/TokenizationPage.tsx#L42-L75)

**Section sources**
- [TokenizationPage.tsx:1-186](file://src/pages/TokenizationPage.tsx#L1-L186)

### Architecture
This stage covers the foundational neural network concepts and the Transformer architecture. It highlights key innovations like self-attention, positional encoding, and feed-forward networks. It also presents a comparative view of major LLM families (GPT, DeepSeek, Qwen, Gemma) and includes an interactive attention visualization.

Key learning outcomes:
- Understand the building blocks of neural networks and attention mechanisms.
- Compare major LLM architectures and their innovations.
- Visualize how attention distributes weights across tokens.

Interactive elements:
- Architecture explorer with selectable models and their key features.
- Interactive attention diagram showing attention weights when hovering over tokens.
- Visual breakdown of core neural network building blocks.

Pedagogical progression:
- Begin with neural network foundations.
- Introduce self-attention and its benefits.
- Compare modern architectures and highlight recent innovations.

```mermaid
classDiagram
class BuildingBlock {
+title : string
+description : string
}
class AttentionDiagram {
+tokens : string[]
+hovered : number
+weights : number[][]
}
class ArchitectureExplorer {
+selected : string
+architectures : Arch[]
}
BuildingBlock <.. AttentionDiagram : "used by"
ArchitectureExplorer --> BuildingBlock : "describes"
```

**Diagram sources**
- [ArchitecturePage.tsx:130-137](file://src/pages/ArchitecturePage.tsx#L130-L137)
- [ArchitecturePage.tsx:139-191](file://src/pages/ArchitecturePage.tsx#L139-L191)
- [ArchitecturePage.tsx:48-116](file://src/pages/ArchitecturePage.tsx#L48-L116)

**Section sources**
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)

### Text Generation
This stage explains how LLMs generate text token by token and compares deterministic and stochastic decoding strategies. It includes an interactive decoder that lets learners experiment with greedy search, beam search, top-k sampling, and top-p (nucleus) sampling, along with temperature scaling.

Key learning outcomes:
- Understand how decoding strategies influence output quality and diversity.
- Experiment with parameters like k and p to see their effects.
- Learn how temperature affects confidence and creativity.

Interactive elements:
- Strategy selector with parameter sliders for top-k and top-p.
- Probability bar visualization showing token distributions and highlighted candidates.
- Temperature slider demonstrating how temperature reshapes the probability distribution.

Pedagogical progression:
- Start with the concept of autoregressive generation.
- Compare decoding strategies and their trade-offs.
- Provide an interactive environment to explore parameters and observe outcomes.

```mermaid
sequenceDiagram
participant User as "Learner"
participant Decoder as "Interactive Decoding Demo"
participant Prob as "Probability Bars"
participant Output as "Selected Token"
User->>Decoder : Choose strategy (greedy/beam/topk/topp)
User->>Decoder : Adjust parameters (k/p)
Decoder->>Prob : Compute highlighted candidates
User->>Decoder : Click "Select/Sample Token"
Decoder-->>Output : Show selected token
Output-->>User : Feedback with visual cues
```

**Diagram sources**
- [TextGenerationPage.tsx:115-274](file://src/pages/TextGenerationPage.tsx#L115-L274)
- [TextGenerationPage.tsx:276-325](file://src/pages/TextGenerationPage.tsx#L276-L325)

**Section sources**
- [TextGenerationPage.tsx:1-326](file://src/pages/TextGenerationPage.tsx#L1-L326)

## Dependency Analysis
The pre-training pages share a common layout and UI primitives, while each stage encapsulates its own interactive logic. The navigation system defines the page IDs and groups them under the “Pre-Training” category. Progress tracking persists completion state across sessions.

```mermaid
graph LR
Nav["navigation.ts"] --> App["App.tsx"]
App --> DC["DataCollectionPage.tsx"]
App --> DCL["DataCleaningPage.tsx"]
App --> TK["TokenizationPage.tsx"]
App --> AR["ArchitecturePage.tsx"]
App --> TG["TextGenerationPage.tsx"]
Layout["PageLayout.tsx"] --> DC
Layout --> DCL
Layout --> TK
Layout --> AR
Layout --> TG
Progress["progress.tsx"] --> Layout
Btn["button.tsx"] --> Layout
Card["card.tsx"] --> Layout
```

**Diagram sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [button.tsx:1-54](file://src/components/ui/button.tsx#L1-L54)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)

**Section sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Performance Considerations
- Rendering performance: Interactive demos compute tokenization and probability distributions on the client. Keep datasets and visualizations reasonably sized to maintain responsiveness.
- Memory usage: Avoid storing large intermediate arrays during interactive computations; prefer recomputing on demand.
- Accessibility: Ensure interactive elements are keyboard navigable and screen-reader friendly.
- Progressive enhancement: Provide fallbacks for visualizations when JavaScript is disabled.

## Troubleshooting Guide
- Interactive tokenization does not update: Verify the input state and ensure the tokenization function is triggered on user input changes.
- Probability bars not highlighting: Confirm the candidate set computation for the selected strategy and parameter values.
- Temperature slider not changing distribution: Check that the temperature scaling and normalization logic are executed before rendering bars.
- Progress not saving: Ensure the progress provider wraps the app and that page IDs match navigation IDs.

**Section sources**
- [TokenizationPage.tsx:111-185](file://src/pages/TokenizationPage.tsx#L111-L185)
- [TextGenerationPage.tsx:115-274](file://src/pages/TextGenerationPage.tsx#L115-L274)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Conclusion
The pre-training phase educational content provides a structured, interactive pathway to understanding how LLMs learn from text through self-supervised learning. By progressing through Data Collection, Data Cleaning, Tokenization, Architecture, and Text Generation, learners gain both conceptual knowledge and practical skills. The shared layout and UI primitives ensure a consistent, engaging experience, while interactive demos reinforce key ideas. Instructors can leverage this material to teach data science and machine learning fundamentals grounded in modern LLM development.

## Appendices
- Pedagogical tips for instructors:
  - Use the “mark complete” feature to encourage structured learning and track progress.
  - Guide learners through each stage’s interactive elements, asking them to predict outcomes before revealing results.
  - Connect each stage to real-world datasets and models (e.g., Common Crawl, GPT, BPE tokenizers).
  - Encourage reflection on trade-offs (e.g., vocabulary size vs. sequence length, determinism vs. diversity).
- Suggested classroom activities:
  - Compare tokenization strategies using the interactive tokenizer.
  - Experiment with decoding parameters to observe differences in output quality and diversity.
  - Investigate attention weights in the architecture stage to understand context dependencies.