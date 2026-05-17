import { PageLayout, SectionCard } from "@/components/PageLayout"

export function DataCleaningPage() {
  return (
    <PageLayout
      id="data-cleaning"
      title="Data Cleaning"
      subtitle="From raw web crawls to high-quality training data — filtering, deduplication, and quality assessment."
    >
      <SectionCard title="Why Data Cleaning Matters">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Raw web data is noisy — full of boilerplate, duplicates, low-quality content, and harmful material.
          Data cleaning pipelines are critical for producing models that are capable, reliable, and safe.
          Research shows that data quality has more impact on model performance than data quantity.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CleaningMetric label="Raw Data" value="~100TB" status="before" />
          <CleaningMetric label="After Cleaning" value="~5TB" status="after" />
          <CleaningMetric label="Reduction" value="~95%" status="reduction" />
        </div>
      </SectionCard>

      <SectionCard title="Major Cleaning Datasets & Pipelines">
        <div className="space-y-4">
          <DatasetCard
            name="RefinedWeb"
            org="Technology Innovation Institute"
            description="Demonstrated that properly filtered web data alone can match curated datasets. Uses aggressive deduplication with MinHash and strict quality filtering."
            steps={["URL filtering", "Content extraction", "Language identification", "Quality filtering", "MinHash deduplication", "Exact substring dedup"]}
          />
          <DatasetCard
            name="Dolma"
            org="AI2 (Allen Institute for AI)"
            description="Open dataset powering OLMo models. Combines web, books, code, Wikipedia, and academic papers with transparent preprocessing."
            steps={["Language filtering", "Quality classifier", "Content filtering", "Deduplication (Bloom filter)", "PII removal", "Mixing ratios"]}
          />
          <DatasetCard
            name="FineWeb"
            org="Hugging Face"
            description="15 trillion tokens of cleaned English web data from Common Crawl. State-of-the-art open dataset with emphasis on reproducibility."
            steps={["URL dedup", "Trafilatura extraction", "Language ID (fastText)", "Quality scoring", "MinHash dedup", "Custom heuristics"]}
          />
        </div>
      </SectionCard>

      <SectionCard title="Cleaning Techniques">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TechniqueCard
            title="Deduplication"
            description="Removes exact and near-duplicate documents to prevent models from memorizing repeated content. Uses techniques like MinHash LSH and Bloom filters."
            impact="Reduces training data by 30-50%"
          />
          <TechniqueCard
            title="Quality Filtering"
            description="Scores documents based on language model perplexity, text statistics (word count, symbol ratio), and trained classifiers."
            impact="Removes 60-80% of raw web content"
          />
          <TechniqueCard
            title="Content Filtering"
            description="Removes toxic, NSFW, and personally identifiable information (PII) using classifiers and pattern matching."
            impact="Critical for model safety"
          />
          <TechniqueCard
            title="Language Identification"
            description="Uses fastText classifiers to detect document language and filter to desired languages for training."
            impact="Filters 20-40% of non-target languages"
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function CleaningMetric({ label, value, status }: { label: string; value: string; status: string }) {
  const colorMap: Record<string, string> = {
    before: "text-neural-pink",
    after: "text-neural-cyan",
    reduction: "text-neural-purple",
  }
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-5 text-center">
      <p className={`text-2xl font-bold ${colorMap[status] || "text-foreground"}`}>{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  )
}

function DatasetCard({
  name,
  org,
  description,
  steps,
}: {
  name: string
  org: string
  description: string
  steps: string[]
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-base font-semibold gradient-text">{name}</h3>
        <span className="text-xs text-muted-foreground">by {org}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {steps.map((step, i) => (
          <span
            key={step}
            className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground"
          >
            <span className="text-primary font-medium">{i + 1}.</span> {step}
          </span>
        ))}
      </div>
    </div>
  )
}

function TechniqueCard({ title, description, impact }: { title: string; description: string; impact: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1">
        <span className="text-xs font-medium text-primary">{impact}</span>
      </div>
    </div>
  )
}
