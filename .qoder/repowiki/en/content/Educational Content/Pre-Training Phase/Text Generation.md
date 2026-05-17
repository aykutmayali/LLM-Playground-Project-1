# Text Generation

<cite>
**Referenced Files in This Document**
- [TextGenerationPage.tsx](file://src/pages/TextGenerationPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [navigation.ts](file://src/lib/navigation.ts)
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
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
This educational page explains how large language models (LLMs) generate text using autoregressive modeling and decoding strategies. Learners will explore deterministic and stochastic decoding methods, interactively adjust generation parameters, and practice tuning techniques that influence output quality and diversity. The page also introduces evaluation metrics and ethical considerations to help students understand the trade-offs between creativity and factual accuracy.

## Project Structure
The Text Generation page is organized as a React component that composes reusable layout and UI primitives. It renders:
- A top-level page layout with completion tracking
- Strategy cards explaining decoding approaches
- An interactive decoding demo with adjustable parameters
- A temperature scaling visualization
- A comparative table of decoding strategies

```mermaid
graph TB
TG["TextGenerationPage.tsx<br/>Main page component"] --> PL["PageLayout.tsx<br/>Layout wrapper"]
TG --> SC["SectionCard<br/>(defined in PageLayout.tsx)"]
TG --> BTN["Button<br/>(ui/button.tsx)"]
TG --> CN["cn()<br/>(lib/utils.ts)"]
TG --> NAV["navigation.ts<br/>Page metadata"]
TG --> MET["MetricsPage.tsx<br/>Related evaluation concepts"]
TG --> CHAT["ChatbotDesignPage.tsx<br/>Prompt engineering context"]
```

**Diagram sources**
- [TextGenerationPage.tsx:6-81](file://src/pages/TextGenerationPage.tsx#L6-L81)
- [PageLayout.tsx:15-94](file://src/components/PageLayout.tsx#L15-L94)
- [button.tsx:5-54](file://src/components/ui/button.tsx#L5-L54)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [ChatbotDesignPage.tsx:1-97](file://src/pages/ChatbotDesignPage.tsx#L1-L97)

**Section sources**
- [TextGenerationPage.tsx:6-81](file://src/pages/TextGenerationPage.tsx#L6-L81)
- [PageLayout.tsx:15-94](file://src/components/PageLayout.tsx#L15-L94)
- [button.tsx:5-54](file://src/components/ui/button.tsx#L5-L54)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Core Components
- Page container and layout: Provides title, subtitle, hero image area, and completion toggle.
- Strategy cards: Summarize deterministic vs stochastic decoding methods.
- Interactive decoding demo: Visualizes token probabilities and highlights candidates per strategy; supports parameter sliders for top-k and top-p.
- Temperature scaling demo: Applies temperature to a fixed vocabulary distribution and normalizes probabilities.
- Strategy comparison table: Highlights quality, diversity, speed, and use cases for greedy, beam search, top-k, and top-p.

**Section sources**
- [TextGenerationPage.tsx:13-78](file://src/pages/TextGenerationPage.tsx#L13-L78)
- [TextGenerationPage.tsx:115-274](file://src/pages/TextGenerationPage.tsx#L115-L274)
- [TextGenerationPage.tsx:276-325](file://src/pages/TextGenerationPage.tsx#L276-L325)
- [PageLayout.tsx:79-94](file://src/components/PageLayout.tsx#L79-L94)

## Architecture Overview
The page is structured around a central teaching narrative:
- Autoregressive generation concept
- Strategy families (deterministic and stochastic)
- Interactive parameter exploration
- Comparative evaluation framework

```mermaid
flowchart TD
Start(["User lands on Text Generation"]) --> Concept["Autoregressive generation<br/>probability distributions"]
Concept --> Strategies["Strategy Families<br/>Greedy, Beam, Top-k, Top-p"]
Strategies --> Interactive["Interactive Decoding Demo<br/>Adjust k/p and sample tokens"]
Strategies --> Temp["Temperature Demo<br/>Scale and normalize probabilities"]
Interactive --> Compare["Strategy Comparison Table<br/>Quality/Diversity/Speed/Use Cases"]
Temp --> Compare
Compare --> Evaluate["Evaluation Metrics<br/>(perplexity, BLEU, ROUGE, BERTScore)"]
Evaluate --> Ethics["Ethical Considerations<br/>Safety, harms, transparency"]
Ethics --> End(["Learning Complete"])
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Autoregressive Modeling and Decoding Strategies
- Autoregressive generation produces tokens one step at a time, conditioned on previous tokens. At each step, the model emits a probability distribution over the vocabulary; the decoding strategy selects the next token.
- Deterministic strategies:
  - Greedy search: always selects the highest-probability token.
  - Beam search: maintains the top-k candidate sequences simultaneously.
- Stochastic strategies:
  - Top-k sampling: samples from the k most likely tokens.
  - Top-p (nucleus) sampling: samples from the smallest set of tokens whose cumulative probability exceeds p.

These concepts are presented in a grid of strategy cards and summarized in the comparison table.

**Section sources**
- [TextGenerationPage.tsx:13-35](file://src/pages/TextGenerationPage.tsx#L13-L35)
- [TextGenerationPage.tsx:48-78](file://src/pages/TextGenerationPage.tsx#L48-L78)

### Interactive Decoding Demo
This demo simulates a fixed vocabulary with known probabilities. Users can:
- Choose a decoding method (greedy, beam, top-k, top-p)
- Adjust k for top-k and p for top-p
- Visualize highlighted candidate tokens per strategy
- Sample a token according to the current strategy

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "InteractiveDecoding UI"
participant State as "React State"
participant Vocab as "Fixed Vocabulary"
U->>UI : "Select strategy"
UI->>State : "Set method"
U->>UI : "Adjust k/p slider"
UI->>State : "Update k/p"
State->>Vocab : "Compute highlighted candidates"
U->>UI : "Click 'Sample Token'"
UI->>Vocab : "Filter candidates by highlight"
UI->>State : "Pick weighted random token"
State-->>UI : "selectedToken"
UI-->>U : "Display selection"
```

**Diagram sources**
- [TextGenerationPage.tsx:115-274](file://src/pages/TextGenerationPage.tsx#L115-L274)

Implementation highlights:
- Vocabulary array with token and probability entries
- Strategy-specific highlighting logic
- Weighted random selection for stochastic strategies
- Real-time bar chart visualization of token probabilities

**Section sources**
- [TextGenerationPage.tsx:99-113](file://src/pages/TextGenerationPage.tsx#L99-L113)
- [TextGenerationPage.tsx:115-161](file://src/pages/TextGenerationPage.tsx#L115-L161)
- [TextGenerationPage.tsx:222-272](file://src/pages/TextGenerationPage.tsx#L222-L272)

### Temperature Scaling Demo
Temperature modifies the sharpness of the probability distribution before sampling:
- Low temperature concentrates probability mass (more deterministic)
- High temperature flattens the distribution (more exploratory)

The demo:
- Applies temperature scaling to a fixed vocabulary
- Normalizes scaled probabilities
- Renders a bar chart of final probabilities

```mermaid
flowchart TD
Start(["User adjusts temperature"]) --> Scale["Scale probabilities by exp(log(p)/temp)"]
Scale --> Normalize["Normalize to sum to 1"]
Normalize --> Render["Render bar chart of final probabilities"]
Render --> End(["User observes effect on distribution"])
```

**Diagram sources**
- [TextGenerationPage.tsx:276-325](file://src/pages/TextGenerationPage.tsx#L276-L325)

**Section sources**
- [TextGenerationPage.tsx:276-325](file://src/pages/TextGenerationPage.tsx#L276-L325)

### Strategy Comparison Table
A concise reference comparing:
- Greedy: medium quality, no diversity, fastest, suited for code completion and factual QA
- Beam search: high quality, low diversity, slow, suited for translation and summarization
- Top-k: medium-high quality, medium diversity, fast, suited for creative writing and dialogue
- Top-p: high quality, high diversity, fast, suited for general text generation

**Section sources**
- [TextGenerationPage.tsx:48-78](file://src/pages/TextGenerationPage.tsx#L48-L78)

### Hands-On Exercises and Parameter Tuning
- Greedy vs beam search: encourage students to observe how beam search increases quality at the cost of speed and diversity.
- Top-k and top-p: guide experimentation with k and p to balance creativity and coherence.
- Temperature: demonstrate how lowering temperature reduces repetition and randomness, and how raising temperature increases novelty.
- Repetition penalties: although not implemented here, introduce the concept as a post-processing technique to reduce repetitive outputs.

Practical prompts and scenarios:
- Creative writing: use top-p with moderate p and temperature around neutral to produce coherent yet varied prose.
- Factual QA: use greedy or beam search with lower temperature to minimize hallucinations.
- Dialogue: experiment with top-k and top-p to achieve engaging, contextually appropriate responses.

[No sources needed since this section provides general guidance]

### Prompt Engineering Techniques
While prompt engineering is covered in depth in another page, the Text Generation page can reference:
- Few-shot prompting to guide behavior
- Chain-of-thought reasoning to improve correctness
- Structured output formatting to aid parsing

**Section sources**
- [ChatbotDesignPage.tsx:55-78](file://src/pages/ChatbotDesignPage.tsx#L55-L78)

### Generation Quality Metrics
Metrics provide quantitative signals for evaluation:
- Perplexity: lower is better; measures how well the model predicts the next token
- BLEU: n-gram overlap with reference texts; widely used in MT and text generation
- ROUGE: recall-based metrics (ROUGE-1, ROUGE-2, ROUGE-L) for summarization
- BERTScore: semantic similarity using contextual embeddings

Limitations to emphasize:
- Surface-level matching (BLEU/ROUGE)
- Reference dependency
- Task mismatch (perplexity measures prediction quality, not task performance)
- Gaming potential (optimizing for metrics rather than real-world quality)

**Section sources**
- [MetricsPage.tsx:18-102](file://src/pages/MetricsPage.tsx#L18-L102)

### Ethical Considerations and Safety
- Balance creativity and accuracy: higher temperature and top-p can increase hallucinations; use greedy or beam with lower temperature for sensitive domains.
- Transparency: inform users when content is AI-generated.
- Guardrails: integrate safety filters and moderation to prevent harmful outputs.
- Responsible deployment: monitor outputs, maintain logs, and provide redress mechanisms.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The Text Generation page depends on shared UI and layout utilities. The interactive demos rely on React state hooks and functional composition.

```mermaid
graph LR
TG["TextGenerationPage.tsx"] --> PL["PageLayout.tsx"]
TG --> BTN["Button (ui/button.tsx)"]
TG --> CN["utils.ts (cn)"]
PL --> NAV["navigation.ts (page id)"]
TG -. references .-> MET["MetricsPage.tsx"]
TG -. references .-> CHAT["ChatbotDesignPage.tsx"]
```

**Diagram sources**
- [TextGenerationPage.tsx:1-5](file://src/pages/TextGenerationPage.tsx#L1-L5)
- [PageLayout.tsx:15-17](file://src/components/PageLayout.tsx#L15-L17)
- [button.tsx:5-54](file://src/components/ui/button.tsx#L5-L54)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [ChatbotDesignPage.tsx:1-97](file://src/pages/ChatbotDesignPage.tsx#L1-L97)

**Section sources**
- [TextGenerationPage.tsx:1-5](file://src/pages/TextGenerationPage.tsx#L1-L5)
- [PageLayout.tsx:15-17](file://src/components/PageLayout.tsx#L15-L17)
- [button.tsx:5-54](file://src/components/ui/button.tsx#L5-L54)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)
- [navigation.ts:25-67](file://src/lib/navigation.ts#L25-L67)

## Performance Considerations
- Greedy decoding is fastest but may repeat; suitable for constrained tasks.
- Beam search improves quality but is computationally expensive; use when latency permits.
- Top-k and top-p offer a balance between speed and diversity; tune k and p to meet SLA targets.
- Temperature scaling is lightweight but affects sampling quality; keep temperature near neutral for factual tasks.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- No candidate tokens selected: occurs when top-k is too small or top-p threshold is too low; increase k or raise p.
- Unexpectedly repetitive outputs: switch to beam search or lower temperature; consider adding repetition penalty in production systems.
- Outputs too random: decrease temperature and/or tighten top-p; use greedy for deterministic results.
- UI not updating after parameter change: ensure state updates trigger re-computation of highlighted candidates and probabilities.

[No sources needed since this section provides general guidance]

## Conclusion
This page equips learners to understand autoregressive generation, compare decoding strategies, and interactively explore how parameters shape output. Combined with evaluation metrics and ethical considerations, students gain a practical foundation for building responsible, high-quality text generation systems.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Scenarios
- Creative writing: top-p with p around 0.9 and temperature around neutral; iterate to find a pleasing balance.
- Code completion: greedy or beam with lower temperature to minimize errors.
- Dialogue: top-k with moderate k and temperature slightly above neutral for engaging responses.
- Summarization: beam search with moderate length penalty and temperature near neutral.

[No sources needed since this section provides general guidance]