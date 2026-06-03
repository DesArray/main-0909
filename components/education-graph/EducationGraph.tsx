"use client";

import { useCallback, useMemo, useState } from "react";
import ReactFlow, { Background, Controls, MiniMap, type NodeMouseHandler } from "reactflow";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { careerPaths } from "@/data/careerPaths";
import { relations } from "@/data/relations";
import { subjects } from "@/data/subjects";
import { buildEducationEdges, buildEducationNodes, getCategoryHex } from "@/lib/graph-layout";
import type { CareerPath, GraphFiltersState, Subject } from "@/types/education";
import { CareerPathPanel } from "./CareerPathPanel";
import { GraphFilters } from "./GraphFilters";
import { Legend } from "./Legend";
import { SemesterTimeline } from "./SemesterTimeline";
import { SubjectDetailsPanel } from "./SubjectDetailsPanel";
import SubjectNode from "./SubjectNode";

const nodeTypes = { subject: SubjectNode };

const defaultFilters: GraphFiltersState = { year: "all", category: "all", difficulty: 5, career: "all" };

export function EducationGraph() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [activePath, setActivePath] = useState<CareerPath | null>(null);
  const [filters, setFilters] = useState<GraphFiltersState>(defaultFilters);

  const filteredSubjects = useMemo(() => {
    return subjects.filter((subject) => {
      const matchesYear = filters.year === "all" || subject.year === filters.year;
      const matchesCategory = filters.category === "all" || subject.category === filters.category;
      const matchesDifficulty = subject.difficulty <= filters.difficulty;
      const matchesCareer = filters.career === "all" || subject.usefulForCareers.includes(filters.career);
      return matchesYear && matchesCategory && matchesDifficulty && matchesCareer;
    });
  }, [filters]);

  const visibleIds = useMemo(() => new Set(filteredSubjects.map((subject) => subject.id)), [filteredSubjects]);
  const filteredRelations = useMemo(() => relations.filter((relation) => visibleIds.has(relation.source) && visibleIds.has(relation.target)), [visibleIds]);
  const nodes = useMemo(() => buildEducationNodes(filteredSubjects, activePath, selectedSubject?.id), [filteredSubjects, activePath, selectedSubject]);
  const edges = useMemo(() => buildEducationEdges(filteredRelations, activePath), [filteredRelations, activePath]);

  const onNodeClick: NodeMouseHandler = useCallback((_, node) => {
    const subject = subjects.find((item) => item.id === node.id) ?? null;
    setSelectedSubject(subject);
  }, []);

  const handlePathSelect = (path: CareerPath | null) => {
    setActivePath(path);
    if (path) setFilters((current) => ({ ...current, career: "all" }));
  };

  return (
    <div className="space-y-6">
      <SemesterTimeline />
      <div id="career-paths"><CareerPathPanel activePath={activePath} onSelect={handlePathSelect} /></div>
      <GraphFilters filters={filters} onChange={setFilters} />
      <section id="education-map" className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">Интерактивный граф</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Образовательный путь слева направо</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">1 курс расположен слева, 4 курс — справа. Масштабируйте, перетаскивайте карту и кликайте по предметам.</p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-600 shadow-card">{filteredSubjects.length} предметов · {filteredRelations.length} связей</div>
          </div>

          <Card className="hidden h-[760px] overflow-hidden p-2 lg:block">
            <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={onNodeClick} fitView fitViewOptions={{ padding: 0.16 }} minZoom={0.35} maxZoom={1.35} proOptions={{ hideAttribution: true }}>
              <Background gap={28} color="#bfdbfe" />
              <Controls position="bottom-left" />
              <MiniMap position="bottom-right" nodeColor={(node) => getCategoryHex(node.data.subject)} maskColor="rgba(241,245,249,.72)" pannable zoomable />
            </ReactFlow>
          </Card>

          <div className="grid gap-4 lg:hidden">
            {([1, 2, 3, 4] as const).map((year) => (
              <Card key={year} className="p-4">
                <h3 className="mb-3 text-xl font-black text-slate-950">{year} курс</h3>
                <div className="space-y-3">
                  {filteredSubjects.filter((subject) => subject.year === year).map((subject) => (
                    <motion.button whileTap={{ scale: 0.98 }} key={subject.id} onClick={() => setSelectedSubject(subject)} className="w-full rounded-3xl border bg-white p-4 text-left shadow-sm" style={{ borderColor: getCategoryHex(subject) }}>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">сложность {subject.difficulty}/5</p>
                      <h4 className="mt-1 font-black text-slate-950">{subject.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{subject.descriptionForApplicant}</p>
                    </motion.button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
        <SubjectDetailsPanel subject={selectedSubject} relations={relations} onClose={() => setSelectedSubject(null)} />
      </section>
      <Legend />
    </div>
  );
}
