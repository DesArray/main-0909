import type { Edge, Node } from "reactflow";
import { categoryColors } from "@/data/subjects";
import { relationColors } from "@/data/relations";
import type { CareerPath, Relation, Subject } from "@/types/education";

const columnX = { 1: 0, 2: 360, 3: 720, 4: 1080 } as const;
const nodeWidth = 270;
const nodeHeight = 128;

export function buildEducationNodes(subjects: Subject[], activePath?: CareerPath | null, selectedId?: string | null): Node[] {
  const byYearIndex = new Map<number, number>();
  const activeSet = new Set(activePath?.subjectIds ?? []);

  return subjects.map((subject) => {
    const index = byYearIndex.get(subject.year) ?? 0;
    byYearIndex.set(subject.year, index + 1);
    const isInPath = activeSet.size === 0 || activeSet.has(subject.id);

    return {
      id: subject.id,
      type: "subject",
      position: { x: columnX[subject.year], y: index * 160 + (subject.year % 2) * 28 },
      data: {
        subject,
        dimmed: !isInPath,
        selected: selectedId === subject.id,
        inCareerPath: activeSet.has(subject.id)
      },
      style: { width: nodeWidth, height: nodeHeight }
    } satisfies Node;
  });
}

export function buildEducationEdges(relations: Relation[], activePath?: CareerPath | null): Edge[] {
  const activePairs = new Set<string>();
  if (activePath) {
    activePath.subjectIds.forEach((source, index) => {
      const target = activePath.subjectIds[index + 1];
      if (target) activePairs.add(`${source}->${target}`);
    });
  }

  return relations.map((relation, index) => {
    const isCareerEdge = activePairs.has(`${relation.source}->${relation.target}`);
    const dimmed = Boolean(activePath) && !isCareerEdge;
    const stroke = isCareerEdge ? activePath?.accent ?? "#0f172a" : relationColors[relation.type];

    return {
      id: `${relation.source}-${relation.target}-${index}`,
      source: relation.source,
      target: relation.target,
      type: "smoothstep",
      animated: isCareerEdge,
      label: relation.label,
      labelShowBg: true,
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 10,
      style: { stroke, strokeWidth: isCareerEdge ? 3.4 : 1.8, opacity: dimmed ? 0.18 : 0.78 },
      markerEnd: { type: "arrowclosed", color: stroke, width: 18, height: 18 },
      data: relation
    } satisfies Edge;
  });
}

export function getCategoryHex(subject: Subject): string {
  return categoryColors[subject.category].hex;
}
