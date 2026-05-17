# Project Overview

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [index.html](file://index.html)
- [tailwind.config.ts](file://tailwind.config.ts)
- [src/App.tsx](file://src/App.tsx)
- [src/components/PageLayout.tsx](file://src/components/PageLayout.tsx)
- [src/components/Sidebar.tsx](file://src/components/Sidebar.tsx)
- [src/lib/navigation.ts](file://src/lib/navigation.ts)
- [src/lib/progress.tsx](file://src/lib/progress.tsx)
- [src/pages/OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [src/pages/DataCollectionPage.tsx](file://src/pages/DataCollectionPage.tsx)
- [src/pages/SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [src/pages/RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [src/pages/MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [src/pages/BenchmarksPage.tsx](file://src/pages/BenchmarksPage.tsx)
- [src/pages/ChatbotDesignPage.tsx](file://src/pages/ChatbotDesignPage.tsx)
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
LLM Playground is an interactive educational platform designed to make Large Language Model concepts accessible through hands-on exploration and visual learning. Its mission is to guide learners from foundational concepts to advanced topics such as pre-training, post-training, evaluation, and production chatbot design. The platform targets students, researchers, and developers who want a structured, progressive pathway into AI education with practical demonstrations and visual aids.

Educational philosophy:
- Progressive learning: The curriculum is organized into coherent stages—overview, pre-training, post-training, evaluation, and deployment—allowing learners to build understanding incrementally.
- Interactive visualizations: Each page presents concepts with cards, diagrams, and animated UI elements to support visual learning.
- Practical demonstrations: Real-world code examples and runnable snippets help learners connect theory to practice.
- Learner agency: Built-in completion tracking and progress visualization encourage active engagement and mastery.

## Project Structure
The project is a React-based single-page application built with Vite and styled with Tailwind CSS. The app is organized around a central navigation system and a page router that renders topic-specific educational pages. A progress provider tracks learner completion across pages, and a shared layout component standardizes content presentation.

```mermaid
graph TB
Root["index.html<br/>App entrypoint"] --> Main["src/main.tsx<br/>React root"]
Main --> App["src/App.tsx<br/>Routing and layout"]
App --> Sidebar["src/components/Sidebar.tsx<br/>Navigation and progress"]
App --> Layout["src/components/PageLayout.tsx<br/>Content wrapper and completion toggle"]
App --> Pages["src/pages/*.tsx<br/>Topic pages"]
App --> Progress["src/lib/progress.tsx<br/>Completion tracking"]
App --> Nav["src/lib/navigation.ts<br/>Nav tree and labels"]
Root --> Styles["tailwind.config.ts<br/>Theme and animations"]
```

**Diagram sources**
- [index.html:1-15](file://index.html#L1-L15)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [src/components/Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [src/components/PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)
- [src/lib/navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)

**Section sources**
- [package.json:1-32](file://package.json#L1-L32)
- [index.html:1-15](file://index.html#L1-L15)
- [tailwind.config.ts:1-117](file://tailwind.config.ts#L1-L117)
- [src/App.tsx:1-75](file://src/App.tsx#L1-L75)
- [src/components/PageLayout.tsx:1-124](file://src/components/PageLayout.tsx#L1-L124)
- [src/components/Sidebar.tsx:1-195](file://src/components/Sidebar.tsx#L1-L195)
- [src/lib/navigation.ts:1-97](file://src/lib/navigation.ts#L1-L97)
- [src/lib/progress.tsx:1-50](file://src/lib/progress.tsx#L1-L50)

## Core Components
- App shell and routing: Central orchestrator that maps URL/page IDs to React components, manages sidebar state, and wraps content in a progress provider.
- Navigation and sidebar: Hierarchical navigation tree with collapsible groups, progress indicators, and completion badges.
- Page layout: Standardized content container with hero images, section cards, and a completion toggle with visual feedback.
- Progress tracking: Global context that stores completed pages, toggles completion, and computes overall progress percentage.

Key responsibilities:
- App: Route resolution, sidebar state, and layout composition.
- Sidebar: Render navigation, show progress bar, reflect completion, and handle collapses.
- PageLayout: Provide consistent typography, spacing, and completion controls.
- ProgressProvider: Persist and compute completion state across sessions.

**Section sources**
- [src/App.tsx:18-31](file://src/App.tsx#L18-L31)
- [src/App.tsx:33-72](file://src/App.tsx#L33-L72)
- [src/components/Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [src/components/Sidebar.tsx:90-194](file://src/components/Sidebar.tsx#L90-L194)
- [src/components/PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [src/lib/progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)

## Architecture Overview
The application follows a modular, component-driven architecture:
- Routing: A page map in App.tsx resolves active page components.
- Navigation: A hierarchical nav tree defines the learning pathways and groups related topics.
- Layout: A reusable PageLayout composes content sections and completion controls.
- Persistence: A context provider stores completion state and calculates progress.
- Styling: Tailwind utilities and a custom theme define responsive layouts, gradients, and animations.

```mermaid
graph TB
subgraph "UI Shell"
A_App["App.tsx"]
A_Sidebar["Sidebar.tsx"]
A_Layout["PageLayout.tsx"]
end
subgraph "State"
S_Progress["progress.tsx"]
S_Nav["navigation.ts"]
end
subgraph "Pages"
P_Overview["OverviewPage.tsx"]
P_Data["DataCollectionPage.tsx"]
P_SFT["SFTPage.tsx"]
P_RLHF["RLHFPage.tsx"]
P_Metrics["MetricsPage.tsx"]
P_Bench["BenchmarksPage.tsx"]
P_Chat["ChatbotDesignPage.tsx"]
end
A_App --> A_Sidebar
A_App --> A_Layout
A_App --> S_Progress
A_App --> S_Nav
A_Sidebar --> S_Progress
A_Sidebar --> S_Nav
A_Layout --> P_Overview
A_Layout --> P_Data
A_Layout --> P_SFT
A_Layout --> P_RLHF
A_Layout --> P_Metrics
A_Layout --> P_Bench
A_Layout --> P_Chat
```

**Diagram sources**
- [src/App.tsx:18-31](file://src/App.tsx#L18-L31)
- [src/App.tsx:33-72](file://src/App.tsx#L33-L72)
- [src/components/Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [src/components/PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [src/lib/progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [src/lib/navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [src/pages/OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)
- [src/pages/DataCollectionPage.tsx:3-88](file://src/pages/DataCollectionPage.tsx#L3-L88)
- [src/pages/SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [src/pages/RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)
- [src/pages/MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)
- [src/pages/BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)
- [src/pages/ChatbotDesignPage.tsx:3-98](file://src/pages/ChatbotDesignPage.tsx#L3-L98)

## Detailed Component Analysis

### Overview and Learning Pathway
The Overview page introduces LLM fundamentals and outlines the four-stage pipeline: pre-training, post-training, evaluation, and deployment. It emphasizes key concepts such as self-supervised learning, transfer learning, emergent abilities, and scaling laws. This establishes a conceptual foundation for subsequent specialized pages.

Progression structure:
- Stage 1: Pre-Training (data collection, cleaning, tokenization, architecture, text generation)
- Stage 2: Post-Training (supervised fine-tuning, RL & RLHF)
- Stage 3: Evaluation (traditional metrics, benchmarks, human evaluation)
- Stage 4: Deployment (chatbot design and system architecture)

Target audience:
- Students: Structured pathway supports classroom or self-paced study.
- Researchers: Practical insights into training and evaluation workflows.
- Developers: Hands-on examples and system design guidance for production deployments.

**Section sources**
- [src/pages/OverviewPage.tsx:3-88](file://src/pages/OverviewPage.tsx#L3-L88)

### Pre-Training: Data Collection and Processing
This page explains how massive text corpora are gathered from the web and processed into training datasets. It covers manual crawling versus large-scale datasets like Common Crawl, and illustrates a simplified pipeline for extracting and filtering content.

Learning outcomes:
- Understand data sourcing strategies and trade-offs.
- Grasp the scale and diversity of training data.
- See a practical code example for processing WARC files.

**Section sources**
- [src/pages/DataCollectionPage.tsx:3-88](file://src/pages/DataCollectionPage.tsx#L3-L88)

### Post-Training: Supervised Fine-Tuning (SFT)
SFT transforms a base model into a helpful assistant by training on instruction-response pairs. The page contrasts pre- and post-training phases, describes training data formats, and highlights techniques like LoRA, QLoRA, and chat templates.

Learning outcomes:
- Learn the purpose and mechanics of instruction tuning.
- Compare data sources and adaptation techniques.
- Understand practical fine-tuning strategies.

**Section sources**
- [src/pages/SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)

### Post-Training: Reinforcement Learning and RLHF
RLHF aligns models with human preferences using reinforcement learning. The page explains the alignment problem, the RLHF pipeline, reward modeling, and modern algorithms like PPO, DPO, GRPO, and rule-based RL for verifiable tasks.

Learning outcomes:
- Comprehend the alignment challenge and RLHF motivation.
- Explore algorithmic approaches and trade-offs.
- Understand reward design for verifiable tasks.

**Section sources**
- [src/pages/RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

### Evaluation: Traditional Metrics and Benchmarks
Automated metrics (perplexity, BLEU, ROUGE, BERTScore) and standardized benchmarks (MMLU, HumanEval, GSM8K, ARC) provide quantitative measures of model quality. The page explains formulas, use cases, and limitations of each metric and benchmark.

Learning outcomes:
- Evaluate model performance using multiple lenses.
- Understand strengths and pitfalls of automated metrics.
- Compare models across diverse tasks and domains.

**Section sources**
- [src/pages/MetricsPage.tsx:3-102](file://src/pages/MetricsPage.tsx#L3-L102)
- [src/pages/BenchmarksPage.tsx:64-167](file://src/pages/BenchmarksPage.tsx#L64-L167)

### Deployment: Chatbot System Design
A production chatbot integrates multiple layers: safety moderation, retrieval-augmented generation, context window management, tool use, and inference optimization. The page also covers prompt engineering patterns and operational considerations.

Learning outcomes:
- Design a full-stack chatbot architecture.
- Apply prompt engineering techniques for reliability.
- Plan for latency, cost, and reliability in production.

**Section sources**
- [src/pages/ChatbotDesignPage.tsx:3-98](file://src/pages/ChatbotDesignPage.tsx#L3-L98)

### Interactive Visualizations and Practical Demonstrations
- Animated progress bar and completion toggles reinforce learning momentum.
- Code blocks and runnable examples illustrate practical implementation.
- Interactive demos (e.g., preference selection) engage learners and clarify concepts.

**Section sources**
- [src/components/PageLayout.tsx:54-77](file://src/components/PageLayout.tsx#L54-L77)
- [src/components/Sidebar.tsx:54-71](file://src/components/Sidebar.tsx#L54-L71)
- [src/pages/RLHFPage.tsx:123-176](file://src/pages/RLHFPage.tsx#L123-L176)
- [src/pages/MetricsPage.tsx:51-78](file://src/pages/MetricsPage.tsx#L51-L78)
- [src/pages/BenchmarksPage.tsx:82-139](file://src/pages/BenchmarksPage.tsx#L82-L139)

## Dependency Analysis
The application’s runtime dependencies include React, React Router, and UI libraries for styling and icons. Build-time dependencies include TypeScript, Vite, Tailwind CSS, and PostCSS. The navigation and progress modules are shared across components to maintain consistency.

```mermaid
graph LR
Pkg["package.json<br/>Runtime deps"] --> R["react"]
Pkg --> RDOM["react-dom"]
Pkg --> RR["react-router-dom"]
Pkg --> UI["lucide-react"]
Pkg --> TW["tailwind-merge"]
Pkg --> TWA["tailwindcss-animate"]
Dev["Dev deps"] --> TS["typescript"]
Dev --> VITE["vite"]
Dev --> TWC["tailwindcss"]
Dev --> POST["postcss"]
Dev --> RACT["@vitejs/plugin-react"]
```

**Diagram sources**
- [package.json:11-30](file://package.json#L11-L30)

**Section sources**
- [package.json:11-30](file://package.json#L11-L30)

## Performance Considerations
- Client-side rendering: Keep pages lightweight; defer heavy computations to background threads or Web Workers if needed.
- Bundle size: Prefer tree-shaking and lazy loading for optional features.
- Rendering: Use memoization and controlled re-renders to avoid unnecessary updates.
- Animations: Tailwind animations are performant, but minimize excessive concurrent animations on lower-end devices.
- Accessibility: Ensure keyboard navigation and screen reader compatibility for inclusive education.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Navigation not updating: Verify page IDs match between navigation tree and page map.
- Progress not saving: Confirm ProgressProvider wraps the app and useProgress is used inside page components.
- Sidebar collapse glitches: Check Tailwind classes and CSS variable availability for gradients.
- Missing icons: Ensure Lucide React icons are imported and used consistently.

**Section sources**
- [src/App.tsx:18-31](file://src/App.tsx#L18-L31)
- [src/lib/progress.tsx:45-49](file://src/lib/progress.tsx#L45-L49)
- [src/components/Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [src/lib/navigation.ts:18-23](file://src/lib/navigation.ts#L18-L23)

## Conclusion
LLM Playground delivers a cohesive, visually engaging educational experience that progresses from foundational concepts to advanced deployment strategies. By combining structured learning pathways, interactive visualizations, and practical demonstrations, it serves as a valuable resource for students, researchers, and developers seeking to master LLM technologies.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Technology Stack Overview
- Frontend framework: React with TypeScript
- Routing: React Router
- Styling: Tailwind CSS with custom theme and animations
- Icons: Lucide React
- Build tooling: Vite
- UI primitives: Tailwind merge and animate utilities

**Section sources**
- [package.json:11-30](file://package.json#L11-L30)
- [tailwind.config.ts:18-111](file://tailwind.config.ts#L18-L111)
- [index.html:7-8](file://index.html#L7-L8)

### Progressive Learning Path Details
- Overview: Foundations and pipeline stages
- Pre-Training: Data collection, cleaning, tokenization, architecture, text generation
- Post-Training: SFT, RLHF
- Evaluation: Metrics, benchmarks, human evaluation
- Deployment: Chatbot design and system architecture

**Section sources**
- [src/pages/OverviewPage.tsx:37-64](file://src/pages/OverviewPage.tsx#L37-L64)
- [src/lib/navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)