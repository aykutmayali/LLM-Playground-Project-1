# Post-Training Phase

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [OverviewPage.tsx](file://src/pages/OverviewPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [Sidebar.tsx](file://src/components/Sidebar.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [progress.tsx](file://src/lib/progress.tsx)
- [utils.ts](file://src/lib/utils.ts)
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
This document explains the post-training phase of large language models with a focus on two core methods: Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF). It describes how these techniques align models with human preferences and improve task-specific performance, and it synthesizes the interactive learning elements that help learners understand instruction tuning and reward modeling. The content is grounded in the educational materials and interactive components of the application.

## Project Structure
The application organizes learning content into modular pages, with a central routing mechanism and a sidebar-based navigation system. The post-training section is composed of dedicated pages for SFT and RLHF, complemented by an overview page that places post-training within the broader LLM pipeline.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.tsx"]
NAV["navigation.ts"]
PROV["progress.tsx"]
UTIL["utils.ts"]
end
subgraph "UI Components"
SIDEBAR["Sidebar.tsx"]
PAGE_LAYOUT["PageLayout.tsx"]
end
subgraph "Pages"
OVERVIEW["OverviewPage.tsx"]
SFT["SFTPage.tsx"]
RLHF["RLHFPage.tsx"]
end
APP --> SIDEBAR
APP --> PAGE_LAYOUT
APP --> OVERVIEW
APP --> SFT
APP --> RLHF
NAV --> SIDEBAR
PROV --> SIDEBAR
PROV --> PAGE_LAYOUT
UTIL --> SIDEBAR
```

**Diagram sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [OverviewPage.tsx:3-87](file://src/pages/OverviewPage.tsx#L3-L87)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [OverviewPage.tsx:3-87](file://src/pages/OverviewPage.tsx#L3-L87)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

## Core Components
- App routing and navigation: Centralizes page selection and scroll behavior.
- Sidebar: Hierarchical navigation with progress tracking and completion indicators.
- PageLayout: Standardized layout with hero imagery, section cards, and completion toggles.
- Post-training pages: SFT and RLHF pages provide pedagogical content, data formats, techniques, and interactive demos.

Key responsibilities:
- App.tsx: Maps page IDs to components and manages active page state.
- Sidebar.tsx: Renders hierarchical navigation and completion badges.
- PageLayout.tsx: Provides consistent page scaffolding and completion UI.
- SFTPage.tsx: Explains instruction tuning, training data formats, data sources, and techniques.
- RLHFPage.tsx: Explains the alignment problem, reward modeling, RL algorithms, and verifiable tasks.

**Section sources**
- [App.tsx:33-72](file://src/App.tsx#L33-L72)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

## Architecture Overview
The post-training phase bridges pre-trained language models and task-specific deployment. It comprises:
- Supervised Fine-Tuning (SFT): Transforms a base model into a helpful assistant by training on instruction-response pairs.
- Reinforcement Learning from Human Feedback (RLHF): Aligns the model with human preferences using reward modeling and policy optimization.

```mermaid
graph TB
BASE["Base Model"]
SFT["Supervised Fine-Tuning<br/>Instruction Tuning"]
RM["Reward Model<br/>Preference Learning"]
RL["Reinforcement Learning<br/>Policy Optimization"]
CHAT["Aligned Assistant"]
BASE --> SFT
SFT --> CHAT
CHAT --> RM
RM --> RL
RL --> CHAT
```

**Diagram sources**
- [SFTPage.tsx:10-36](file://src/pages/SFTPage.tsx#L10-L36)
- [RLHFPage.tsx:12-19](file://src/pages/RLHFPage.tsx#L12-L19)
- [OverviewPage.tsx:48-52](file://src/pages/OverviewPage.tsx#L48-L52)

## Detailed Component Analysis

### Supervised Fine-Tuning (SFT)
SFT transforms a base model into a helpful assistant by training on curated instruction-response pairs. The page explains:
- The before/after phases and instruction tuning concept.
- Training data format using a chat template with system, user, and assistant roles.
- Data sources: human-written, model-generated, existing NLP datasets, and self-instruct.
- Techniques: LoRA, QLoRA, full fine-tuning, and chat templates.

```mermaid
flowchart TD
Start(["Start SFT"]) --> Collect["Collect Instruction-Response Data"]
Collect --> Format["Format as Chat Messages<br/>with Roles"]
Format --> Train["Train on Pairs<br/>Instruction Tuning"]
Train --> Optimize["Optimize for Helpfulness<br/>and Safety"]
Optimize --> End(["Aligned Chat Model"])
```

**Diagram sources**
- [SFTPage.tsx:10-36](file://src/pages/SFTPage.tsx#L10-L36)
- [SFTPage.tsx:38-62](file://src/pages/SFTPage.tsx#L38-L62)
- [SFTPage.tsx:64-87](file://src/pages/SFTPage.tsx#L64-L87)
- [SFTPage.tsx:89-108](file://src/pages/SFTPage.tsx#L89-L108)

**Section sources**
- [SFTPage.tsx:10-36](file://src/pages/SFTPage.tsx#L10-L36)
- [SFTPage.tsx:38-62](file://src/pages/SFTPage.tsx#L38-L62)
- [SFTPage.tsx:64-87](file://src/pages/SFTPage.tsx#L64-L87)
- [SFTPage.tsx:89-108](file://src/pages/SFTPage.tsx#L89-L108)

### Reinforcement Learning from Human Feedback (RLHF)
RLHF aligns models with human preferences using human comparisons, reward modeling, and policy optimization. The page explains:
- The alignment problem after SFT.
- Reward model training via human preference comparisons.
- Interactive preference demo for comparing model responses.
- RL algorithms: PPO, DPO, GRPO, and rule-based RL for verifiable tasks.
- Verifiable tasks and reward design for math, code, formal verification, and instruction following.

```mermaid
sequenceDiagram
participant U as "User"
participant RM as "Reward Model"
participant RL as "RL Policy"
participant M as "Model"
U->>M : "Prompt"
M-->>U : "Response A"
M-->>U : "Response B"
U->>RM : "Choose Preferred Response"
RM-->>RL : "Reward Scores"
RL->>M : "Policy Update"
M-->>U : "Improved Response"
```

**Diagram sources**
- [RLHFPage.tsx:12-19](file://src/pages/RLHFPage.tsx#L12-L19)
- [RLHFPage.tsx:21-27](file://src/pages/RLHFPage.tsx#L21-L27)
- [RLHFPage.tsx:123-176](file://src/pages/RLHFPage.tsx#L123-L176)
- [RLHFPage.tsx:29-56](file://src/pages/RLHFPage.tsx#L29-L56)
- [RLHFPage.tsx:58-85](file://src/pages/RLHFPage.tsx#L58-L85)

**Section sources**
- [RLHFPage.tsx:12-19](file://src/pages/RLHFPage.tsx#L12-L19)
- [RLHFPage.tsx:21-27](file://src/pages/RLHFPage.tsx#L21-L27)
- [RLHFPage.tsx:123-176](file://src/pages/RLHFPage.tsx#L123-L176)
- [RLHFPage.tsx:29-56](file://src/pages/RLHFPage.tsx#L29-L56)
- [RLHFPage.tsx:58-85](file://src/pages/RLHFPage.tsx#L58-L85)

### Pedagogical Approach and Interactive Elements
- OverviewPage contextualizes post-training within the full pipeline and highlights transfer learning and emergent abilities.
- SFTPage provides a training data format example and technique overviews.
- RLHFPage includes an interactive preference demo to illustrate reward modeling concepts.
- PageLayout offers a completion toggle to support learner progress tracking.

```mermaid
flowchart TD
Overview["OverviewPage<br/>LLM Pipeline"] --> SFT["SFTPage<br/>Instruction Tuning"]
Overview --> RLHF["RLHFPage<br/>Alignment & RL"]
SFT --> RLHF
RLHF --> Evaluate["Evaluation & Deployment"]
```

**Diagram sources**
- [OverviewPage.tsx:37-64](file://src/pages/OverviewPage.tsx#L37-L64)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)

**Section sources**
- [OverviewPage.tsx:37-64](file://src/pages/OverviewPage.tsx#L37-L64)
- [SFTPage.tsx:3-111](file://src/pages/SFTPage.tsx#L3-L111)
- [RLHFPage.tsx:5-87](file://src/pages/RLHFPage.tsx#L5-L87)
- [PageLayout.tsx:54-77](file://src/components/PageLayout.tsx#L54-L77)

## Dependency Analysis
The application’s navigation and routing depend on a centralized page map and navigation definitions. Progress tracking is decoupled and injected via a provider.

```mermaid
graph LR
NAV["navigation.ts"] --> SIDEBAR["Sidebar.tsx"]
PROV["progress.tsx"] --> SIDEBAR
PROV --> PAGE_LAYOUT["PageLayout.tsx"]
APP["App.tsx"] --> NAV
APP --> SIDEBAR
APP --> PAGE_LAYOUT
APP --> SFT["SFTPage.tsx"]
APP --> RLHF["RLHFPage.tsx"]
```

**Diagram sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

**Section sources**
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)

## Performance Considerations
- SFT techniques like LoRA and QLoRA reduce memory and compute requirements compared to full fine-tuning, enabling efficient adaptation on consumer hardware.
- RLHF training typically requires multiple models in memory (policy, reference, reward model, and sometimes a critic), increasing infrastructure complexity.
- Verifiable tasks (math, code) can reduce reliance on human feedback and improve scalability by using rule-based reward signals.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If interactive demos appear unresponsive, ensure the page is scrolled to the demo area and that browser console does not report errors.
- If progress completion markers do not update, verify that the progress provider is mounted and that the page ID matches the navigation configuration.
- If navigation collapses unexpectedly, confirm the sidebar collapse state and re-open the sidebar to restore full navigation.

**Section sources**
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [Sidebar.tsx:21-87](file://src/components/Sidebar.tsx#L21-L87)

## Conclusion
The post-training phase is essential for transforming general-purpose language models into helpful, harmless, and honest assistants. SFT establishes instruction-following capabilities through curated data and instruction tuning, while RLHF aligns models with human preferences using reward modeling and policy optimization. The application’s interactive pages and components provide a structured, visual, and hands-on pathway to understand these techniques and their practical implications.

## Appendices
- Practical example: SFT training data format demonstrates structured chat templates with system, user, and assistant roles.
- Interactive demo: RLHF preference comparison helps learners grasp reward modeling by selecting preferred responses.
- Pedagogical anchors: OverviewPage frames post-training within the broader LLM lifecycle, reinforcing transfer learning and emergent abilities.

**Section sources**
- [SFTPage.tsx:38-62](file://src/pages/SFTPage.tsx#L38-L62)
- [RLHFPage.tsx:123-176](file://src/pages/RLHFPage.tsx#L123-L176)
- [OverviewPage.tsx:37-64](file://src/pages/OverviewPage.tsx#L37-L64)