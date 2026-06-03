import { Card } from "@/components/ui/card";
import { categoryColors, categoryLabels } from "@/data/subjects";
import { relationColors, relationLabels } from "@/data/relations";
import type { RelationType, SubjectCategory } from "@/types/education";

export function Legend() {
  const categories = Object.keys(categoryLabels) as SubjectCategory[];
  const relationTypes = Object.keys(relationLabels) as RelationType[];
  return (
    <Card className="p-5">
      <h2 className="text-lg font-black text-slate-950">Легенда</h2>
      <p className="mt-1 rounded-2xl bg-amber-50 p-3 text-sm leading-6 text-amber-900">Связи построены как логическая карта программы на основе названий дисциплин и могут уточняться вузом.</p>
      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        <div>
          <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-slate-400">Категории</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => <span key={category} className="rounded-full border bg-white px-3 py-1 text-xs font-bold text-slate-700" style={{ borderColor: categoryColors[category].hex }}>{categoryLabels[category]}</span>)}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-slate-400">Типы связей</h3>
          <div className="grid gap-2">
            {relationTypes.map((type) => <div key={type} className="flex items-center gap-2 text-sm text-slate-600"><span className="h-1 w-10 rounded-full" style={{ backgroundColor: relationColors[type] }} />{relationLabels[type]}</div>)}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-slate-400">Сложность</h3>
          <p className="text-sm leading-6 text-slate-600">1–2 — мягкий вход, 3 — рабочая инженерная база, 4–5 — предметы с большим количеством расчётов, лабораторных и проектной практики. Все связи в MVP имеют статус <b>inferred</b>.</p>
        </div>
      </div>
    </Card>
  );
}
