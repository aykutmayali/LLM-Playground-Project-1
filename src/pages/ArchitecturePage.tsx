import { useState } from "react"
import { PageLayout, SectionCard } from "@/components/PageLayout"
import { cn } from "@/lib/utils"

const architectures = [
  {
    id: "transformer",
    name: "Transformer",
    year: "2017",
    description: "The foundational architecture. Introduced self-attention mechanism that allows the model to weigh the importance of different words in a sequence regardless of their distance. Replaced RNNs for most NLP tasks.",
    keyFeatures: ["Multi-Head Self-Attention", "Positional Encoding", "Layer Normalization", "Feed-Forward Networks", "Residual Connections", "Encoder-Decoder Structure"],
    papers: "Attention Is All You Need (Vaswani et al.)",
  },
  {
    id: "gpt",
    name: "GPT Family",
    year: "2018-2024",
    description: "Decoder-only transformers trained with autoregressive language modeling. GPT-1 proved the pre-train + fine-tune paradigm, GPT-2 showed emergent zero-shot abilities, GPT-3 demonstrated few-shot learning, and GPT-4 achieved multimodal understanding.",
    keyFeatures: ["Decoder-Only Architecture", "Autoregressive Generation", "Causal Masking", "Scaling Laws", "In-Context Learning", "RLHF Alignment"],
    papers: "GPT-1 through GPT-4 (OpenAI)",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    year: "2024-2025",
    description: "Innovative MoE (Mixture of Experts) architecture that achieves competitive performance with significantly fewer active parameters. DeepSeek-V2 introduced Multi-head Latent Attention (MLA) and DeepSeekMoE for efficient training and inference.",
    keyFeatures: ["Mixture of Experts (MoE)", "Multi-head Latent Attention", "Expert Parallelism", "Load Balancing Loss", "Efficient Routing", "Compressed KV Cache"],
    papers: "DeepSeek-V2, DeepSeek-V3, DeepSeek-R1",
  },
  {
    id: "qwen",
    name: "Qwen",
    year: "2023-2025",
    description: "Alibaba's series of large language models. Qwen2 features GQA (Grouped Query Attention), YaRN for extended context, and dual-chunk attention. Known for strong multilingual capabilities especially in Chinese and English.",
    keyFeatures: ["Grouped Query Attention (GQA)", "YaRN Context Extension", "SwiGLU Activation", "RMSNorm", "Rotary Position Embeddings", "Multilingual Training"],
    papers: "Qwen, Qwen1.5, Qwen2, Qwen2.5",
  },
  {
    id: "gemma",
    name: "Gemma",
    year: "2024-2025",
    description: "Google's open-weight models built on Gemini research. Gemma 2 features novel architecture improvements including interleaved local-global attention layers and knowledge distillation from larger models.",
    keyFeatures: ["Local-Global Attention Layers", "Group Query Attention", "RoPE Embeddings", "GeGLU Activation", "Knowledge Distillation", "Logit Soft-Capping"],
    papers: "Gemma, Gemma 2 (Google DeepMind)",
  },
]

export function ArchitecturePage() {
  const [selected, setSelected] = useState("transformer")
  const active = architectures.find((a) => a.id === selected)!

  return (
    <PageLayout
      id="architecture"
      title="Architecture"
      subtitle="From neural networks to Transformers — the architectural innovations behind modern LLMs."
      heroImage="/images/transformer-architecture.png"
    >
      <SectionCard title="Neural Network Foundations">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          LLMs are built on deep neural networks — mathematical functions that learn patterns from data.
          At their core, they use layers of interconnected neurons that transform input representations
          through learned weights and non-linear activations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <BuildingBlock title="Embedding" description="Maps tokens to dense vector representations in a high-dimensional space" />
          <BuildingBlock title="Attention" description="Allows each token to attend to all other tokens, capturing dependencies" />
          <BuildingBlock title="Feed-Forward" description="Two-layer MLP applied to each position independently for feature extraction" />
          <BuildingBlock title="Normalization" description="Stabilizes training by normalizing activations across layers" />
        </div>
      </SectionCard>

      <SectionCard title="Architecture Explorer">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Select an architecture to explore its key innovations and design choices.
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {architectures.map((arch) => (
            <button
              key={arch.id}
              onClick={() => setSelected(arch.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all border",
                selected === arch.id
                  ? "border-primary bg-primary/10 text-primary glow-effect"
                  : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground hover:border-primary/30"
              )}
            >
              {arch.name}
              <span className="ml-2 text-xs opacity-60">{arch.year}</span>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-secondary/10 p-6 animate-fade-in" key={active.id}>
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-xl font-bold gradient-text">{active.name}</h3>
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">{active.year}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{active.description}</p>
          <p className="text-xs text-muted-foreground mb-2 font-medium">Key Innovations:</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {active.keyFeatures.map((f) => (
              <span
                key={f}
                className="inline-flex rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs text-primary"
              >
                {f}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium">Papers:</span> {active.papers}
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Self-Attention Mechanism">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          The self-attention mechanism is the core innovation of the Transformer. For each token,
          it computes Query (Q), Key (K), and Value (V) vectors, then uses dot-product attention
          to determine how much each token should attend to every other token.
        </p>
        <AttentionDiagram />
      </SectionCard>
    </PageLayout>
  )
}

function BuildingBlock({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-4 text-center hover:border-primary/20 transition-colors">
      <h4 className="text-sm font-semibold text-foreground mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}

function AttentionDiagram() {
  const tokens = ["The", "cat", "sat", "on", "mat"]
  const [hovered, setHovered] = useState<number | null>(null)

  // Simulated attention weights for each token
  const attentionWeights: Record<number, number[]> = {
    0: [0.5, 0.2, 0.1, 0.1, 0.1],
    1: [0.15, 0.4, 0.15, 0.1, 0.2],
    2: [0.1, 0.3, 0.35, 0.1, 0.15],
    3: [0.1, 0.1, 0.15, 0.4, 0.25],
    4: [0.1, 0.25, 0.1, 0.2, 0.35],
  }

  return (
    <div className="rounded-lg border border-border bg-secondary/10 p-6">
      <p className="text-xs text-muted-foreground mb-4">
        Hover over a token to see its attention distribution across the sequence.
      </p>
      <div className="flex items-center justify-center gap-3">
        {tokens.map((token, i) => {
          const weight = hovered !== null ? attentionWeights[hovered][i] : 0
          const opacity = hovered !== null ? 0.2 + weight * 0.8 : 1
          const isSource = hovered === i

          return (
            <div
              key={`${token}-${i}`}
              className={cn(
                "relative px-4 py-3 rounded-lg border text-sm font-medium cursor-pointer transition-all",
                isSource
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-border bg-secondary/30 text-foreground"
              )}
              style={{ opacity: hovered !== null ? opacity : 1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {token}
              {hovered !== null && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-mono text-primary">
                  {(weight * 100).toFixed(0)}%
                </span>
              )}
            </div>
          )
        })}
      </div>
      <p className="text-xs text-center text-muted-foreground mt-4">
        Attention(Q, K, V) = softmax(QK&#x1D40; / &radic;d&#x2096;) &middot; V
      </p>
    </div>
  )
}
