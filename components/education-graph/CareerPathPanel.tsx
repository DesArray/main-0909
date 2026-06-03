"use client";

import { Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { careerPaths } from "@/data/careerPaths";
import { subjectsById } from "@/data/subjects";
import { cn } from "@/lib/utils";
import type { CareerPath } from "@/types/education";

interface CareerPathPanelProps {
  activePath: CareerPath | null;
  onSelect: (path: CareerPath | null) => void;
}

export function CareerPathPanel({ activePath, onSelect }: CareerPathPanelProps) {
  const grouped = activePath?.subjectIds.reduce<Record<number, string[]>>((acc, id) => {
    const subject = subjectsById[id];
    if (!subject) return acc;
    acc[subject.year] = [...(acc[subject.year] ?? []), subject.title];
    return acc;
  }, {});

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-black text-slate-950"><Route className="h-5 w-5" /> Путь к профессии</h2>
          <p className="mt-1 text-sm text-slate-500">Выберите роль — карта подсветит предметы, которые особенно важны для маршрута.</p>
        </div>
        {activePath && <Button variant="ghost" size="sm" onClick={() => onSelect(null)}>Сбросить</Button>}
      </div>
      <div className="grid gap-3 lg:grid-cols-5">
        {careerPaths.map((path) => (
          <button
            key={path.id}
            onClick={() => onSelect(path)}
            className={cn("rounded-3xl border bg-white p-4 text-left transition-all hover:-translate-y-1 hover:shadow-card", activePath?.id === path.id && "ring-4 ring-slate-900/10")}
            style={{ borderColor: activePath?.id === path.id ? path.accent : "rgba(226,232,240,1)" }}
          >
            <span className="mb-3 block h-2 w-14 rounded-full" style={{ backgroundColor: path.accent }} />
            <h3 className="font-black leading-tight text-slate-950">{path.title}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">{path.shortDescription}</p>
          </button>
        ))}
      </div>
      {activePath && grouped && (
        <div className="mt-5 rounded-3xl bg-slate-950 p-5 text-white">
          <h3 className="text-xl font-black">{activePath.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{activePath.outcome}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {[1, 2, 3, 4].map((year) => (
              <div key={year} className="rounded-2xl bg-white/8 p-3">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50">{year} курс</p>
                <ul className="mt-2 space-y-1 text-sm leading-5 text-white/85">{(grouped[year] ?? ["поддерживающие дисциплины"]).map((title) => <li key={title}>• {title}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
