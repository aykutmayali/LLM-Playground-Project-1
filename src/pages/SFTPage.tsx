import { PageLayout, SectionCard, CodeBlock } from "@/components/PageLayout"

export function SFTPage() {
  return (
    <PageLayout
      id="sft"
      title="Supervised Fine-Tuning (SFT)"
      subtitle="Teaching a pre-trained model to follow instructions through curated demonstration data."
    >
      <SectionCard title="What is SFT?">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Supervised Fine-Tuning takes a pre-trained base model and trains it on high-quality
          instruction-response pairs. This transforms a next-token predictor into a helpful assistant
          that can follow user instructions. SFT is the first stage of post-training alignment.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PhaseCard
            phase="Before SFT"
            title="Base Model"
            description="Completes text but doesn't follow instructions. May generate unsafe or unhelpful content."
            color="text-neural-pink"
          />
          <PhaseCard
            phase="SFT Training"
            title="Instruction Tuning"
            description="Train on curated pairs: user instruction + ideal assistant response."
            color="text-neural-cyan"
          />
          <PhaseCard
            phase="After SFT"
            title="Chat Model"
            description="Follows instructions, maintains context, produces structured responses."
            color="text-neural-blue"
          />
        </div>
      </SectionCard>

      <SectionCard title="Training Data Format">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          SFT data consists of conversations between a user and an assistant, often formatted in a
          chat template with special tokens to delineate roles.
        </p>
        <CodeBlock
          language="json"
          code={`{
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful coding assistant."
    },
    {
      "role": "user", 
      "content": "Write a Python function to check if a number is prime."
    },
    {
      "role": "assistant",
      "content": "def is_prime(n):\\n    if n < 2:\\n        return False\\n    for i in range(2, int(n**0.5) + 1):\\n        if n % i == 0:\\n            return False\\n    return True"
    }
  ]
}`}
        />
      </SectionCard>

      <SectionCard title="Data Sources for SFT">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DataSourceCard
            title="Human-Written"
            description="Expert annotators write high-quality instruction-response pairs. Highest quality but expensive and slow."
            examples={["OpenAssistant", "Dolly 15k", "LIMA"]}
          />
          <DataSourceCard
            title="Model-Generated (Distillation)"
            description="Use stronger models (GPT-4, Claude) to generate training data for smaller models. Scalable but may propagate biases."
            examples={["Alpaca (GPT-3.5)", "WizardLM", "UltraChat"]}
          />
          <DataSourceCard
            title="Existing NLP Datasets"
            description="Convert traditional NLP tasks into instruction format. Covers many task types."
            examples={["FLAN Collection", "Super-NaturalInstructions", "P3"]}
          />
          <DataSourceCard
            title="Self-Instruct"
            description="Model generates its own instruction-response pairs, filtered by quality heuristics."
            examples={["Self-Instruct", "Evol-Instruct", "Orca"]}
          />
        </div>
      </SectionCard>

      <SectionCard title="Key Techniques">
        <div className="space-y-3">
          <TechniqueRow
            title="LoRA (Low-Rank Adaptation)"
            description="Freezes base model weights and adds small trainable adapter matrices. Reduces memory by 10-100x while maintaining quality."
          />
          <TechniqueRow
            title="QLoRA"
            description="Combines LoRA with 4-bit quantization of the base model. Enables fine-tuning 65B models on a single GPU."
          />
          <TechniqueRow
            title="Full Fine-Tuning"
            description="Updates all model parameters. Highest quality but requires significant compute. Used by leading labs."
          />
          <TechniqueRow
            title="Chat Templates"
            description="Standardized formatting (ChatML, Llama, etc.) that teaches the model to distinguish between system, user, and assistant messages."
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function PhaseCard({ phase, title, description, color }: { phase: string; title: string; description: string; color: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 text-center">
      <span className={`text-xs font-semibold ${color}`}>{phase}</span>
      <h3 className="text-base font-semibold text-foreground mt-1 mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}

function DataSourceCard({ title, description, examples }: { title: string; description: string; examples: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {examples.map((ex) => (
          <span key={ex} className="text-xs rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground">{ex}</span>
        ))}
      </div>
    </div>
  )
}

function TechniqueRow({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
      <div className="flex-shrink-0 w-1.5 h-full min-h-[2rem] rounded-full" style={{ background: "var(--gradient-primary)" }} />
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-1">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
