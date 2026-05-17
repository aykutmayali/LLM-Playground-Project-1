import { useState, useCallback } from "react"
import { PageLayout, SectionCard, CodeBlock } from "@/components/PageLayout"
import { Button } from "@/components/ui/button"

export function TokenizationPage() {
  return (
    <PageLayout
      id="tokenization"
      title="Tokenization"
      subtitle="Breaking text into tokens — the fundamental units that language models process."
    >
      <SectionCard title="What is Tokenization?">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Tokenization converts raw text into a sequence of integer IDs that the model can process.
          Unlike simple word splitting, modern tokenizers use subword algorithms that balance vocabulary
          size with representation efficiency.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TokenTypeCard
            title="Character-level"
            example={'"Hello" → ["H","e","l","l","o"]'}
            pros="Small vocabulary (~100)"
            cons="Very long sequences"
          />
          <TokenTypeCard
            title="Word-level"
            example={'"Hello world" → ["Hello","world"]'}
            pros="Intuitive mapping"
            cons="Huge vocabulary, OOV words"
          />
          <TokenTypeCard
            title="Subword (BPE)"
            example={'"unhappiness" → ["un","happi","ness"]'}
            pros="Balanced vocab & length"
            cons="Not always linguistically meaningful"
          />
        </div>
      </SectionCard>

      <InteractiveTokenizer />

      <SectionCard title="Byte Pair Encoding (BPE) Algorithm">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          BPE starts with individual characters and iteratively merges the most frequent pair of tokens.
          This builds a vocabulary of subword units optimized for the training corpus.
        </p>
        <CodeBlock
          language="python"
          code={`def byte_pair_encoding(corpus, num_merges):
    """Simplified BPE algorithm."""
    # Start with character-level tokens
    vocab = list(set(char for word in corpus for char in word))
    
    # Represent words as character sequences
    words = {' '.join(word): count for word, count in corpus.items()}
    
    for i in range(num_merges):
        # Count all adjacent pairs
        pairs = count_pairs(words)
        if not pairs:
            break
        
        # Find the most frequent pair
        best_pair = max(pairs, key=pairs.get)
        
        # Merge the best pair in all words
        new_token = ''.join(best_pair)
        vocab.append(new_token)
        words = merge_pair(words, best_pair, new_token)
        
        print(f"Merge {i+1}: {best_pair} → {new_token}")
    
    return vocab`}
        />
      </SectionCard>

      <SectionCard title="Common Tokenizers">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: "GPT-2/3 (BPE)", vocab: "50,257", model: "GPT family", note: "Byte-level BPE with 256 base tokens" },
            { name: "SentencePiece", vocab: "32,000", model: "LLaMA, T5", note: "Language-agnostic, treats text as byte stream" },
            { name: "tiktoken", vocab: "100,277", model: "GPT-4", note: "Optimized BPE with cl100k_base encoding" },
            { name: "WordPiece", vocab: "30,522", model: "BERT", note: "Similar to BPE but uses likelihood instead of frequency" },
          ].map((t) => (
            <div key={t.name} className="rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-foreground">{t.name}</h3>
                <span className="text-xs font-medium text-primary">{t.vocab} tokens</span>
              </div>
              <p className="text-xs text-muted-foreground mb-1">Used by: {t.model}</p>
              <p className="text-xs text-muted-foreground">{t.note}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function TokenTypeCard({ title, example, pros, cons }: { title: string; example: string; pros: string; cons: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-4">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <code className="block text-xs bg-secondary rounded px-2 py-1.5 mb-3 text-foreground/80">{example}</code>
      <p className="text-xs text-neural-cyan mb-0.5">+ {pros}</p>
      <p className="text-xs text-neural-pink">- {cons}</p>
    </div>
  )
}

function InteractiveTokenizer() {
  const [input, setInput] = useState("The large language model generates text token by token.")
  const [tokens, setTokens] = useState<string[]>([])

  const tokenize = useCallback(() => {
    // Simplified BPE-like tokenization for demo
    const commonSubwords = [
      "The", " large", " language", " model", " generat", "es", " text",
      " token", " by", " token", ".",
    ]
    const result: string[] = []
    let remaining = input

    while (remaining.length > 0) {
      let matched = false
      for (const sub of commonSubwords) {
        if (remaining.startsWith(sub)) {
          result.push(sub)
          remaining = remaining.slice(sub.length)
          matched = true
          break
        }
      }
      if (!matched) {
        result.push(remaining[0])
        remaining = remaining.slice(1)
      }
    }
    setTokens(result)
  }, [input])

  const colors = [
    "bg-neural-blue/20 border-neural-blue/40",
    "bg-neural-purple/20 border-neural-purple/40",
    "bg-neural-cyan/20 border-neural-cyan/40",
    "bg-neural-pink/20 border-neural-pink/40",
  ]

  return (
    <SectionCard title="Interactive Tokenizer Demo">
      <p className="text-sm text-muted-foreground mb-4">
        Enter text below and see how it gets split into tokens using a simplified BPE-style tokenizer.
      </p>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Input Text</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary/30 p-3 text-sm text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            rows={2}
          />
        </div>
        <Button onClick={tokenize}>Tokenize</Button>
        {tokens.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-muted-foreground">Tokens: {tokens.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tokens.map((token, i) => (
                <span
                  key={`${token}-${i}`}
                  className={`inline-flex items-center rounded-md border px-2 py-1 text-xs font-mono text-foreground ${colors[i % colors.length]}`}
                >
                  {token.replace(/ /g, "\u2423")}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionCard>
  )
}
