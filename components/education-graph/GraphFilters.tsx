"use client";

import { SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { categoryLabels } from "@/data/subjects";
import { careerPaths } from "@/data/careerPaths";
import type { EducationYear, GraphFiltersState, SubjectCategory } from "@/types/education";

const years: Array<EducationYear | "all"> = ["all", 1, 2, 3, 4];
const categories: Array<SubjectCategory | "all"> = ["all", "automation", "programming", "math", "mechanics", "control", "electronics", "design", "robotics"];

interface GraphFiltersProps {
  filters: GraphFiltersState;
  onChange: (filters: GraphFiltersState) => void;
}

export function GraphFilters({ filters, onChange }: GraphFiltersProps) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-slate-950 p-2 text-white"><SlidersHorizontal className="h-4 w-4" /></div>
        <div>
          <h2 className="font-black text-slate-950">Фильтры карты</h2>
          <p className="text-sm text-slate-500">Сужайте программу по курсу, теме и профессии.</p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="space-y-1 text-sm font-bold text-slate-700">
          Курс
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 font-medium" value={filters.year} onChange={(event) => onChange({ ...filters, year: event.target.value === "all" ? "all" : Number(event.target.value) as EducationYear })}>
            {years.map((year) => <option key={year} value={year}>{year === "all" ? "Все курсы" : `${year} курс`}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-sm font-bold text-slate-700">
          Категория
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 font-medium" value={filters.category} onChange={(event) => onChange({ ...filters, category: event.target.value as SubjectCategory | "all" })}>
            {categories.map((category) => <option key={category} value={category}>{category === "all" ? "Все категории" : categoryLabels[category]}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-sm font-bold text-slate-700">
          Сложность до {filters.difficulty}
          <input type="range" min={1} max={5} value={filters.difficulty} className="mt-3 w-full accent-slate-950" onChange={(event) => onChange({ ...filters, difficulty: Number(event.target.value) })} />
        </label>
        <label className="space-y-1 text-sm font-bold text-slate-700">
          Профессия
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 font-medium" value={filters.career} onChange={(event) => onChange({ ...filters, career: event.target.value as GraphFiltersState["career"] })}>
            <option value="all">Любая профессия</option>
            {careerPaths.map((path) => <option key={path.id} value={path.title}>{path.title}</option>)}
          </select>
        </label>
      </div>
    </Card>
  );
}
