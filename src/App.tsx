import { useState } from "react"
import { cn } from "@/lib/utils"
import { ProgressProvider } from "@/lib/progress"
import { Sidebar } from "@/components/Sidebar"
import { OverviewPage } from "@/pages/OverviewPage"
import { DataCollectionPage } from "@/pages/DataCollectionPage"
import { DataCleaningPage } from "@/pages/DataCleaningPage"
import { TokenizationPage } from "@/pages/TokenizationPage"
import { ArchitecturePage } from "@/pages/ArchitecturePage"
import { TextGenerationPage } from "@/pages/TextGenerationPage"
import { SFTPage } from "@/pages/SFTPage"
import { RLHFPage } from "@/pages/RLHFPage"
import { MetricsPage } from "@/pages/MetricsPage"
import { BenchmarksPage } from "@/pages/BenchmarksPage"
import { HumanEvalPage } from "@/pages/HumanEvalPage"
import { ChatbotDesignPage } from "@/pages/ChatbotDesignPage"

const pageMap: Record<string, React.ComponentType> = {
  "overview": OverviewPage,
  "data-collection": DataCollectionPage,
  "data-cleaning": DataCleaningPage,
  "tokenization": TokenizationPage,
  "architecture": ArchitecturePage,
  "text-generation": TextGenerationPage,
  "sft": SFTPage,
  "rlhf": RLHFPage,
  "metrics": MetricsPage,
  "benchmarks": BenchmarksPage,
  "human-eval": HumanEvalPage,
  "chatbot-design": ChatbotDesignPage,
}

function App() {
  const [activePage, setActivePage] = useState("overview")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const ActivePage = pageMap[activePage] || OverviewPage

  const handleNavigate = (id: string) => {
    setActivePage(id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <ProgressProvider>
      <div className="min-h-screen bg-background">
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main
          className={cn(
            "min-h-screen transition-all duration-300",
            sidebarCollapsed ? "ml-16" : "ml-64"
          )}
        >
          {/* Top glow effect */}
          <div
            className="fixed top-0 left-0 right-0 h-64 pointer-events-none z-10"
            style={{ background: "var(--gradient-glow)" }}
          />

          <div className="relative z-20 max-w-4xl mx-auto px-6 py-8 md:px-8 md:py-12">
            <ActivePage />
          </div>
        </main>
      </div>
    </ProgressProvider>
  )
}

export default App
