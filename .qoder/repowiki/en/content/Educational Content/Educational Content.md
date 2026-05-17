# Educational Content

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [DataCleaningPage.tsx](file://src/pages/DataCleaningPage.tsx)
- [TokenizationPage.tsx](file://src/pages/TokenizationPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
- [SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [BenchmarksPage.tsx](file://src/pages/BenchmarksPage.tsx)
- [HumanEvalPage.tsx](file://src/pages/HumanEvalPage.tsx)
- [ChatbotDesignPage.tsx](file://src/pages/ChatbotDesignPage.tsx)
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
This document explains the educational content architecture of the LLM Playground, focusing on how the learning pathway is designed across three major phases: Pre-Training, Post-Training, and Evaluation. The curriculum follows a pedagogical approach that progresses from foundational concepts to advanced techniques, integrating hands-on interactive experiences. Learners move through topics spanning data collection and cleaning, tokenization, model architecture, text generation, supervised fine-tuning, reinforcement learning, metrics, benchmarks, human evaluation, and chatbot system design. Each page is structured to combine conceptual explanations with interactive visualizations and practical demonstrations to reinforce understanding.

## Project Structure
The application is a React-based single-page app organized around a central navigation tree that groups learning topics into coherent pathways. The main entry renders the application shell, manages active page selection, and hosts the sidebar navigation and progress tracking.

```mermaid
graph TB
A["main.tsx<br/>Bootstraps app"] --> B["App.tsx<br/>Routing and layout"]
B --> C["Sidebar.tsx<br/>Navigation tree"]
B --> D["Page Layout<br/>PageLayout.tsx"]
B --> E["Progress Tracking<br/>progress.tsx"]
C --> F["navigation.ts<br/>Nav items and grouping"]
D --> G["OverviewPage.tsx"]
D --> H["DataCollectionPage.tsx"]
D --> I["DataCleaningPage.tsx"]
D --> J["TokenizationPage.tsx"]
D --> K["ArchitecturePage.tsx"]
D --> L["TextGenerationPage.tsx"]
D --> M["SFTPage.tsx"]
D --> N["RLHFPage.tsx"]
D --> O["MetricsPage.tsx"]
D --> P["BenchmarksPage.tsx"]
D --> Q["HumanEvalPage.tsx"]
D --> R["ChatbotDesignPage.tsx"]
```

**Diagram sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)
- [DataCollectionPage.tsx:3-89](file://src/pages/DataCollectionPage.tsx#L3-L89)
- [DataCleaningPage.tsx:3-71](file://src/pages/DataCleaningPage.tsx#L3-L71)
- [TokenizationPage.tsx:5-98](file://src/pages/TokenizationPage.tsx#L5-L98)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)
- [TextGenerationPage.tsx:6-81](file://src/pages/TextGenerationPage.tsx#L6-L81)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-88](file://src/pages/RLHFPage.tsx#L5-L88)
- [MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)
- [ChatbotDesignPage.tsx:3-98](file://src/pages/ChatbotDesignPage.tsx#L3-L98)

**Section sources**
- [main.tsx:1-11](file://src/main.tsx#L1-L11)
- [App.tsx:18-42](file://src/App.tsx#L18-L42)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Core Components
- Application shell and routing: Centralizes page selection and layout rendering.
- Navigation and sidebar: Presents a hierarchical menu grouped by Pre-Training, Post-Training, Evaluation, and Chatbot Design, with progress indicators.
- Progress tracking: Maintains completion state per page and computes overall progress percentage.
- Page layout: Provides reusable SectionCard and CodeBlock components to structure content consistently across pages.

Learning objectives per major phase:
- Pre-Training: Understand data acquisition, cleaning, tokenization, architecture fundamentals, and text generation mechanics.
- Post-Training: Learn supervised fine-tuning and reinforcement learning from human feedback (RLHF), including reward modeling and algorithmic approaches.
- Evaluation: Grasp traditional metrics, standardized benchmarks, and human evaluation methodologies.
- Chatbot Design: Comprehend end-to-end system design including safety, retrieval-augmented generation, prompt engineering, and production considerations.

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Architecture Overview
The educational architecture mirrors the LLM lifecycle. The sidebar organizes content into four pillars:
- LLM Overview: Foundational concepts and pipeline overview.
- Pre-Training: Data collection, cleaning, tokenization, architecture, and text generation.
- Post-Training: Supervised fine-tuning and RLHF.
- Evaluation: Traditional metrics, benchmarks, and human evaluation.
- Chatbot Design: Full-system design and deployment considerations.

```mermaid
graph TB
subgraph "Learning Pathways"
A["Pre-Training<br/>Data Collection → Cleaning → Tokenization → Architecture → Text Generation"]
B["Post-Training<br/>SFT → RLHF"]
C["Evaluation<br/>Metrics → Benchmarks → Human Evaluation"]
D["Chatbot Design<br/>System Architecture → Safety → RAG → Prompt Engineering → Production"]
end
E["Overview"] --> A
E --> B
E --> C
E --> D
```

**Diagram sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [OverviewPage.tsx:37-63](file://src/pages/OverviewPage.tsx#L37-L63)

## Detailed Component Analysis

### Overview Page
- Purpose: Introduces LLM fundamentals, the pipeline stages, and key concepts.
- Pedagogy: Uses concise cards for statistics, pipeline steps, and concept highlights to scaffold understanding.
- Outcomes: Learners grasp the big picture and the rationale for each stage.

**Section sources**
- [OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)

### Data Collection
- Topics: Web crawling strategies, Common Crawl ingestion, and data source composition.
- Interactivity: Includes a code block demonstrating a simplified WARC processing pipeline.
- Learning outcomes: Understand scale, quality trade-offs, and practical ingestion techniques.

**Section sources**
- [DataCollectionPage.tsx:3-89](file://src/pages/DataCollectionPage.tsx#L3-L89)

### Data Cleaning
- Topics: Importance of quality, representative datasets (RefinedWeb, Dolma, FineWeb), and cleaning techniques (deduplication, quality filtering, content filtering, language identification).
- Interactivity: Visual bars for data reduction metrics and step-by-step dataset pipelines.
- Learning outcomes: Recognize the impact of data hygiene on model behavior and safety.

**Section sources**
- [DataCleaningPage.tsx:3-71](file://src/pages/DataCleaningPage.tsx#L3-L71)

### Tokenization
- Topics: Subword tokenization, Byte-Pair Encoding (BPE), and comparative analysis of tokenizers.
- Interactivity: An interactive tokenizer demo that splits user input into subword tokens and displays token counts.
- Learning outcomes: Understand tokenization mechanics, trade-offs, and practical effects on model inputs.

```mermaid
flowchart TD
Start(["User enters text"]) --> Tokenize["Tokenize using simplified BPE"]
Tokenize --> Split["Split into subword units"]
Split --> Display["Display tokens with color-coded badges"]
Display --> End(["User observes tokenization"])
```

**Diagram sources**
- [TokenizationPage.tsx:111-185](file://src/pages/TokenizationPage.tsx#L111-L185)

**Section sources**
- [TokenizationPage.tsx:5-98](file://src/pages/TokenizationPage.tsx#L5-L98)

### Architecture
- Topics: Neural network foundations, Transformer architecture, and modern variants (GPT, DeepSeek, Qwen, Gemma).
- Interactivity: Architecture explorer with selectable models and an animated attention visualization.
- Learning outcomes: Comprehend attention mechanisms, architectural innovations, and comparative strengths.

```mermaid
classDiagram
class ArchitectureExplorer {
+select(id)
+render()
}
class AttentionVisualization {
+hover(tokenIndex)
+render()
}
ArchitectureExplorer --> AttentionVisualization : "drives"
```

**Diagram sources**
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)

**Section sources**
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)

### Text Generation
- Topics: Decoding strategies (greedy, beam, top-k, top-p), temperature scaling, and quality/diversity/speed trade-offs.
- Interactivity: Interactive decoding demo with adjustable parameters and probabilistic token selection.
- Learning outcomes: Understand how decoding affects output quality and diversity.

```mermaid
sequenceDiagram
participant U as "User"
participant D as "InteractiveDecoding"
participant V as "Vocabulary"
U->>D : "Select strategy and adjust params"
D->>V : "Compute highlighted candidates"
U->>D : "Trigger token selection"
D->>V : "Sample from candidates"
V-->>D : "Selected token"
D-->>U : "Show selected token and update UI"
```

**Diagram sources**
- [TextGenerationPage.tsx:115-274](file://src/pages/TextGenerationPage.tsx#L115-L274)

**Section sources**
- [TextGenerationPage.tsx:6-81](file://src/pages/TextGenerationPage.tsx#L6-L81)

### Supervised Fine-Tuning (SFT)
- Topics: Instruction tuning pipeline, training data formats, data sources, and adaptation techniques (LoRA, QLoRA, full fine-tuning, chat templates).
- Interactivity: Structured cards and code examples for instruction format.
- Learning outcomes: Learn how to prepare and train alignment-focused models.

**Section sources**
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)

### RL & RLHF
- Topics: Alignment problem, reward modeling, RL algorithms (PPO, DPO, GRPO, REINFORCE), and verifiable reward design.
- Interactivity: Preference comparison demo and algorithm comparison cards.
- Learning outcomes: Understand human feedback loops and modern alignment techniques.

```mermaid
flowchart TD
A["Collect comparisons"] --> B["Train reward model"]
B --> C["RL optimization (policy)"]
C --> D["Iterate"]
D --> A
```

**Diagram sources**
- [RLHFPage.tsx:90-121](file://src/pages/RLHFPage.tsx#L90-L121)

**Section sources**
- [RLHFPage.tsx:5-88](file://src/pages/RLHFPage.tsx#L5-L88)

### Traditional Metrics
- Topics: Perplexity, BLEU, ROUGE, BERTScore, and limitations of automated metrics.
- Interactivity: Code example for perplexity calculation and limitation cards.
- Learning outcomes: Evaluate model quality with appropriate quantitative measures and recognize pitfalls.

**Section sources**
- [MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)

### Benchmarks
- Topics: Standardized tasks (MMLU, HumanEval, GSM8K, ARC), leaderboard exploration, and categories of benchmarks.
- Interactivity: Benchmark explorer with animated score bars and category cards.
- Learning outcomes: Compare models across knowledge, reasoning, code, and instruction-following tasks.

**Section sources**
- [BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)

### Human Evaluation
- Topics: Human evaluation methods (pairwise, Likert scale, task completion), leaderboards (Elo), and evaluation challenges.
- Interactivity: Leaderboard table and method cards.
- Learning outcomes: Understand the value and constraints of human judgment in evaluation.

**Section sources**
- [HumanEvalPage.tsx:14-125](file://src/pages/HumanEvalPage.tsx#L14-L125)

### Chatbot Design
- Topics: System architecture layers, core components (safety, RAG, context management, tool use), prompt engineering patterns, and production considerations.
- Interactivity: Architectural diagram and pattern cards with examples.
- Learning outcomes: Design robust, scalable, and safe chatbot systems.

**Section sources**
- [ChatbotDesignPage.tsx:3-98](file://src/pages/ChatbotDesignPage.tsx#L3-L98)

## Dependency Analysis
The application’s educational content depends on a small set of cohesive modules:
- App.tsx orchestrates page selection and renders the active page.
- Sidebar.tsx consumes navigation.ts and progress.tsx to render the menu and completion indicators.
- Each page module is self-contained, relying on shared layout components (PageLayout.tsx) and UI primitives (Button, Card).

```mermaid
graph LR
App["App.tsx"] --> Sidebar["Sidebar.tsx"]
App --> PageLayout["PageLayout.tsx"]
Sidebar --> Nav["navigation.ts"]
Sidebar --> Progress["progress.tsx"]
App --> Pages["All Page Modules"]
Pages --> PageLayout
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

## Performance Considerations
- Progressive complexity: Each page introduces concepts incrementally, supported by interactive demos that reduce cognitive load.
- Visual learning: Attention diagrams, animated bars, and explorers help learners grasp abstract ideas quickly.
- Practical grounding: Code blocks and runnable demos connect theory to practice, aiding retention and transfer.
- Navigation efficiency: Collapsible sidebar and progress tracking minimize navigation overhead and support spaced repetition learning.

## Troubleshooting Guide
- Navigation issues: Ensure the active page matches a registered route in the page map and that navigation.ts includes the page id.
- Progress tracking: Verify that the page id exists in the navigation list and that the progress provider wraps the app.
- Interactive components: Confirm that stateful components (e.g., interactive decoders, tokenizers) are initialized with default values and that event handlers update state correctly.

**Section sources**
- [App.tsx:18-42](file://src/App.tsx#L18-L42)
- [navigation.ts:69-93](file://src/lib/navigation.ts#L69-L93)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Conclusion
The LLM Playground’s educational architecture delivers a structured, progressive learning experience across the entire LLM lifecycle. By combining conceptual explanations with interactive visualizations and practical demonstrations, learners can build both intuition and competence. Educators can leverage the modular page structure and progress tracking to design guided curricula, while learners benefit from clear pathways, immediate feedback, and hands-on engagement.

## Appendices

### Learning Objectives by Topic Area
- Pre-Training
  - Data Collection: Describe web crawling and Common Crawl ingestion; outline data source composition.
  - Data Cleaning: Explain deduplication, quality filtering, content filtering, and language identification.
  - Tokenization: Compare tokenization strategies and implement a simplified BPE tokenizer.
  - Architecture: Outline neural network foundations and attention mechanisms; compare modern architectures.
  - Text Generation: Choose decoding strategies; apply temperature scaling; interpret trade-offs.
- Post-Training
  - SFT: Format instruction data; describe LoRA/QLoRA; explain chat templates.
  - RLHF: Train reward models; optimize policies with PPO/DPO/GRPO; design verifiable rewards.
- Evaluation
  - Metrics: Compute and interpret perplexity, BLEU, ROUGE, and BERTScore; identify limitations.
  - Benchmarks: Compare models across knowledge, reasoning, code, and instruction-following tasks.
  - Human Evaluation: Conduct pairwise comparisons; understand Elo leaderboards and challenges.
- Chatbot Design
  - System Design: Build layered architectures; integrate safety, RAG, and tool use.
  - Prompt Engineering: Apply few-shot, chain-of-thought, ReAct, and structured output patterns.
  - Production: Address latency, cost, and reliability concerns.

### Pedagogical Approach Summary
- Progressive Complexity: Start with high-level concepts, then drill down into specifics with interactive tools.
- Hands-On Learning: Use live demos to let learners experiment with parameters and observe outcomes.
- Visual Thinking: Employ diagrams and animations to make abstract concepts tangible.
- Practical Alignment: Tie theory to runnable code and real-world system design.