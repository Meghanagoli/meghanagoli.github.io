// Explicit (not `import *`) icon imports so bundlers can tree-shake unused
// lucide icons out of the client bundle — matters because profile.json
// stores icon names as plain strings and we resolve them at render time.
import {
  BookOpen,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code,
  Database,
  GitBranch,
  GraduationCap,
  LayoutPanelTop,
  Phone,
  Server,
  Sparkles,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const ICON_MAP: Record<string, LucideIcon> = {
  "code-2": Code,
  "layout-panel-top": LayoutPanelTop,
  server: Server,
  database: Database,
  "brain-circuit": BrainCircuit,
  wrench: Wrench,
  "book-open": BookOpen,
  trophy: Trophy,
  cloud: Cloud,
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "git-branch": GitBranch,
  code: Code,
  phone: Phone,
};

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Sparkles;
}
