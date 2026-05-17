# Learning Pathway Overview

<cite>
**Referenced Files in This Document**
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [App.tsx](file://src/App.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [progress.tsx](file://src/lib/progress.tsx)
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
This document describes the LLM Playground learning pathway as implemented in the codebase. The curriculum is organized as a four-phase educational journey that progresses from foundational concepts to practical deployment. It emphasizes progressive complexity and hands-on, interactive learning through guided pages and embedded demos. The four main stages are:
- LLM Overview & Foundations
- Pre-Training Pipeline
- Post-Training Methods
- Evaluation & Deployment

Each phase builds upon prior knowledge and connects learners to real-world applications, supported by a navigation system that groups related topics and tracks learner progress.

## Project Structure
The application is a React-based single-page app with a sidebar-driven navigation system. Pages are grouped by learning stage and mapped to URLs for direct access. The navigation defines four top-level categories, each containing subtopics that form the learning pathway.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.tsx"]
NAV["navigation.ts"]
SIDEBAR["Sidebar.tsx"]
PROGRESS["progress.tsx"]
end
subgraph "Learning Stages"
OVERVIEW["OverviewPage.tsx"]
PRETRAIN["Pre-Training Group"]
POSTTRAIN["Post-Training Group"]
EVAL["Evaluation Group"]
DEPLOY["Chatbot Design"]
end
APP --> SIDEBAR
APP --> OVERVIEW
NAV --> SIDEBAR
PROGRESS --> SIDEBAR
PRETRAIN --- DC["DataCollectionPage.tsx"]
PRETRAIN --- DCL["DataCleaningPage.tsx"]
PRETRAIN --- TOK["TokenizationPage.tsx"]
PRETRAIN --- ARCH["ArchitecturePage.tsx"]
PRETRAIN --- GEN["TextGenerationPage.tsx"]
POSTTRAIN --- SFT["SFTPage.tsx"]
POSTTRAIN --- RLHF["RLHFPage.tsx"]
EVAL --- METRICS["MetricsPage.tsx"]
EVAL --- BENCH["BenchmarksPage.tsx"]
EVAL --- HUMEVAL["HumanEvalPage.tsx"]
DEPLOY --- CHAT["ChatbotDesignPage.tsx"]
```

**Diagram sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Core Components
- Navigation and grouping: The navigation module defines four top-level groups (Overview, Pre-Training, Post-Training, Evaluation, Chatbot Design) and organizes subtopics under each. This structure forms the backbone of the learning pathway.
- Sidebar and progress tracking: The sidebar displays the current stage and subtopics, shows completion indicators, and integrates a global progress bar computed from the total number of pages.
- Page routing: The application maps route IDs to page components, enabling direct navigation to any stage or subtopic.

Pedagogical approach:
- Progressive complexity: Each stage introduces prerequisites before advancing to specialized topics (e.g., tokenization after architecture).
- Hands-on interactivity: Many pages embed interactive demos (e.g., tokenization, decoding, preference selection) to reinforce concepts.
- Real-world connections: Topics link to practical applications (e.g., chatbot system design, benchmarks, RLHF).

**Section sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

## Architecture Overview
The learning pathway is structured as a staged curriculum. The Overview page establishes foundational concepts and outlines the pipeline. Subsequent stages drill into each phase with dedicated pages and interactive elements.

```mermaid
flowchart TD
START(["Start"]) --> OVERVIEW["LLM Overview & Foundations<br/>OverviewPage.tsx"]
OVERVIEW --> PIPELINE["Pipeline Overview<br/>Pre-Training → Post-Training → Evaluation → Deployment"]
PIPELINE --> PRE["Pre-Training<br/>DataCollection → DataCleaning → Tokenization → Architecture → TextGeneration"]
PRE --> POST["Post-Training<br/>SFT → RLHF"]
POST --> EVAL["Evaluation<br/>Metrics → Benchmarks → Human Evaluation"]
EVAL --> DEPLOY["Deployment<br/>Chatbot Design"]
DEPLOY --> END(["End"])
```

**Diagram sources**
- [OverviewPage.tsx:37-63](file://src/pages/OverviewPage.tsx#L37-L63)
- [DataCollectionPage.tsx:3-36](file://src/pages/DataCollectionPage.tsx#L3-L36)
- [DataCleaningPage.tsx:3-44](file://src/pages/DataCleaningPage.tsx#L3-L44)
- [TokenizationPage.tsx:5-98](file://src/pages/TokenizationPage.tsx#L5-L98)
- [ArchitecturePage.tsx:48-127](file://src/pages/ArchitecturePage.tsx#L48-L127)
- [TextGenerationPage.tsx:6-80](file://src/pages/TextGenerationPage.tsx#L6-L80)
- [SFTPage.tsx:3-110](file://src/pages/SFTPage.tsx#L3-L110)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)
- [MetricsPage.tsx:3-101](file://src/pages/MetricsPage.tsx#L3-L101)
- [BenchmarksPage.tsx:64-166](file://src/pages/BenchmarksPage.tsx#L64-L166)
- [HumanEvalPage.tsx:14-124](file://src/pages/HumanEvalPage.tsx#L14-L124)
- [ChatbotDesignPage.tsx:3-97](file://src/pages/ChatbotDesignPage.tsx#L3-L97)

## Detailed Component Analysis

### LLM Overview & Foundations
- Purpose: Introduce core ideas, the pipeline, and foundational concepts.
- Key elements:
  - Pipeline steps: Pre-Training, Post-Training, Evaluation, Deployment.
  - Key concepts: Self-supervised learning, transfer learning, emergent abilities, scaling laws.
- Pedagogy: Concept cards and pipeline steps scaffold understanding before diving into technical details.

Recommended prerequisite knowledge:
- Basic familiarity with machine learning and neural networks.
- Understanding of text processing and tokenization is helpful but reinforced in later stages.

**Section sources**
- [OverviewPage.tsx:3-87](file://src/pages/OverviewPage.tsx#L3-L87)

### Pre-Training Pipeline
This stage covers the foundational data and model preparation pipeline.

1) Data Collection
- Focus: Gathering massive text corpora from the web and curated sources.
- Highlights: Manual crawling, Common Crawl, data source mix (web pages, books, code, etc.), and a simplified processing pipeline example.

2) Data Cleaning
- Focus: Quality assurance and safety.
- Highlights: Importance of cleaning, datasets (RefinedWeb, Dolma, FineWeb), techniques (deduplication, quality filtering, content filtering, language identification).

3) Tokenization
- Focus: Breaking text into tokens and understanding subword strategies.
- Highlights: Interactive tokenizer demo, BPE algorithm, common tokenizers (GPT-2/3 BPE, SentencePiece, tiktoken, WordPiece).

4) Architecture
- Focus: Neural network foundations and Transformer innovations.
- Highlights: Building blocks (embedding, attention, feed-forward, normalization), architecture explorer (Transformer, GPT family, DeepSeek, Qwen, Gemma), attention mechanism visualization.

5) Text Generation
- Focus: How models generate text and decoding strategies.
- Highlights: Deterministic vs stochastic strategies, interactive decoding demo, temperature scaling, comparison table.

Practical connections:
- Real-world applications: Training data hygiene impacts model safety and performance; tokenization affects model efficiency and coverage; attention mechanisms enable long-range dependencies.

**Section sources**
- [DataCollectionPage.tsx:3-88](file://src/pages/DataCollectionPage.tsx#L3-L88)
- [DataCleaningPage.tsx:3-71](file://src/pages/DataCleaningPage.tsx#L3-L71)
- [TokenizationPage.tsx:5-98](file://src/pages/TokenizationPage.tsx#L5-L98)
- [ArchitecturePage.tsx:48-127](file://src/pages/ArchitecturePage.tsx#L48-L127)
- [TextGenerationPage.tsx:6-80](file://src/pages/TextGenerationPage.tsx#L6-L80)

### Post-Training Methods
This stage focuses on aligning pre-trained models with human intent and preferences.

1) Supervised Fine-Tuning (SFT)
- Focus: Transforming a base model into a helpful, instruction-following assistant.
- Highlights: Before/after phases, training data format (chat templates), data sources (human-written, model-generated, existing NLP datasets, self-instruct), techniques (LoRA, QLoRA, full fine-tuning, chat templates).

2) Reinforcement Learning & RLHF
- Focus: Aligning models with human preferences using RL.
- Highlights: Alignment problem, reward model training, RL algorithms (PPO, DPO, GRPO, REINFORCE/rule-based), verifiable tasks and reward design.

Real-world connections:
- Production systems often combine SFT and RLHF; modern approaches leverage verifiable tasks to reduce reliance on human feedback.

**Section sources**
- [SFTPage.tsx:3-110](file://src/pages/SFTPage.tsx#L3-L110)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

### Evaluation & Deployment
This stage covers measuring performance and designing production systems.

1) Evaluation
- Traditional Metrics: Perplexity, BLEU, ROUGE, BERTScore, with formulas and limitations.
- Benchmarks: Task-specific suites (MMLU, HumanEval, GSM8K, ARC), category grouping, and leaderboard exploration.
- Human Evaluation: Pairwise comparisons, Elo-based leaderboards, evaluation challenges.

2) Deployment
- Chatbot System Design: System architecture overview, core components (system prompt, safety/moderation, RAG, context window management, tool use/function calling, inference optimization), prompt engineering patterns, and production considerations (latency, cost, reliability).

Real-world connections:
- Evaluations inform model selection and iteration; deployment integrates safety, performance, and user experience.

**Section sources**
- [MetricsPage.tsx:3-101](file://src/pages/MetricsPage.tsx#L3-L101)
- [BenchmarksPage.tsx:64-166](file://src/pages/BenchmarksPage.tsx#L64-L166)
- [HumanEvalPage.tsx:14-124](file://src/pages/HumanEvalPage.tsx#L14-L124)
- [ChatbotDesignPage.tsx:3-97](file://src/pages/ChatbotDesignPage.tsx#L3-L97)

### Conceptual Overview
The learning pathway follows a natural progression:
- Foundational concepts establish mental models.
- Pre-Training builds technical competence in data and model fundamentals.
- Post-Training introduces alignment techniques grounded in human preferences.
- Evaluation and Deployment connect theory to measurable outcomes and production systems.

```mermaid
flowchart LR
F["Foundations"] --> PT["Pre-Training"]
PT --> PTT["Post-Training"]
PTT --> EV["Evaluation"]
EV --> DEP["Deployment"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Dependency Analysis
The navigation module defines the hierarchical grouping of learning topics. The sidebar consumes navigation data to render the menu and completion indicators. The progress provider computes overall progress based on page completion. The app maps route IDs to page components for rendering.

```mermaid
graph TB
NAV["navigation.ts"]
SIDEBAR["Sidebar.tsx"]
PROGRESS["progress.tsx"]
APP["App.tsx"]
NAV --> SIDEBAR
PROGRESS --> SIDEBAR
APP --> SIDEBAR
APP --> |"pageMap"| APP
```

**Diagram sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

**Section sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

## Performance Considerations
- Learner engagement: Interactive demos (tokenization, decoding, preference selection) improve comprehension and retention.
- Navigation efficiency: Collapsible sidebar and progress tracking help learners navigate large curricula without disorientation.
- Practical relevance: Emphasizing verifiable tasks and production considerations ensures learners understand real-world trade-offs.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Navigation issues: Verify that the page ID exists in the navigation map and that the corresponding component is imported in the app.
- Progress tracking: Ensure the page ID is included in the navigation’s page list so progress is calculated correctly.
- Sidebar responsiveness: Confirm that the sidebar receives the active page and toggle handlers from the app.

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:69-81](file://src/lib/navigation.ts#L69-L81)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

## Conclusion
The LLM Playground organizes learning into a coherent, progressive pathway that moves from foundational concepts to practical deployment. The modular page structure, interactive elements, and structured navigation support both self-paced and instructor-led learning. Educators can use the four-stage framework to sequence lessons, assign readings, and integrate assessments aligned with the curriculum’s learning objectives.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Optimal Learning Sequences
- Self-paced learners: Follow the sidebar order within each stage, completing prerequisite pages before moving to advanced topics.
- Classroom instruction: Use the four-stage structure to plan weekly topics, assigning pre-reading (Overview, Pre-Training) and project work (Post-Training, Evaluation, Deployment).

Prerequisites by stage:
- Pre-Training: Basic ML and text processing concepts.
- Post-Training: Understanding of pre-training pipeline and instruction tuning.
- Evaluation: Familiarity with metrics and benchmarks.
- Deployment: Knowledge of evaluation outcomes and system design.

[No sources needed since this section provides general guidance]