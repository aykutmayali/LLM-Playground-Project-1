import { PageLayout, SectionCard } from "@/components/PageLayout"

const leaderboardData = [
  { rank: 1, model: "GPT-4o", org: "OpenAI", elo: 1287, license: "Proprietary" },
  { rank: 2, model: "Claude 3.5 Sonnet", org: "Anthropic", elo: 1271, license: "Proprietary" },
  { rank: 3, model: "Gemini 1.5 Pro", org: "Google", elo: 1260, license: "Proprietary" },
  { rank: 4, model: "Llama 3.1 405B", org: "Meta", elo: 1248, license: "Open" },
  { rank: 5, model: "DeepSeek-V3", org: "DeepSeek", elo: 1244, license: "Open" },
  { rank: 6, model: "Qwen2.5 72B", org: "Alibaba", elo: 1235, license: "Open" },
  { rank: 7, model: "Mistral Large", org: "Mistral", elo: 1220, license: "Proprietary" },
  { rank: 8, model: "Gemma 2 27B", org: "Google", elo: 1198, license: "Open" },
]

export function HumanEvalPage() {
  return (
    <PageLayout
      id="human-eval"
      title="Human Evaluation & Leaderboards"
      subtitle="Direct human judgment and community-driven rankings for comparing LLM capabilities."
    >
      <SectionCard title="Why Human Evaluation?">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Automated metrics and benchmarks can be gamed or may not reflect real-world usefulness.
          Human evaluation provides the most reliable signal for qualities like helpfulness,
          creativity, nuance, and safety. Leading evaluation platforms use Elo rating systems
          derived from pairwise human comparisons.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MethodCard
            title="Pairwise Comparison"
            description="Users compare two anonymous model responses side-by-side and pick the better one. Powers Chatbot Arena's Elo rankings."
          />
          <MethodCard
            title="Likert Scale Rating"
            description="Annotators rate individual responses on scales (1-5) for dimensions like helpfulness, accuracy, and safety."
          />
          <MethodCard
            title="Task Completion"
            description="Measure success rates on real-world tasks: email drafting, code debugging, research synthesis."
          />
        </div>
      </SectionCard>

      <SectionCard title="Chatbot Arena Leaderboard">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          LMSYS Chatbot Arena uses crowdsourced blind comparisons to build an Elo-based leaderboard.
          Users chat with two anonymous models simultaneously and vote for the better response.
          The scores below are illustrative of typical ranking patterns.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground w-12">#</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Model</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Organization</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">Elo Score</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground">License</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((row) => (
                <tr key={row.model} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                  <td className="py-3 px-4">
                    <span className={
                      row.rank <= 3 ? "text-sm font-bold text-primary" : "text-sm text-muted-foreground"
                    }>
                      {row.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-foreground">{row.model}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.org}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${((row.elo - 1150) / (1300 - 1150)) * 100}%`,
                            background: "var(--gradient-primary)",
                          }}
                        />
                      </div>
                      <span className="text-sm font-mono text-foreground">{row.elo}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs rounded-md px-2 py-0.5 ${
                      row.license === "Open"
                        ? "bg-neural-cyan/10 text-neural-cyan"
                        : "bg-neural-purple/10 text-neural-purple"
                    }`}>
                      {row.license}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Evaluation Challenges">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChallengeCard
            title="Annotator Disagreement"
            description="Different annotators may prefer different response styles. Inter-annotator agreement is often below 80% for subjective tasks."
          />
          <ChallengeCard
            title="Position Bias"
            description="In pairwise comparisons, annotators may prefer whichever response appears first or is longer, regardless of quality."
          />
          <ChallengeCard
            title="Benchmark Contamination"
            description="Models may have seen benchmark data during training, inflating scores. Detecting and preventing contamination is an ongoing challenge."
          />
          <ChallengeCard
            title="Cost & Scale"
            description="Human evaluation is expensive and slow. A single comprehensive evaluation can cost $10,000+ and take weeks."
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function MethodCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function ChallengeCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
      <h4 className="text-sm font-semibold text-foreground mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
