import { PageLayout, SectionCard, CodeBlock } from "@/components/PageLayout"

export function DataCollectionPage() {
  return (
    <PageLayout
      id="data-collection"
      title="Data Collection"
      subtitle="How billions of text documents are gathered from across the internet to build training datasets."
      heroImage="/images/data-processing.png"
    >
      <SectionCard title="Web Crawling at Scale">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          LLM training begins with collecting massive amounts of text from the internet.
          This can be done through manual crawling or by leveraging existing large-scale crawl datasets.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MethodCard
            title="Manual Crawling"
            items={[
              "Custom web scrapers targeting specific domains",
              "Respect for robots.txt and rate limits",
              "Higher quality but limited scale",
              "Used for curated domain-specific data",
            ]}
          />
          <MethodCard
            title="Common Crawl"
            items={[
              "Open repository of web crawl data since 2008",
              "Petabytes of raw HTML from billions of pages",
              "Free and publicly available",
              "Foundation for most LLM training datasets",
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard title="Data Sources">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Modern LLM training mixes data from diverse sources to ensure broad knowledge coverage.
        </p>
        <div className="space-y-2">
          {[
            { source: "Web Pages", pct: 65, desc: "Common Crawl filtered and deduplicated web content" },
            { source: "Books", pct: 12, desc: "Digitized books covering fiction, non-fiction, and textbooks" },
            { source: "Code", pct: 10, desc: "GitHub repositories across all programming languages" },
            { source: "Academic Papers", pct: 5, desc: "ArXiv, PubMed, and other research repositories" },
            { source: "Wikipedia", pct: 4, desc: "High-quality encyclopedic content in multiple languages" },
            { source: "Conversations", pct: 4, desc: "Forums, Q&A sites, and filtered social media" },
          ].map((item) => (
            <DataSourceBar key={item.source} {...item} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Common Crawl Pipeline">
        <CodeBlock
          language="python"
          code={`# Simplified Common Crawl processing pipeline
import warcio
from urllib.parse import urlparse

def process_warc(warc_path):
    """Process a WARC file from Common Crawl."""
    documents = []
    
    with open(warc_path, 'rb') as f:
        for record in warcio.ArchiveIterator(f):
            if record.rec_type == 'response':
                url = record.rec_headers.get('WARC-Target-URI')
                content = record.content_stream().read()
                
                # Extract text from HTML
                text = extract_text(content)
                
                # Apply basic quality filters
                if len(text) > 100 and is_valid_language(text):
                    documents.append({
                        'url': url,
                        'domain': urlparse(url).netloc,
                        'text': text,
                    })
    
    return documents`}
        />
      </SectionCard>
    </PageLayout>
  )
}

function MethodCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-5">
      <h3 className="text-sm font-semibold text-foreground mb-3">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function DataSourceBar({ source, pct, desc }: { source: string; pct: number; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/20 p-3 hover:border-primary/20 transition-colors">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{source}</span>
        <span className="text-xs font-semibold text-primary">{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary mb-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: "var(--gradient-primary)" }}
        />
      </div>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  )
}
