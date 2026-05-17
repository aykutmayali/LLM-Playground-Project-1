import { useState } from "react"
import { cn } from "@/lib/utils"
import { navigation, type NavItem } from "@/lib/navigation"
import { useProgress } from "@/lib/progress"
import {
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeft,
  CheckCircle2,
  Circle,
} from "lucide-react"

interface SidebarProps {
  activePage: string
  onNavigate: (id: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ activePage, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  const { isCompleted, progressPercent } = useProgress()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col z-30",
        "transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2 animate-fade-in">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: "var(--gradient-primary)" }}>
              <span className="text-sm font-bold" style={{ color: "hsl(0 0% 100%)" }}>LP</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-foreground">LLM Playground</h1>
              <p className="text-xs text-muted-foreground">Interactive Learning</p>
            </div>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-md hover:bg-sidebar-hover text-muted-foreground hover:text-foreground transition-colors"
        >
          {collapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* Progress Bar */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="text-xs font-medium text-foreground">{progressPercent}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progressPercent}%`,
                background: "var(--gradient-primary)",
              }}
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {navigation.map((item) => (
          <SidebarItem
            key={item.id}
            item={item}
            activePage={activePage}
            onNavigate={onNavigate}
            collapsed={collapsed}
            isCompleted={isCompleted}
          />
        ))}
      </nav>
    </aside>
  )
}

function SidebarItem({
  item,
  activePage,
  onNavigate,
  collapsed,
  isCompleted,
}: {
  item: NavItem
  activePage: string
  onNavigate: (id: string) => void
  collapsed: boolean
  isCompleted: (id: string) => boolean
}) {
  const [expanded, setExpanded] = useState(
    item.children?.some((c) => c.id === activePage) ?? false
  )
  const hasChildren = !!item.children?.length
  const isActive = item.id === activePage
  const Icon = item.icon

  const handleClick = () => {
    if (hasChildren) {
      setExpanded(!expanded)
    } else {
      onNavigate(item.id)
    }
  }

  if (collapsed) {
    return (
      <div className="mb-1">
        <button
          onClick={() => {
            if (!hasChildren) onNavigate(item.id)
            else if (item.children?.[0]) onNavigate(item.children[0].id)
          }}
          className={cn(
            "w-full flex items-center justify-center p-2.5 rounded-lg transition-all",
            isActive
              ? "bg-primary/10 text-primary"
              : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground"
          )}
          title={item.label}
        >
          <Icon className="w-4.5 h-4.5" />
        </button>
      </div>
    )
  }

  return (
    <div className="mb-0.5">
      <button
        onClick={handleClick}
        className={cn(
          "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all",
          isActive
            ? "bg-primary/10 text-primary font-medium"
            : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground",
          hasChildren && "font-medium"
        )}
      >
        <Icon className="w-4 h-4 flex-shrink-0" />
        <span className="flex-1 text-left truncate">{item.label}</span>
        {!hasChildren && isCompleted(item.id) && (
          <CheckCircle2 className="w-3.5 h-3.5 text-neural-cyan flex-shrink-0" />
        )}
        {hasChildren && (
          expanded
            ? <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" />
            : <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
        )}
      </button>

      {hasChildren && expanded && (
        <div className="ml-4 mt-0.5 pl-3 border-l border-sidebar-border animate-stagger">
          {item.children!.map((child) => {
            const ChildIcon = child.icon
            const childActive = child.id === activePage
            return (
              <button
                key={child.id}
                onClick={() => onNavigate(child.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-all",
                  childActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground"
                )}
              >
                <ChildIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="flex-1 text-left truncate">{child.label}</span>
                {isCompleted(child.id) ? (
                  <CheckCircle2 className="w-3 h-3 text-neural-cyan flex-shrink-0" />
                ) : (
                  <Circle className="w-3 h-3 text-muted-foreground/40 flex-shrink-0" />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
