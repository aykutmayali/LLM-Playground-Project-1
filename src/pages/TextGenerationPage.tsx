import { useState, useCallback } from "react"
import { PageLayout, SectionCard } from "@/components/PageLayout"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function TextGenerationPage() {
  return (
    <PageLayout
      id="text-generation"
      title="Text Generation"
      subtitle="How LLMs generate text — from greedy decoding to sophisticated sampling strategies."
    >
      <SectionCard title="How Text Generation Works">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          LLMs generate text one token at a time. At each step, the model produces a probability
          distribution over its entire vocabulary. The decoding strategy determines which token
          is selected from this distribution, dramatically affecting output quality and diversity.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StrategyCard
            title="Deterministic Methods"
            items={[
              { name: "Greedy Search", desc: "Always picks the highest-probability token. Fast but repetitive." },
              { name: "Beam Search", desc: "Tracks top-k sequences simultaneously. Better quality but computationally expensive." },
            ]}
          />
          <StrategyCard
            title="Stochastic Methods"
            items={[
              { name: "Top-k Sampling", desc: "Samples from the k most likely tokens. Adds diversity." },
              { name: "Top-p (Nucleus)", desc: "Samples from the smallest set whose cumulative probability exceeds p." },
            ]}
          />
        </div>
      </SectionCard>

      <InteractiveDecoding />

      <SectionCard title="Temperature Scaling">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Temperature controls the "sharpness" of the probability distribution before sampling.
          Lower temperatures make the model more confident (deterministic), while higher temperatures
          increase randomness and creativity.
        </p>
        <TemperatureDemo />
      </SectionCard>

      <SectionCard title="Comparison of Strategies">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Strategy</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Quality</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Diversity</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Speed</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Use Case</th>
              </tr>
            </thead>
            <tbody>
              {[
                { strategy: "Greedy", quality: "Medium", diversity: "None", speed: "Fastest", use: "Code completion, factual QA" },
                { strategy: "Beam Search", quality: "High", diversity: "Low", speed: "Slow", use: "Translation, summarization" },
                { strategy: "Top-k", quality: "Medium-High", diversity: "Medium", speed: "Fast", use: "Creative writing, dialogue" },
                { strategy: "Top-p", quality: "High", diversity: "High", speed: "Fast", use: "General text generation" },
              ].map((row) => (
                <tr key={row.strategy} className="border-b border-border/50 hover:bg-secondary/20">
                  <td className="py-3 px-4 font-medium text-foreground">{row.strategy}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.quality}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.diversity}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.speed}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function StrategyCard({ title, items }: { title: string; items: { name: string; desc: string }[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5">
      <h3 className="text-sm font-semibold text-foreground mb-3">{title}</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.name}>
            <p className="text-sm font-medium text-foreground">{item.name}</p>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// Simulated vocabulary with probabilities
const vocab = [
  { token: "the", prob: 0.25 },
  { token: "a", prob: 0.15 },
  { token: "beautiful", prob: 0.12 },
  { token: "dark", prob: 0.10 },
  { token: "mysterious", prob: 0.08 },
  { token: "quiet", prob: 0.07 },
  { token: "old", prob: 0.06 },
  { token: "small", prob: 0.05 },
  { token: "strange", prob: 0.04 },
  { token: "ancient", prob: 0.03 },
  { token: "forgotten", prob: 0.025 },
  { token: "hidden", prob: 0.025 },
]

function InteractiveDecoding() {
  const [method, setMethod] = useState<"greedy" | "beam" | "topk" | "topp">("greedy")
  const [k, setK] = useState(5)
  const [p, setP] = useState(0.9)
  const [selectedToken, setSelectedToken] = useState<string | null>(null)

  const getHighlighted = useCallback(() => {
    switch (method) {
      case "greedy":
        return new Set([vocab[0].token])
      case "beam":
        return new Set(vocab.slice(0, 3).map((v) => v.token))
      case "topk":
        return new Set(vocab.slice(0, k).map((v) => v.token))
      case "topp": {
        let cumulative = 0
        const selected = new Set<string>()
        for (const v of vocab) {
          if (cumulative >= p) break
          selected.add(v.token)
          cumulative += v.prob
        }
        return selected
      }
    }
  }, [method, k, p])

  const highlighted = getHighlighted()

  const selectRandom = () => {
    const candidates = vocab.filter((v) => highlighted.has(v.token))
    if (candidates.length === 0) return
    if (method === "greedy") {
      setSelectedToken(candidates[0].token)
    } else {
      const totalProb = candidates.reduce((s, c) => s + c.prob, 0)
      let r = Math.random() * totalProb
      for (const c of candidates) {
        r -= c.prob
        if (r <= 0) {
          setSelectedToken(c.token)
          return
        }
      }
      setSelectedToken(candidates[candidates.length - 1].token)
    }
  }

  return (
    <SectionCard title="Interactive Decoding Demo">
      <p className="text-sm text-muted-foreground mb-4">
        Given the prompt "It was", explore how different decoding strategies select the next token.
        The bars show each token's probability. Highlighted tokens are candidates under the current strategy.
      </p>

      {/* Strategy selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {([
          ["greedy", "Greedy"],
          ["beam", "Beam (k=3)"],
          ["topk", "Top-k"],
          ["topp", "Top-p"],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => { setMethod(id); setSelectedToken(null); }}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
              method === id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Parameters */}
      {method === "topk" && (
        <div className="flex items-center gap-3 mb-4">
          <label className="text-xs text-muted-foreground">k = {k}</label>
          <input
            type="range"
            min={1}
            max={12}
            value={k}
            onChange={(e) => { setK(Number(e.target.value)); setSelectedToken(null); }}
            className="flex-1 accent-[hsl(var(--primary))]"
          />
        </div>
      )}
      {method === "topp" && (
        <div className="flex items-center gap-3 mb-4">
          <label className="text-xs text-muted-foreground">p = {p.toFixed(2)}</label>
          <input
            type="range"
            min={0.1}
            max={1.0}
            step={0.05}
            value={p}
            onChange={(e) => { setP(Number(e.target.value)); setSelectedToken(null); }}
            className="flex-1 accent-[hsl(var(--primary))]"
          />
        </div>
      )}

      {/* Probability bars */}
      <div className="space-y-1.5 mb-4">
        {vocab.map((v) => {
          const isCandidate = highlighted.has(v.token)
          const isSelected = selectedToken === v.token
          return (
            <div key={v.token} className="flex items-center gap-3">
              <span className={cn(
                "w-20 text-xs font-mono text-right",
                isSelected ? "text-primary font-bold" : isCandidate ? "text-foreground" : "text-muted-foreground/50"
              )}>
                {v.token}
              </span>
              <div className="flex-1 h-5 rounded bg-secondary/30 overflow-hidden relative">
                <div
                  className={cn(
                    "h-full rounded transition-all duration-300",
                    isSelected
                      ? "opacity-100"
                      : isCandidate ? "opacity-80" : "opacity-20"
                  )}
                  style={{
                    width: `${v.prob * 100 * 3}%`,
                    background: isSelected
                      ? "var(--gradient-accent)"
                      : isCandidate
                        ? "var(--gradient-primary)"
                        : "hsl(var(--muted))",
                  }}
                />
              </div>
              <span className={cn(
                "text-xs font-mono w-12",
                isCandidate ? "text-foreground" : "text-muted-foreground/40"
              )}>
                {(v.prob * 100).toFixed(1)}%
              </span>
            </div>
          )
        })}
      </div>

      <Button onClick={selectRandom} size="sm">
        {method === "greedy" ? "Select Token" : "Sample Token"}
      </Button>
      {selectedToken && (
        <span className="ml-3 text-sm text-foreground">
          Selected: <span className="font-semibold text-primary">&ldquo;{selectedToken}&rdquo;</span>
        </span>
      )}
    </SectionCard>
  )
}

function TemperatureDemo() {
  const [temp, setTemp] = useState(1.0)

  // Apply temperature scaling to probabilities
  const scaled = vocab.map((v) => ({
    ...v,
    scaledProb: Math.exp(Math.log(v.prob) / temp),
  }))
  const totalScaled = scaled.reduce((s, v) => s + v.scaledProb, 0)
  const normalized = scaled.map((v) => ({ ...v, finalProb: v.scaledProb / totalScaled }))

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <label className="text-xs text-muted-foreground whitespace-nowrap">Temperature: {temp.toFixed(2)}</label>
        <input
          type="range"
          min={0.1}
          max={2.0}
          step={0.05}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          className="flex-1 accent-[hsl(var(--primary))]"
        />
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {temp < 0.5 ? "Focused" : temp < 1.2 ? "Balanced" : "Creative"}
        </span>
      </div>
      <div className="space-y-1">
        {normalized.slice(0, 8).map((v) => (
          <div key={v.token} className="flex items-center gap-3">
            <span className="w-20 text-xs font-mono text-right text-foreground">{v.token}</span>
            <div className="flex-1 h-4 rounded bg-secondary/30 overflow-hidden">
              <div
                className="h-full rounded transition-all duration-300"
                style={{
                  width: `${v.finalProb * 100 * 2.5}%`,
                  background: "var(--gradient-primary)",
                }}
              />
            </div>
            <span className="text-xs font-mono w-12 text-muted-foreground">
              {(v.finalProb * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
