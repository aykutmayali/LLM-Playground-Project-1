import { useState } from "react"
import { PageLayout, SectionCard } from "@/components/PageLayout"
import { cn } from "@/lib/utils"

export function RLHFPage() {
  return (
    <PageLayout
      id="rlhf"
      title="RL & RLHF"
      subtitle="Aligning language models with human preferences through reinforcement learning."
    >
      <SectionCard title="The Alignment Problem">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          After SFT, models can follow instructions but may still produce harmful, biased, or
          unhelpful responses. Reinforcement Learning from Human Feedback (RLHF) aligns the model
          with human values and preferences, making it more helpful, honest, and harmless.
        </p>
        <RLHFPipeline />
      </SectionCard>

      <SectionCard title="Reward Model Training">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Human annotators compare pairs of model responses and indicate which is better.
          These preference pairs train a reward model that learns to score responses.
        </p>
        <PreferenceDemo />
      </SectionCard>

      <SectionCard title="RL Algorithms">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AlgorithmCard
            name="PPO (Proximal Policy Optimization)"
            description="The classic RLHF algorithm. Optimizes the policy (LLM) to maximize reward while staying close to the reference model using a KL-divergence penalty. Stable but complex to implement."
            pros={["Stable training", "Well-studied", "Good performance"]}
            cons={["Complex infrastructure", "Requires reward model", "4 models in memory"]}
          />
          <AlgorithmCard
            name="DPO (Direct Preference Optimization)"
            description="Bypasses explicit reward modeling by directly optimizing the policy on preference pairs. Simpler than PPO with comparable results."
            pros={["No reward model needed", "Simpler training", "Fewer hyperparameters"]}
            cons={["Less flexible", "May underperform PPO at scale", "Needs quality data"]}
          />
          <AlgorithmCard
            name="GRPO (Group Relative Policy Optimization)"
            description="Used by DeepSeek. Generates multiple responses per prompt, scores them, and uses group-relative advantages. Efficient for verifiable tasks like math and code."
            pros={["No critic model", "Works with verifiable rewards", "Memory efficient"]}
            cons={["Needs verifiable tasks", "Higher variance", "Newer method"]}
          />
          <AlgorithmCard
            name="REINFORCE / Rule-based RL"
            description="For tasks with verifiable outcomes (math, code), use rule-based rewards instead of learned reward models. Provides exact signal without human annotation noise."
            pros={["Exact reward signal", "No annotation needed", "Scalable"]}
            cons={["Limited to verifiable tasks", "Sparse rewards", "Exploration challenges"]}
          />
        </div>
      </SectionCard>

      <SectionCard title="Verifiable Tasks & Reward Design">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Modern RLHF increasingly leverages tasks where correctness can be automatically verified,
          reducing reliance on expensive human feedback.
        </p>
        <div className="space-y-3">
          <RewardRow
            task="Mathematics"
            reward="Compare final answer against ground truth"
            example="Answer: 42 vs. Expected: 42 -> Reward: +1"
          />
          <RewardRow
            task="Code Generation"
            reward="Run against test suite, reward passes"
            example="5/5 tests passed -> Reward: +1.0"
          />
          <RewardRow
            task="Formal Verification"
            reward="Proof checker validates logical steps"
            example="Proof valid in Lean 4 -> Reward: +1"
          />
          <RewardRow
            task="Instruction Following"
            reward="Format/constraint checking (JSON, length)"
            example="Valid JSON output -> Reward: +0.5"
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function RLHFPipeline() {
  const steps = [
    { step: 1, title: "Collect Comparisons", desc: "Human annotators rank model outputs by preference" },
    { step: 2, title: "Train Reward Model", desc: "Learn a scoring function from human preferences" },
    { step: 3, title: "RL Optimization", desc: "Optimize the LLM policy against the reward model" },
    { step: 4, title: "Iterate", desc: "Collect new data, retrain reward model, repeat" },
  ]

  return (
    <div className="flex flex-col md:flex-row gap-3">
      {steps.map((s, i) => (
        <div key={s.step} className="flex-1 flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: "var(--gradient-primary)", color: "hsl(0 0% 100%)" }}
            >
              {s.step}
            </div>
            {i < steps.length - 1 && (
              <div className="hidden md:block w-px h-full bg-border mt-1" />
            )}
          </div>
          <div className="pb-3">
            <h4 className="text-sm font-semibold text-foreground">{s.title}</h4>
            <p className="text-xs text-muted-foreground">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function PreferenceDemo() {
  const [selected, setSelected] = useState<"a" | "b" | null>(null)

  return (
    <div className="rounded-lg border border-border bg-secondary/10 p-5">
      <p className="text-xs text-muted-foreground mb-3 font-medium">
        Prompt: &ldquo;Explain quantum computing in simple terms.&rdquo;
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <button
          onClick={() => setSelected("a")}
          className={cn(
            "rounded-lg border p-4 text-left transition-all",
            selected === "a"
              ? "border-neural-cyan bg-neural-cyan/5"
              : "border-border bg-secondary/20 hover:border-primary/30"
          )}
        >
          <span className="text-xs font-semibold text-muted-foreground">Response A</span>
          <p className="text-sm text-foreground mt-2 leading-relaxed">
            Quantum computing uses quantum bits (qubits) that can be both 0 and 1 at the same time,
            thanks to a property called superposition. This lets quantum computers explore many solutions
            simultaneously, making them powerful for specific problems like drug discovery and cryptography.
          </p>
        </button>
        <button
          onClick={() => setSelected("b")}
          className={cn(
            "rounded-lg border p-4 text-left transition-all",
            selected === "b"
              ? "border-neural-cyan bg-neural-cyan/5"
              : "border-border bg-secondary/20 hover:border-primary/30"
          )}
        >
          <span className="text-xs font-semibold text-muted-foreground">Response B</span>
          <p className="text-sm text-foreground mt-2 leading-relaxed">
            Quantum computing is a type of computation that harnesses quantum mechanical phenomena,
            such as superposition, entanglement, and interference, to process information in ways
            that classical computers cannot.
          </p>
        </button>
      </div>
      {selected && (
        <div className="animate-fade-in rounded-lg bg-primary/5 border border-primary/20 p-3">
          <p className="text-xs text-primary">
            {selected === "a"
              ? "Response A is preferred — it uses an analogy, gives concrete examples, and is accessible to non-experts. This preference signal trains the reward model."
              : "Response B is technically accurate but less accessible. The reward model would learn that simpler, example-rich explanations are preferred by humans."}
          </p>
        </div>
      )}
    </div>
  )
}

function AlgorithmCard({
  name,
  description,
  pros,
  cons,
}: {
  name: string
  description: string
  pros: string[]
  cons: string[]
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold gradient-text mb-2">{name}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <p className="text-xs font-medium text-neural-cyan mb-1">Pros</p>
          {pros.map((p) => (
            <p key={p} className="text-xs text-muted-foreground">+ {p}</p>
          ))}
        </div>
        <div>
          <p className="text-xs font-medium text-neural-pink mb-1">Cons</p>
          {cons.map((c) => (
            <p key={c} className="text-xs text-muted-foreground">- {c}</p>
          ))}
        </div>
      </div>
    </div>
  )
}

function RewardRow({ task, reward, example }: { task: string; reward: string; example: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
      <div className="flex items-center gap-3 mb-1">
        <span className="text-sm font-medium text-foreground">{task}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-1">{reward}</p>
      <code className="text-xs text-primary/80 bg-primary/5 px-2 py-0.5 rounded">{example}</code>
    </div>
  )
}
