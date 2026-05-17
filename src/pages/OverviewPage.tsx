import { PageLayout, SectionCard } from "@/components/PageLayout"

export function OverviewPage() {
  return (
    <PageLayout
      id="overview"
      title="LLM Overview & Foundations"
      subtitle="Understanding Large Language Models from the ground up — how they work, why they matter, and what makes them tick."
      heroImage="/images/hero-neural-network.png"
    >
      <SectionCard title="What is a Large Language Model?">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          A Large Language Model (LLM) is a type of artificial intelligence model trained on massive amounts of text data
          to understand and generate human language. These models use deep neural networks with billions of parameters
          to learn statistical patterns in language, enabling them to perform tasks like text generation, translation,
          summarization, and question answering.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <StatCard
            number="175B+"
            label="Parameters in GPT-3"
            description="Modern LLMs contain billions of learnable parameters"
          />
          <StatCard
            number="~1T"
            label="Training Tokens"
            description="Trained on trillions of tokens from diverse text sources"
          />
          <StatCard
            number="2017"
            label="Transformer Era"
            description="'Attention Is All You Need' paper started it all"
          />
        </div>
      </SectionCard>

      <SectionCard title="The LLM Pipeline">
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          Building an LLM involves several key stages, each critical to the final model's capabilities.
          This playground walks you through every stage interactively.
        </p>
        <div className="space-y-3">
          <PipelineStep
            step={1}
            title="Pre-Training"
            description="Collect and clean massive datasets, tokenize text, and train the base model using self-supervised learning on next-token prediction."
          />
          <PipelineStep
            step={2}
            title="Post-Training"
            description="Fine-tune the model with supervised instruction data (SFT) and align it with human preferences using RLHF."
          />
          <PipelineStep
            step={3}
            title="Evaluation"
            description="Measure model performance using automated metrics, standardized benchmarks, and human evaluation."
          />
          <PipelineStep
            step={4}
            title="Deployment"
            description="Design the chatbot system: prompt engineering, safety guardrails, inference optimization, and user interface."
          />
        </div>
      </SectionCard>

      <SectionCard title="Key Concepts">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ConceptCard
            title="Self-Supervised Learning"
            description="Models learn from raw text by predicting the next token, requiring no explicit labels. This enables training on virtually unlimited data."
          />
          <ConceptCard
            title="Transfer Learning"
            description="Pre-trained models capture general language knowledge that can be transferred to specific tasks through fine-tuning with minimal data."
          />
          <ConceptCard
            title="Emergent Abilities"
            description="As models scale up, they develop capabilities not present in smaller versions — like in-context learning and chain-of-thought reasoning."
          />
          <ConceptCard
            title="Scaling Laws"
            description="Performance improves predictably with more parameters, data, and compute, following power-law relationships discovered by researchers."
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function StatCard({ number, label, description }: { number: string; label: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-5 text-center hover:border-primary/30 transition-colors">
      <p className="text-2xl font-bold gradient-text mb-1">{number}</p>
      <p className="text-sm font-medium text-foreground mb-1">{label}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}

function PipelineStep({ step, title, description }: { step: number; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/30 transition-colors">
      <div
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
        style={{ background: "var(--gradient-primary)", color: "hsl(0 0% 100%)" }}
      >
        {step}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function ConceptCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/30 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
