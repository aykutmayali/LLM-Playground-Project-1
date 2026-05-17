import { PageLayout, SectionCard } from "@/components/PageLayout"

export function ChatbotDesignPage() {
  return (
    <PageLayout
      id="chatbot-design"
      title="Chatbot System Design"
      subtitle="From model to product — the full architecture of a production chatbot system."
      heroImage="/images/chatbot-design.png"
    >
      <SectionCard title="System Architecture Overview">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          A production chatbot is far more than just a language model. It's a complex system combining
          prompt engineering, safety layers, retrieval augmentation, memory management, and user
          interface design. Each component plays a critical role in delivering a reliable experience.
        </p>
        <ArchitectureDiagram />
      </SectionCard>

      <SectionCard title="Core Components">
        <div className="space-y-3">
          <ComponentRow
            title="System Prompt"
            description="Defines the assistant's persona, capabilities, and constraints. Sets behavioral guidelines and response formatting rules."
            layer="Input Layer"
          />
          <ComponentRow
            title="Safety & Moderation"
            description="Input/output filters that detect and block harmful content, PII, prompt injections, and jailbreak attempts."
            layer="Safety Layer"
          />
          <ComponentRow
            title="RAG (Retrieval-Augmented Generation)"
            description="Retrieves relevant documents from a knowledge base to ground responses in factual, up-to-date information."
            layer="Knowledge Layer"
          />
          <ComponentRow
            title="Context Window Management"
            description="Manages conversation history within token limits using strategies like summarization, truncation, and sliding windows."
            layer="Memory Layer"
          />
          <ComponentRow
            title="Tool Use / Function Calling"
            description="Enables the model to call external APIs, run code, query databases, and interact with the real world."
            layer="Action Layer"
          />
          <ComponentRow
            title="Inference Optimization"
            description="KV-cache, speculative decoding, quantization (INT8/INT4), batching, and streaming for fast response times."
            layer="Serving Layer"
          />
        </div>
      </SectionCard>

      <SectionCard title="Prompt Engineering Patterns">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PatternCard
            title="Few-Shot Prompting"
            description="Provide examples of desired input-output pairs in the prompt to guide the model's behavior without fine-tuning."
            example="Q: What is 2+2?\nA: 4\n\nQ: What is the capital of France?\nA: Paris"
          />
          <PatternCard
            title="Chain-of-Thought"
            description="Instruct the model to reason step-by-step before giving a final answer. Dramatically improves performance on reasoning tasks."
            example="Let's think step by step:\n1. First, I identify...\n2. Then, I calculate...\n3. Therefore, the answer is..."
          />
          <PatternCard
            title="ReAct (Reason + Act)"
            description="Model alternates between reasoning about what to do and taking actions (tool calls). Enables complex multi-step task completion."
            example="Thought: I need to find...\nAction: search(query)\nObservation: ...\nThought: Now I know..."
          />
          <PatternCard
            title="Structured Output"
            description="Constrain model output to specific formats (JSON, XML, Markdown) for reliable parsing and integration with downstream systems."
            example='Output in JSON:\n{"answer": "...", "confidence": 0.95, "sources": [...]}'
          />
        </div>
      </SectionCard>

      <SectionCard title="Production Considerations">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ConsiderationCard
            title="Latency"
            items={["Streaming responses (SSE)", "KV-cache for multi-turn", "Speculative decoding", "Model distillation"]}
          />
          <ConsiderationCard
            title="Cost"
            items={["Prompt caching", "Smaller models for routing", "Batched inference", "Token usage monitoring"]}
          />
          <ConsiderationCard
            title="Reliability"
            items={["Fallback model chains", "Output validation", "Rate limiting", "Graceful degradation"]}
          />
        </div>
      </SectionCard>
    </PageLayout>
  )
}

function ArchitectureDiagram() {
  const layers = [
    { name: "User Interface", items: ["Chat UI", "API Gateway", "WebSocket"], color: "bg-neural-blue/10 border-neural-blue/30" },
    { name: "Safety Layer", items: ["Input Filter", "Output Filter", "PII Detector"], color: "bg-neural-pink/10 border-neural-pink/30" },
    { name: "Orchestration", items: ["Router", "Context Manager", "Tool Dispatcher"], color: "bg-neural-purple/10 border-neural-purple/30" },
    { name: "Intelligence", items: ["LLM Inference", "RAG Pipeline", "Memory Store"], color: "bg-neural-cyan/10 border-neural-cyan/30" },
    { name: "Infrastructure", items: ["GPU Cluster", "Vector DB", "Cache Layer"], color: "bg-primary/10 border-primary/30" },
  ]

  return (
    <div className="space-y-2">
      {layers.map((layer) => (
        <div
          key={layer.name}
          className={`rounded-lg border p-4 ${layer.color} transition-all hover:scale-[1.01]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">{layer.name}</span>
            <div className="flex gap-2">
              {layer.items.map((item) => (
                <span key={item} className="text-xs rounded-md bg-secondary/50 px-2 py-0.5 text-secondary-foreground">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ComponentRow({ title, description, layer }: { title: string; description: string; layer: string }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-border bg-secondary/20 p-4 hover:border-primary/20 transition-colors">
      <div className="flex-shrink-0 w-1.5 min-h-[2.5rem] rounded-full" style={{ background: "var(--gradient-primary)" }} />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          <span className="text-xs rounded-md bg-secondary px-2 py-0.5 text-muted-foreground">{layer}</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function PatternCard({ title, description, example }: { title: string; description: string; example: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      <pre className="text-xs bg-secondary/50 rounded-lg p-3 text-foreground/70 whitespace-pre-wrap overflow-x-auto">
        {example}
      </pre>
    </div>
  )
}

function ConsiderationCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5 hover:border-primary/20 transition-colors">
      <h3 className="text-sm font-semibold text-foreground mb-3">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
