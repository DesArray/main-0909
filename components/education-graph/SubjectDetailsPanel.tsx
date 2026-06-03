"use client";

import { ArrowDownLeft, ArrowUpRight, BriefcaseBusiness, ListChecks, Sparkles, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { categoryColors, categoryLabels, subjectsById } from "@/data/subjects";
import { relationLabels } from "@/data/relations";
import { cn } from "@/lib/utils";
import type { Relation, Subject } from "@/types/education";

interface SubjectDetailsPanelProps {
  subject: Subject | null;
  relations: Relation[];
  onClose: () => void;
}

export function SubjectDetailsPanel({ subject, relations, onClose }: SubjectDetailsPanelProps) {
  if (!subject) {
    return (
      <Card className="sticky top-6 hidden h-fit p-6 xl:block">
        <h2 className="text-xl font-black text-slate-950">Выберите предмет</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Кликните по узлу на карте, чтобы увидеть простое объяснение, навыки, реальные задачи и связи с другими дисциплинами.</p>
      </Card>
    );
  }

  const incoming = relations.filter((relation) => relation.target === subject.id);
  const outgoing = relations.filter((relation) => relation.source === subject.id);
  const color = categoryColors[subject.category];

  return (
    <Card className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <Badge className={cn("mb-3", color.bg, color.text, color.border)}>{categoryLabels[subject.category]}</Badge>
          <h2 className="text-2xl font-black leading-tight text-slate-950">{subject.title}</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Закрыть"><X className="h-4 w-4" /></Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Info label="Курс" value={`${subject.year} курс`} />
        <Info label="Сложность" value={`${subject.difficulty}/5`} />
      </div>

      <section className="mt-5">
        <h3 className="font-black text-slate-950">Зачем этот предмет</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{subject.descriptionForApplicant}</p>
      </section>

      <section className="mt-5">
        <h3 className="flex items-center gap-2 font-black text-slate-950"><ListChecks className="h-4 w-4" /> Чему научится студент</h3>
        <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">{subject.whatStudentLearns.map((item) => <li key={item}>• {item}</li>)}</ul>
      </section>

      <section className="mt-5">
        <h3 className="flex items-center gap-2 font-black text-slate-950"><Sparkles className="h-4 w-4" /> Реальные задачи</h3>
        <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">{subject.realTasks.map((item) => <li key={item}>• {item}</li>)}</ul>
      </section>

      <section className="mt-5">
        <h3 className="font-black text-slate-950">Форматы занятий</h3>
        <div className="mt-2 flex flex-wrap gap-2">{subject.formats.map((format) => <Badge key={format} className="border-slate-200 bg-slate-50 text-slate-700">{format}</Badge>)}</div>
      </section>

      <section className="mt-5">
        <h3 className="flex items-center gap-2 font-black text-slate-950"><BriefcaseBusiness className="h-4 w-4" /> Полезен для профессий</h3>
        <div className="mt-2 flex flex-wrap gap-2">{subject.usefulForCareers.map((career) => <Badge key={career} className="border-blue-100 bg-blue-50 text-blue-700">{career}</Badge>)}</div>
      </section>

      <RelationList title="Входящие связи" icon="in" relations={incoming} subjectId={subject.id} />
      <RelationList title="Исходящие связи" icon="out" relations={outgoing} subjectId={subject.id} />
    </Card>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p><p className="mt-1 font-black text-slate-950">{value}</p></div>;
}

function RelationList({ title, relations, icon, subjectId }: { title: string; relations: Relation[]; icon: "in" | "out"; subjectId: string }) {
  return (
    <section className="mt-5">
      <h3 className="flex items-center gap-2 font-black text-slate-950">{icon === "in" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />} {title}</h3>
      <div className="mt-2 space-y-2">
        {relations.length === 0 ? <p className="text-sm text-slate-500">Нет связей в текущей логической карте.</p> : relations.map((relation) => {
          const otherId = icon === "in" ? relation.source : relation.target;
          return <div key={`${relation.source}-${relation.target}-${relation.label}`} className="rounded-2xl border border-slate-100 bg-white p-3 text-sm leading-5 text-slate-600"><b className="text-slate-950">{subjectsById[otherId]?.title ?? subjectId}</b><br /><span>{relationLabels[relation.type]} · {relation.label} · inferred</span></div>;
        })}
      </div>
    </section>
  );
}
