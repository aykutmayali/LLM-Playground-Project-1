# Traditional Metrics

<cite>
**Referenced Files in This Document**
- [MetricsPage.tsx](file://src/pages/MetricsPage.tsx)
- [PageLayout.tsx](file://src/components/PageLayout.tsx)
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

## Introduction
This document presents a focused guide to traditional automated metrics for evaluating language models and text generation systems. It covers:
- Perplexity as the primary language modeling metric, with its mathematical foundation and interpretation
- BLEU for machine translation evaluation, including n-gram overlap and brevity penalty
- ROUGE family (ROUGE-1, ROUGE-2, ROUGE-L) for text summarization evaluation
- BERTScore for semantic similarity measurement
- Practical Python code examples for calculating perplexity
- Step-by-step formula breakdowns
- Guidance on when to use each metric
- Limitations and pitfalls of automated metrics

The content is derived from the Metrics page and supporting layout components in the repository.

## Project Structure
The Metrics page is implemented as a React component that renders structured content using reusable layout primitives. The page is composed of:
- A page-level layout wrapper that handles title, subtitle, and completion tracking
- Section cards for metric definitions, examples, and limitations
- A code block renderer for Python examples

```mermaid
graph TB
MP["MetricsPage.tsx<br/>Renders metrics content"] --> PL["PageLayout.tsx<br/>Provides layout and completion UI"]
PL --> SC["SectionCard<br/>Reusable section container"]
PL --> CB["CodeBlock<br/>Syntax-highlighted code display"]
MP --> PR["progress.tsx<br/>Completion tracking provider"]
PR --> UT["utils.ts<br/>Utility class merging"]
```

**Diagram sources**
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Core Components
This section summarizes the core metrics presented in the Metrics page, including definitions, formulas, ranges, and use cases.

- Perplexity (PPL)
  - Formula: PPL = exp(-1/N * sum(log P(token_i | context)))
  - Description: Measures how well a model predicts the next token. Lower is better. A perplexity of 10 means the model is as uncertain as choosing among 10 equally likely options.
  - Range: 1 to infinity (lower = better)
  - Use Case: Language modeling quality, comparing base models

- BLEU (Bilingual Evaluation Understudy)
  - Formula: BLEU = BP * exp(sum(w_n * log(p_n)))
  - Description: Measures n-gram overlap between generated text and reference translations. Widely used in machine translation. Scores range from 0 to 1.
  - Range: 0 to 1 (higher = better)
  - Use Case: Machine translation, text generation

- ROUGE (Recall-Oriented Understudy)
  - Formula: ROUGE-N = overlap_n-grams / reference_n-grams
  - Description: Family of metrics measuring recall of n-grams from reference summaries. ROUGE-1 (unigrams), ROUGE-2 (bigrams), and ROUGE-L (longest common subsequence).
  - Range: 0 to 1 (higher = better)
  - Use Case: Text summarization

- BERTScore
  - Formula: F1 = 2 * (Precision * Recall) / (Precision + Recall)
  - Description: Uses BERT embeddings to compute semantic similarity between generated and reference text. More robust to paraphrasing than n-gram metrics.
  - Range: 0 to 1 (higher = better)
  - Use Case: Any text generation task requiring semantic evaluation

**Section sources**
- [MetricsPage.tsx:18-49](file://src/pages/MetricsPage.tsx#L18-L49)

## Architecture Overview
The Metrics page composes reusable UI components to present metric definitions and examples. The layout system provides:
- A page wrapper with title and subtitle
- Section containers for grouping content
- A code block renderer for Python examples
- A completion toggle that integrates with a progress tracking provider

```mermaid
graph TB
subgraph "UI Composition"
MP["MetricsPage.tsx"] --> PL["PageLayout.tsx"]
PL --> SC["SectionCard"]
PL --> CB["CodeBlock"]
end
subgraph "State and Utilities"
PR["progress.tsx"] --> UT["utils.ts"]
end
MP --> PR
PL --> UT
```

**Diagram sources**
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Detailed Component Analysis

### Perplexity
Perplexity quantifies how surprised a model is by observed tokens. It is derived from cross-entropy loss and exponentiated to yield a token-scale uncertainty measure.

- Mathematical foundation
  - Perplexity is defined as the exponential of the average negative log-likelihood over tokens.
  - Lower perplexity indicates higher confidence and better predictive performance.

- Interpretation
  - A perplexity of 10 means the model assigns the same probability to 10 equally likely tokens, reflecting maximum entropy in predictions.
  - Perplexity is scale-sensitive and depends on vocabulary size and token distribution.

- Practical example
  - The repository includes a Python example that demonstrates computing perplexity using a causal language model and tokenizer. The example shows tokenizing input, forwarding through the model with labels, extracting the loss, and exponentiating to obtain perplexity.

- When to use
  - Prefer perplexity for language modeling tasks and for comparing base models on held-out corpora.
  - Not ideal for downstream task evaluation because it measures prediction quality rather than task performance.

- Step-by-step breakdown
  1. Tokenize the input text into tensors.
  2. Forward the model with labels equal to input ids to obtain per-token loss.
  3. Average the loss over tokens.
  4. Exponentiate the averaged loss to compute perplexity.

```mermaid
flowchart TD
Start(["Start"]) --> Tok["Tokenize input text"]
Tok --> Model["Forward model with labels"]
Model --> Loss["Obtain per-token loss"]
Loss --> Avg["Average loss over tokens"]
Avg --> Exp["Exponentiate to compute perplexity"]
Exp --> End(["End"])
```

**Diagram sources**
- [MetricsPage.tsx:51-78](file://src/pages/MetricsPage.tsx#L51-L78)

**Section sources**
- [MetricsPage.tsx:21-26](file://src/pages/MetricsPage.tsx#L21-L26)
- [MetricsPage.tsx:51-78](file://src/pages/MetricsPage.tsx#L51-L78)

### BLEU (Bilingual Evaluation Understudy)
BLEU evaluates machine translation by measuring n-gram overlap between candidate and reference texts, with a brevity penalty to discourage overly short outputs.

- Mathematical foundation
  - BLEU computes a modified n-gram precision for n=1..N, applies a geometric mean across n-grams, and multiplies by a brevity penalty (BP).
  - The brevity penalty rewards candidates that are not shorter than the reference length.

- Interpretation
  - Scores range from 0 to 1; higher is better.
  - BLEU is sensitive to exact token matches and does not capture semantic equivalence.

- When to use
  - Use for machine translation and text generation tasks where lexical fidelity matters.
  - Combine with human evaluation for broader assessment.

- Step-by-step breakdown
  1. Compute n-gram precisions for n=1..N.
  2. Apply geometric mean across n-gram precisions.
  3. Compute brevity penalty based on candidate vs. reference lengths.
  4. Multiply brevity penalty by the geometric mean to obtain BLEU.

```mermaid
flowchart TD
Start(["Start"]) --> NGram["Compute n-gram counts for candidate and reference"]
NGram --> Prec["Compute n-gram precisions"]
Prec --> Geom["Geometric mean across n-grams"]
Geom --> BP["Compute brevity penalty"]
BP --> BLEU["Multiply BP by geometric mean"]
BLEU --> End(["End"])
```

**Diagram sources**
- [MetricsPage.tsx:28-33](file://src/pages/MetricsPage.tsx#L28-L33)

**Section sources**
- [MetricsPage.tsx:28-33](file://src/pages/MetricsPage.tsx#L28-L33)

### ROUGE Family (ROUGE-1, ROUGE-2, ROUGE-L)
ROUGE measures recall of n-grams and the longest common subsequence (LCS) between candidate and reference texts, commonly used for text summarization.

- Mathematical foundation
  - ROUGE-1: Unigram-based recall of reference tokens.
  - ROUGE-2: Bigram-based recall of reference bigrams.
  - ROUGE-L: Recall based on the longest common subsequence (LCS) between candidate and reference.

- Interpretation
  - Scores range from 0 to 1; higher is better.
  - ROUGE focuses on recall and is less sensitive to paraphrasing compared to pure n-gram matching.

- When to use
  - Use for text summarization and extractive/abstractive evaluation where recall of important phrases and sequences matters.

- Step-by-step breakdown
  1. Align candidate and reference sequences.
  2. Compute overlap counts for unigrams, bigrams, or LCS.
  3. Divide overlap by total reference counts to obtain recall.
  4. Aggregate metrics as needed.

```mermaid
flowchart TD
Start(["Start"]) --> Align["Align candidate and reference"]
Align --> Overlap["Compute overlaps:<br/>Unigrams, Bigrams, LCS"]
Overlap --> Recall["Compute recall ratios"]
Recall --> End(["End"])
```

**Diagram sources**
- [MetricsPage.tsx:35-40](file://src/pages/MetricsPage.tsx#L35-L40)

**Section sources**
- [MetricsPage.tsx:35-40](file://src/pages/MetricsPage.tsx#L35-L40)

### BERTScore
BERTScore measures semantic similarity using contextual embeddings from BERT, enabling evaluation that is more robust to paraphrasing than n-gram metrics.

- Mathematical foundation
  - BERTScore computes precision, recall, and F1 between candidate and reference embeddings.
  - Precision and recall are computed as the maximum cosine similarity between embeddings across candidate-reference pairs.

- Interpretation
  - Scores range from 0 to 1; higher is better.
  - BERTScore is more aligned with human perception of semantic similarity.

- When to use
  - Use for any text generation task where semantic fidelity is important, especially when paraphrases should not be penalized heavily.

- Step-by-step breakdown
  1. Encode candidate and reference texts into contextual embeddings.
  2. Compute pairwise cosine similarities.
  3. Derive precision and recall as maximum similarities across alignments.
  4. Compute F1 from precision and recall.

```mermaid
flowchart TD
Start(["Start"]) --> Encode["Encode candidate and reference into embeddings"]
Encode --> Similarity["Compute pairwise cosine similarities"]
Similarity --> PR["Derive precision and recall"]
PR --> F1["Compute F1 score"]
F1 --> End(["End"])
```

**Diagram sources**
- [MetricsPage.tsx:42-47](file://src/pages/MetricsPage.tsx#L42-L47)

**Section sources**
- [MetricsPage.tsx:42-47](file://src/pages/MetricsPage.tsx#L42-L47)

### Practical Example: Perplexity Calculation
The repository provides a Python example demonstrating how to compute perplexity using a causal language model and tokenizer. The example outlines:
- Tokenizing input text
- Forward pass with labels to obtain loss
- Exponentiating the loss to produce perplexity

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Python Script"
participant Tokenizer as "Tokenizer"
participant Model as "Causal LM"
User->>Script : "Provide text"
Script->>Tokenizer : "Tokenize(text)"
Tokenizer-->>Script : "Tensor inputs"
Script->>Model : "Forward(inputs, labels=inputs)"
Model-->>Script : "Loss tensor"
Script->>Script : "Exponentiate loss"
Script-->>User : "Perplexity value"
```

**Diagram sources**
- [MetricsPage.tsx:51-78](file://src/pages/MetricsPage.tsx#L51-L78)

**Section sources**
- [MetricsPage.tsx:51-78](file://src/pages/MetricsPage.tsx#L51-L78)

## Dependency Analysis
The Metrics page depends on layout and utility components for rendering and state management.

```mermaid
graph TB
MP["MetricsPage.tsx"] --> PL["PageLayout.tsx"]
PL --> SC["SectionCard"]
PL --> CB["CodeBlock"]
MP --> PR["progress.tsx"]
PR --> UT["utils.ts"]
```

**Diagram sources**
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

**Section sources**
- [MetricsPage.tsx:1-102](file://src/pages/MetricsPage.tsx#L1-L102)
- [PageLayout.tsx:15-77](file://src/components/PageLayout.tsx#L15-L77)
- [progress.tsx:13-43](file://src/lib/progress.tsx#L13-L43)
- [utils.ts:4-6](file://src/lib/utils.ts#L4-L6)

## Performance Considerations
- Perplexity computation
  - Computation scales with sequence length and batch size; use batching and GPU acceleration for throughput.
  - Avoid unnecessary gradients by disabling autograd during inference.
- BLEU and ROUGE
  - N-gram computations can be memory-intensive for long texts; consider chunking or streaming approaches.
  - Precompute reference statistics when evaluating many candidates against the same references.
- BERTScore
  - Embedding computations are computationally expensive; cache embeddings when possible.
  - Use approximate nearest neighbor methods for large candidate sets.

## Troubleshooting Guide
Common pitfalls and remedies for automated metrics:

- Surface-level matching
  - Problem: N-gram metrics like BLEU and ROUGE do not capture semantic meaning. A perfect paraphrase can score poorly.
  - Remedy: Supplement with semantic metrics like BERTScore or human evaluation.

- Reference dependency
  - Problem: Most metrics require reference text, but there are many valid ways to answer a question or write a summary.
  - Remedy: Use multiple references, diversity-aware metrics, or reference-free evaluation.

- Task mismatch
  - Problem: Perplexity measures prediction quality, not task performance. A low-perplexity model may still give unhelpful answers.
  - Remedy: Use task-specific benchmarks alongside perplexity.

- Gaming potential
  - Problem: Models can be optimized to game specific metrics without actually improving quality (Goodhart’s Law).
  - Remedy: Combine multiple complementary metrics and incorporate human evaluation.

**Section sources**
- [MetricsPage.tsx:80-99](file://src/pages/MetricsPage.tsx#L80-L99)

## Conclusion
Traditional metrics provide essential quantitative signals for evaluating language models and text generation systems. Perplexity is the gold standard for language modeling quality, while BLEU, ROUGE, and BERTScore address distinct aspects of translation, summarization, and semantic similarity. Use these metrics thoughtfully, interpret results cautiously, and complement automated evaluation with human judgment and task-specific benchmarks.