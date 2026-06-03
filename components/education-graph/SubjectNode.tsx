"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "reactflow";
import { Cpu, GraduationCap, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { categoryColors, categoryLabels } from "@/data/subjects";
import { cn } from "@/lib/utils";
import type { Subject } from "@/types/education";

type SubjectNodeData = {
  subject: Subject;
  dimmed: boolean;
  selected: boolean;
  inCareerPath: boolean;
};

function SubjectNode({ data }: NodeProps<SubjectNodeData>) {
  const { subject, dimmed, selected, inCareerPath } = data;
  const color = categoryColors[subject.category];

  return (
    <div
      className={cn(
        "group relative h-full rounded-3xl border bg-white p-4 shadow-card transition-all duration-300",
        color.border,
        dimmed && "opacity-30 grayscale",
        selected && "ring-4 ring-slate-900/10 scale-[1.02]",
        inCareerPath && "shadow-glow"
      )}
      style={{ borderTop: `5px solid ${color.hex}` }}
    >
      <Handle type="target" position={Position.Left} className="!h-3 !w-3 !border-2 !border-white !bg-slate-500" />
      <Handle type="source" position={Position.Right} className="!h-3 !w-3 !border-2 !border-white !bg-slate-500" />
      <div className="mb-3 flex items-center justify-between gap-2">
        <Badge className={cn("border", color.bg, color.text, color.border)}>{categoryLabels[subject.category]}</Badge>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
          <GraduationCap className="h-3.5 w-3.5" /> {subject.year} курс
        </span>
      </div>
      <h3 className="line-clamp-3 text-[15px] font-black leading-snug tracking-tight text-slate-950">{subject.title}</h3>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span className="inline-flex items-center gap-1"><Cpu className="h-3.5 w-3.5" /> {subject.keywords.slice(0, 2).join(" · ")}</span>
        <span className="inline-flex items-center gap-0.5" title="Сложность">
          {Array.from({ length: subject.difficulty }).map((_, index) => <Sparkles key={index} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
        </span>
      </div>
    </div>
  );
}

export default memo(SubjectNode);
