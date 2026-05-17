import { PageLayout, SectionCard, CodeBlock } from "@/components/PageLayout"

export function MetricsPage() {
  return (
    <PageLayout
      id="metrics"
      title="Traditional Metrics"
      subtitle="Quantitative measures for evaluating language model quality — perplexity, BLEU, ROUGE, and beyond."
    >
      <SectionCard title="Why Metrics Matter">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Automated metrics provide fast, reproducible ways to measure model performance. While no
          single metric captures everything, they serve as essential baselines for comparing models
          and tracking improvements during development.
        </p>
      </SectionCard>

      <SectionCard title="Key Metrics">
        <div className="space-y-4">
          <MetricCard
            name="Perplexity (PPL)"
            formula="PPL = exp(-1/N * sum(log P(token_i | context)))"
            description="Measures how well a model predicts the next token. Lower is better. A perplexity of 10 means the model is as uncertain as choosing among 10 equally likely options."
            range="1 to infinity (lower = better)"
            useCase="Language modeling quality, comparing base models"
          />
          <MetricCard
            name="BLEU (Bilingual Evaluation Understudy)"
            formula="BLEU = BP * exp(sum(w_n * log(p_n)))"
            description="Measures n-gram overlap between generated text and reference translations. Widely used in machine translation. Scores range from 0 to 1."
            range="0 to 1 (higher = better)"
            useCase="Machine translation, text generation"
          />
          <MetricCard
            name="ROUGE (Recall-Oriented Understudy)"
            formula="ROUGE-N = overlap_n-grams / reference_n-grams"
            description="Family of metrics measuring recall of n-grams from reference summaries. ROUGE-1 (unigrams), ROUGE-2 (bigrams), and ROUGE-L (longest common subsequence)."
            range="0 to 1 (higher = better)"
            useCase="Text summarization"
          />
          <MetricCard
            name="BERTScore"
            formula="F1 = 2 * (Precision * Recall) / (Precision + Recall)"
            description="Uses BERT embeddings to compute semantic similarity between generated and reference text. More robust to paraphrasing than n-gram metrics."
            range="0 to 1 (higher = better)"
            useCase="Any text generation task requiring semantic evaluation"
          />
        </div>
      </SectionCard>

      <SectionCard title="Perplexity Calculation Example">
        <CodeBlock
          language="python"
          code={`import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

def calculate_perplexity(model, tokenizer, text):
    """Calculate perplexity of a text string."""
    inputs = tokenizer(text, return_tensors="pt")
    
    with torch.no_grad():
        outputs = model(**inputs, labels=inputs["input_ids"])
        # Cross-entropy loss averaged over tokens
        loss = outputs.loss
    
    # Perplexity = exp(loss)
    perplexity = torch.exp(loss).item()
    return perplexity

# Example usage
model = AutoModelForCausalLM.from_pretrained("gpt2")
tokenizer = AutoTokenizer.from_pretrained("gpt2")

text = "The quick brown fox jumps over the lazy dog."
ppl = calculate_perplexity(model, tokenizer, text)
print(f"Perplexity: {ppl:.2f}")`}
        />
      </SectionCard>

      <SectionCard title="Limitations of Automated Metrics">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <LimitationCard
            title="Surface-Level Matching"
            description="N-gram metrics like BLEU and ROUGE don't capture semantic meaning. A perfect paraphrase can score poorly."
          />
          <LimitationCard
            title="Reference Dependency"
            description="Most metrics require reference text, but there are many valid ways to answer a question or write a summary."
          />
          <LimitationCard
            title="Task Mismatch"
            description="Perplexity measures prediction quality, not task performance. A low-perplexity model may still give unhelpful answers."
          />
          <LimitationCard
            title="Gaming Potential"
            description="Models can be optimized to game specific metrics without actually improving quality (Goodhart's Law)."
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function MetricCard({
  name,
  formula,
  description,
  range,
  useCase,
}: {
  name: string
  formula: string
  description: string
  range: string
  useCase: string
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-base font-semibold gradient-text mb-2">{name}</h3>
      <code className="block text-xs bg-secondary rounded px-3 py-2 mb-3 text-foreground/80 font-mono">{formula}</code>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="flex flex-wrap gap-4">
        <div>
          <span className="text-xs font-medium text-muted-foreground">Range: </span>
          <span className="text-xs text-foreground">{range}</span>
        </div>
        <div>
          <span className="text-xs font-medium text-muted-foreground">Use Case: </span>
          <span className="text-xs text-foreground">{useCase}</span>
        </div>
      </div>
    </div>
  )
}

function LimitationCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
      <h4 className="text-sm font-semibold text-foreground mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
