import {
  FileType,
  Sheet,
  Presentation,
  FileOutput,
  Images,
  Code2,
  Combine,
  Scissors,
  LayoutGrid,
  FileInput,
  FileX2,
  Minimize2,
  Gauge,
  Wrench,
  Lock,
  Unlock,
  Stamp,
  PenLine,
  Type,
  ImagePlus,
  Highlighter,
  MessageSquarePlus,
  Sparkles,
  ListTree,
  MessagesSquare,
  Languages,
  ScanText,
  Folders,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MAP: Record<string, LucideIcon> = {
  FileType,
  Sheet,
  Presentation,
  FileOutput,
  Images,
  Code2,
  Combine,
  Scissors,
  LayoutGrid,
  FileInput,
  FileX2,
  Minimize2,
  Gauge,
  Wrench,
  Lock,
  Unlock,
  Stamp,
  PenLine,
  Type,
  ImagePlus,
  Highlighter,
  MessageSquarePlus,
  Sparkles,
  ListTree,
  MessagesSquare,
  Languages,
  ScanText,
  Folders,
};

export function ToolGlyph({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] || FileType;
  return <Icon className={cn("h-5 w-5", className)} strokeWidth={1.7} />;
}
