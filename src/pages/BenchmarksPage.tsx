import { useState } from "react"
import { PageLayout, SectionCard } from "@/components/PageLayout"
import { cn } from "@/lib/utils"

const benchmarks = [
  {
    id: "mmlu",
    name: "MMLU",
    fullName: "Massive Multitask Language Understanding",
    tasks: "57 subjects",
    description: "Tests knowledge across 57 academic subjects including STEM, humanities, and social sciences. Multiple-choice format with 4 options. The standard benchmark for measuring breadth of knowledge.",
    scores: [
      { model: "GPT-4o", score: 88.7 },
      { model: "Claude 3.5 Sonnet", score: 88.3 },
      { model: "Gemini 1.5 Pro", score: 85.9 },
      { model: "Llama 3.1 405B", score: 87.3 },
      { model: "DeepSeek-V3", score: 87.1 },
    ],
  },
  {
    id: "humaneval",
    name: "HumanEval",
    fullName: "Human Evaluation for Code",
    tasks: "164 problems",
    description: "Measures code generation ability using 164 hand-written Python programming problems. Uses pass@k metric — the probability of generating a correct solution within k attempts.",
    scores: [
      { model: "GPT-4o", score: 90.2 },
      { model: "Claude 3.5 Sonnet", score: 92.0 },
      { model: "DeepSeek-V3", score: 82.6 },
      { model: "Gemini 1.5 Pro", score: 84.1 },
      { model: "Llama 3.1 405B", score: 89.0 },
    ],
  },
  {
    id: "gsm8k",
    name: "GSM8K",
    fullName: "Grade School Math 8K",
    tasks: "8,500 problems",
    description: "Tests mathematical reasoning with grade-school-level word problems. Requires multi-step reasoning. Models must show their work and arrive at the correct numerical answer.",
    scores: [
      { model: "GPT-4o", score: 95.8 },
      { model: "Claude 3.5 Sonnet", score: 96.4 },
      { model: "DeepSeek-V3", score: 89.3 },
      { model: "Gemini 1.5 Pro", score: 91.7 },
      { model: "Llama 3.1 405B", score: 96.8 },
    ],
  },
  {
    id: "arc",
    name: "ARC",
    fullName: "AI2 Reasoning Challenge",
    tasks: "7,787 questions",
    description: "Science exam questions split into Easy and Challenge sets. Challenge questions require deeper reasoning and are not solvable by simple retrieval or co-occurrence.",
    scores: [
      { model: "GPT-4o", score: 96.4 },
      { model: "Claude 3.5 Sonnet", score: 96.7 },
      { model: "DeepSeek-V3", score: 91.4 },
      { model: "Gemini 1.5 Pro", score: 93.1 },
      { model: "Llama 3.1 405B", score: 96.9 },
    ],
  },
]

export function BenchmarksPage() {
  const [selected, setSelected] = useState("mmlu")
  const active = benchmarks.find((b) => b.id === selected)!

  return (
    <PageLayout
      id="benchmarks"
      title="Task-Specific Benchmarks"
      subtitle="Standardized test suites for measuring LLM capabilities across knowledge, reasoning, and coding."
    >
      <SectionCard title="Why Benchmarks?">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Benchmarks provide standardized, reproducible evaluation of model capabilities. They enable
          fair comparison between models and track progress over time. However, no single benchmark
          captures the full picture — models may overfit to benchmark-specific patterns.
        </p>
      </SectionCard>

      <SectionCard title="Benchmark Explorer">
        <div className="flex flex-wrap gap-2 mb-6">
          {benchmarks.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelected(b.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium border transition-all",
                selected === b.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
              )}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-secondary/10 p-6 animate-fade-in" key={active.id}>
          <div className="mb-4">
            <h3 className="text-lg font-bold gradient-text">{active.name}</h3>
            <p className="text-xs text-muted-foreground">{active.fullName} &middot; {active.tasks}</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">{active.description}</p>

          <div className="space-y-2">
            {[...active.scores]
              .sort((a, b) => b.score - a.score)
              .map((s, i) => {
                const maxScore = Math.max(...active.scores.map((x) => x.score))
                return (
                  <div key={s.model} className="flex items-center gap-3">
                    <span className={cn(
                      "w-6 text-center text-xs font-bold",
                      i === 0 ? "text-neural-cyan" : "text-muted-foreground"
                    )}>
                      {i + 1}
                    </span>
                    <span className="w-36 text-sm text-foreground truncate">{s.model}</span>
                    <div className="flex-1 h-5 rounded bg-secondary/30 overflow-hidden">
                      <div
                        className="h-full rounded transition-all duration-700"
                        style={{
                          width: `${(s.score / maxScore) * 100}%`,
                          background: i === 0 ? "var(--gradient-accent)" : "var(--gradient-primary)",
                          opacity: 1 - i * 0.12,
                        }}
                      />
                    </div>
                    <span className="text-sm font-mono font-medium text-foreground w-14 text-right">
                      {s.score}%
                    </span>
                  </div>
                )
              })}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Benchmark Categories">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CategoryCard
            title="Knowledge & Understanding"
            benchmarks={["MMLU", "ARC", "TriviaQA", "GPQA"]}
            description="Test factual knowledge across academic domains"
          />
          <CategoryCard
            title="Reasoning & Math"
            benchmarks={["GSM8K", "MATH", "BBH", "ARC-Challenge"]}
            description="Evaluate multi-step logical and mathematical reasoning"
          />
          <CategoryCard
            title="Code Generation"
            benchmarks={["HumanEval", "MBPP", "LiveCodeBench", "SWE-bench"]}
            description="Measure ability to write, debug, and understand code"
          />
          <CategoryCard
            title="Instruction Following"
            benchmarks={["IFEval", "MT-Bench", "AlpacaEval", "Arena-Hard"]}
            description="Assess how well models follow complex instructions"
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function CategoryCard({
  title,
  benchmarks,
  description,
}: {
  title: string
  benchmarks: string[]
  description: string
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {benchmarks.map((b) => (
          <span key={b} className="text-xs rounded-md bg-primary/10 text-primary px-2 py-0.5">{b}</span>
        ))}
      </div>
    </div>
  )
}
