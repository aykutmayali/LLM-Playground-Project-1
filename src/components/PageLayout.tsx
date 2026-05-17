import { type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useProgress } from "@/lib/progress"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle } from "lucide-react"

interface PageLayoutProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  heroImage?: string
}

export function PageLayout({ id, title, subtitle, children, heroImage }: PageLayoutProps) {
  const { isCompleted, togglePage } = useProgress()
  const completed = isCompleted(id)

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      {heroImage && (
        <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden mb-8">
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, hsl(228 28% 6%), hsl(228 28% 6% / 0.3))",
            }}
          />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">{title}</h1>
            {subtitle && <p className="text-sm md:text-base text-muted-foreground max-w-xl">{subtitle}</p>}
          </div>
        </div>
      )}

      {/* Title without hero */}
      {!heroImage && (
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">{title}</h1>
          {subtitle && <p className="text-base text-muted-foreground max-w-xl">{subtitle}</p>}
        </div>
      )}

      {/* Content */}
      <div className="space-y-8">{children}</div>

      {/* Completion Toggle */}
      <div className="mt-12 pt-6 border-t border-border flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {completed ? "You completed this section" : "Mark this section as complete when you're done"}
        </span>
        <Button
          onClick={() => togglePage(id)}
          variant={completed ? "default" : "outline"}
          className={cn(
            "gap-2 transition-all",
            completed && "glow-effect"
          )}
        >
          {completed ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <Circle className="w-4 h-4" />
          )}
          {completed ? "Completed" : "Mark Complete"}
        </Button>
      </div>
    </div>
  )
}

export function SectionCard({
  title,
  children,
  className,
}: {
  title?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-6", className)}>
      {title && <h2 className="text-lg font-semibold text-foreground mb-4">{title}</h2>}
      {children}
    </div>
  )
}

export function InfoGrid({ items }: { items: { label: string; value: string; color?: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-border bg-secondary/50 p-4 hover:border-primary/30 transition-colors"
        >
          <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
          <p className={cn("text-sm font-medium", item.color || "text-foreground")}>{item.value}</p>
        </div>
      ))}
    </div>
  )
}

export function CodeBlock({ code, language = "python" }: { code: string; language?: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <span className="text-xs font-medium text-muted-foreground">{language}</span>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="text-foreground/90">{code}</code>
      </pre>
    </div>
  )
}
