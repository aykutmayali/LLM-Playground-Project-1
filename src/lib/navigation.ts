import {
  BookOpen,
  Database,
  Sparkles,
  Cpu,
  Type,
  Layers,
  MessageSquare,
  BarChart3,
  Trophy,
  Users,
  GraduationCap,
  Zap,
  BrainCircuit,
  Bot,
} from "lucide-react"

export interface NavItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  children?: NavItem[]
}

export const navigation: NavItem[] = [
  {
    id: "overview",
    label: "LLM Overview",
    icon: BookOpen,
  },
  {
    id: "pre-training",
    label: "Pre-Training",
    icon: BrainCircuit,
    children: [
      { id: "data-collection", label: "Data Collection", icon: Database },
      { id: "data-cleaning", label: "Data Cleaning", icon: Sparkles },
      { id: "tokenization", label: "Tokenization", icon: Type },
      { id: "architecture", label: "Architecture", icon: Cpu },
      { id: "text-generation", label: "Text Generation", icon: Layers },
    ],
  },
  {
    id: "post-training",
    label: "Post-Training",
    icon: Zap,
    children: [
      { id: "sft", label: "Supervised Fine-Tuning", icon: GraduationCap },
      { id: "rlhf", label: "RL & RLHF", icon: Trophy },
    ],
  },
  {
    id: "evaluation",
    label: "Evaluation",
    icon: BarChart3,
    children: [
      { id: "metrics", label: "Traditional Metrics", icon: BarChart3 },
      { id: "benchmarks", label: "Benchmarks", icon: Trophy },
      { id: "human-eval", label: "Human Evaluation", icon: Users },
    ],
  },
  {
    id: "chatbot-design",
    label: "Chatbot Design",
    icon: Bot,
  },
]

export function getAllPageIds(): string[] {
  const ids: string[] = []
  for (const item of navigation) {
    if (item.children) {
      for (const child of item.children) {
        ids.push(child.id)
      }
    } else {
      ids.push(item.id)
    }
  }
  return ids
}

export function getPageLabel(id: string): string {
  for (const item of navigation) {
    if (item.id === id) return item.label
    if (item.children) {
      for (const child of item.children) {
        if (child.id === id) return child.label
      }
    }
  }
  return id
}

// Suppress unused import warnings — icons are used via NavItem.icon references
void MessageSquare
