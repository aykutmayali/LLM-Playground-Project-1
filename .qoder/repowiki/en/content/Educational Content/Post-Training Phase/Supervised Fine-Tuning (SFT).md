# Supervised Fine-Tuning (SFT)

<cite>
**Referenced Files in This Document**
- [SFTPage.tsx](file://src/pages/SFTPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [navigation.ts](file://src/lib/navigation.ts)
- [App.tsx](file://src/App.tsx)
- [RLHFPage.tsx](file://src/pages/RLHFPage.tsx)
- [ArchitecturePage.tsx](file://src/pages/ArchitecturePage.tsx)
- [TokenizationPage.tsx](file://src/pages/TokenizationPage.tsx)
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
Supervised Fine-Tuning (SFT) is the foundational post-training technique that transforms a pre-trained language model into a helpful, instruction-following assistant. It trains the model on curated instruction-response pairs so that it learns to produce aligned, safe, and useful responses. This document explains the core concept of instruction tuning, the three-phase transformation from base model to chat model, data format requirements and chat templates, and the four key techniques: LoRA, QLoRA, full fine-tuning, and chat templates. It also covers data sourcing strategies and practical guidance for training data formats and implementation approaches.

## Project Structure
The SFT content is presented as a dedicated page within a modular educational application. The page is composed of reusable layout and card components, and integrates with the site’s navigation system. The SFT page references related topics such as RLHF, tokenization, and architecture to provide a cohesive learning experience.

```mermaid
graph TB
App["App.tsx<br/>Route mapping"] --> SFT["SFTPage.tsx<br/>SFT content"]
App --> RLHF["RLHFPage.tsx<br/>RLHF context"]
App --> Arch["ArchitecturePage.tsx<br/>Architectural background"]
App --> Tok["TokenizationPage.tsx<br/>Tokenization context"]
SFT --> PL["PageLayout.tsx<br/>Layout wrapper"]
SFT --> SC["SectionCard<br/>(in PageLayout.tsx)"]
SFT --> CB["CodeBlock<br/>(in PageLayout.tsx)"]
PL --> Card["card.tsx<br/>UI Card primitives"]
Nav["navigation.ts<br/>Navigation tree"] --> App
```

**Diagram sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [SFTPage.tsx:1-148](file://src/pages/SFTPage.tsx#L1-L148)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Core Components
- SFTPage: Presents the SFT concept, three-phase transformation, training data format, data sources, and key techniques.
- PageLayout: Provides a reusable layout with a hero area, content sections, and completion toggling.
- SectionCard and CodeBlock: Present structured content and code examples.
- card.tsx: UI primitives for cards used by the layout.
- navigation.ts: Defines the site navigation and page IDs used by SFT.
- RLHFPage: Provides context for the alignment stage after SFT.
- ArchitecturePage and TokenizationPage: Offer foundational knowledge for understanding model behavior and tokenization.

**Section sources**
- [SFTPage.tsx:1-148](file://src/pages/SFTPage.tsx#L1-L148)
- [PageLayout.tsx:15-124](file://src/components/PageLayout.tsx#L15-L124)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [RLHFPage.tsx:1-222](file://src/pages/RLHFPage.tsx#L1-L222)
- [ArchitecturePage.tsx:1-192](file://src/pages/ArchitecturePage.tsx#L1-L192)
- [TokenizationPage.tsx:1-186](file://src/pages/TokenizationPage.tsx#L1-L186)

## Architecture Overview
The SFT page organizes its content into digestible sections that guide learners through the concept, data format, sources, and techniques. The layout composes reusable UI components to present information consistently.

```mermaid
flowchart TD
Start(["SFTPage render"]) --> Intro["What is SFT?<br/>Three-phase transformation"]
Intro --> Format["Training Data Format<br/>Chat template structure"]
Format --> Sources["Data Sources for SFT<br/>Human-written, Distillation,<br/>NLP datasets, Self-instruct"]
Sources --> Techniques["Key Techniques<br/>LoRA, QLoRA, Full Fine-Tuning,<br/>Chat Templates"]
Techniques --> End(["User engagement<br/>Completion toggle"])
```

**Diagram sources**
- [SFTPage.tsx:10-108](file://src/pages/SFTPage.tsx#L10-L108)
- [PageLayout.tsx:54-75](file://src/components/PageLayout.tsx#L54-L75)

## Detailed Component Analysis

### What is SFT?
SFT transforms a pre-trained base model into a helpful assistant by training on high-quality instruction-response pairs. It is the first stage of post-training alignment and prepares the model to follow user instructions reliably.

- Before SFT: Base model completes text but does not follow instructions.
- SFT Training: Instruction tuning on curated pairs.
- After SFT: Chat model follows instructions, maintains context, and produces structured responses.

**Section sources**
- [SFTPage.tsx:10-36](file://src/pages/SFTPage.tsx#L10-L36)

### Training Data Format and Chat Templates
SFT data is represented as a conversation with roles and content. The canonical format uses a messages array with entries for system, user, and assistant. Chat templates standardize how these roles are encoded to teach the model to distinguish between system, user, and assistant messages.

- Messages array with role/content entries
- Standardized formatting enables consistent role separation

Practical guidance:
- Include a system message to set model behavior when applicable
- Ensure user prompts are clear and complete
- Provide assistant responses that follow instructions precisely

**Section sources**
- [SFTPage.tsx:38-62](file://src/pages/SFTPage.tsx#L38-L62)

### Data Sources for SFT
High-quality instruction-response pairs can be sourced from:
- Human-Written: Expert annotators produce high-quality examples (e.g., OpenAssistant, Dolly 15k, LIMA)
- Model-Generated (Distillation): Stronger models generate data for smaller models (e.g., Alpaca, WizardLM, UltraChat)
- Existing NLP Datasets: Convert traditional tasks into instruction format (e.g., FLAN Collection, Super-NaturalInstructions, P3)
- Self-Instruct: Model generates its own instruction-response pairs with quality filtering (e.g., Self-Instruct, Evol-Instruct, Orca)

Implementation guidance:
- Prefer human-written data for critical applications requiring highest quality
- Use model-generated distillation for scalability when quality thresholds are acceptable
- Convert existing NLP datasets to instruction format to leverage large corpora
- Apply quality heuristics and filtering for self-instruct data

**Section sources**
- [SFTPage.tsx:64-87](file://src/pages/SFTPage.tsx#L64-L87)

### Key Techniques
- LoRA (Low-Rank Adaptation): Freezes base model weights and injects small trainable adapter matrices. Reduces memory footprint significantly while preserving quality.
- QLoRA: Combines LoRA with 4-bit quantization of the base model, enabling fine-tuning of large models on limited hardware.
- Full Fine-Tuning: Updates all model parameters. Offers highest quality but requires substantial compute resources.
- Chat Templates: Standardized formatting that teaches the model to distinguish roles and improve alignment.

Implementation guidance:
- Use LoRA for resource-constrained environments and rapid iteration
- Use QLoRA to scale LoRA to very large models on modest hardware
- Use full fine-tuning for maximum quality when compute is abundant
- Adopt standardized chat templates to improve role differentiation and alignment

**Section sources**
- [SFTPage.tsx:89-108](file://src/pages/SFTPage.tsx#L89-L108)

### Relationship to RLHF
While SFT establishes instruction-following behavior, Reinforcement Learning from Human Feedback (RLHF) further aligns models with human preferences and values. RLHF builds upon SFT outputs to refine helpfulness, honesty, and harmlessness.

**Section sources**
- [RLHFPage.tsx:12-18](file://src/pages/RLHFPage.tsx#L12-L18)

### Supporting Concepts
- Tokenization: Understanding how text is segmented into tokens informs how chat templates and instruction formats are represented internally.
- Architecture: Knowing model internals helps explain why instruction tuning and adapters are effective.

**Section sources**
- [TokenizationPage.tsx:12-38](file://src/pages/TokenizationPage.tsx#L12-L38)
- [ArchitecturePage.tsx:48-128](file://src/pages/ArchitecturePage.tsx#L48-L128)

## Dependency Analysis
The SFT page depends on shared layout and UI components, and is integrated into the app routing and navigation system.

```mermaid
graph LR
SFT["SFTPage.tsx"] --> PL["PageLayout.tsx"]
SFT --> CB["CodeBlock (PageLayout.tsx)"]
PL --> Card["card.tsx"]
App["App.tsx"] --> SFT
Nav["navigation.ts"] --> App
```

**Diagram sources**
- [SFTPage.tsx:1-11](file://src/pages/SFTPage.tsx#L1-L11)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [card.tsx:1-79](file://src/components/ui/card.tsx#L1-L79)
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

**Section sources**
- [App.tsx:18-31](file://src/App.tsx#L18-L31)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Performance Considerations
- Memory footprint: LoRA and QLoRA drastically reduce memory compared to full fine-tuning, enabling training on consumer GPUs.
- Compute scaling: Full fine-tuning yields higher quality but demands significant compute resources.
- Hardware constraints: QLoRA allows scaling to very large models on limited hardware.
- Quality trade-offs: Full fine-tuning typically achieves the highest quality; LoRA/QLoRA offer near-equivalent quality with reduced cost.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Data format issues: Ensure messages arrays include system, user, and assistant entries with clear content.
- Role confusion: Use standardized chat templates to help the model distinguish roles.
- Quality degradation: Prefer human-written or high-quality self-instruct data; apply filtering heuristics.
- Memory errors: Switch to LoRA or QLoRA when encountering out-of-memory conditions during training.

**Section sources**
- [SFTPage.tsx:38-62](file://src/pages/SFTPage.tsx#L38-L62)
- [SFTPage.tsx:89-108](file://src/pages/SFTPage.tsx#L89-L108)

## Conclusion
SFT is the cornerstone of post-training alignment, transforming pre-trained models into helpful, instruction-following assistants. By curating high-quality instruction-response pairs, adopting standardized chat templates, and selecting appropriate fine-tuning techniques—LoRA, QLoRA, or full fine-tuning—teams can efficiently produce capable chat models. The SFT page provides a structured foundation for understanding the process, data formats, and techniques, while related pages on RLHF, architecture, and tokenization deepen comprehension.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Example: Training Data Format
Represent conversations as a messages array with role/content entries. Include a system message when setting behavior, a user prompt, and an assistant response.

**Section sources**
- [SFTPage.tsx:43-61](file://src/pages/SFTPage.tsx#L43-L61)

### Implementation Guidance by Technique
- LoRA: Freeze base model weights and inject small trainable adapters; suitable for constrained environments.
- QLoRA: Combine LoRA with 4-bit quantization for scalable fine-tuning of large models.
- Full Fine-Tuning: Train all parameters for maximum quality when compute is available.
- Chat Templates: Use standardized formatting to improve role differentiation and alignment.

**Section sources**
- [SFTPage.tsx:89-108](file://src/pages/SFTPage.tsx#L89-L108)