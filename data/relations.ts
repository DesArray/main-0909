import type { Relation, RelationType } from "@/types/education";

export const relationLabels: Record<RelationType, string> = {
  foundation: "база для",
  applied_in: "применяется в",
  continues: "продолжает",
  tool_for: "инструмент для",
  career_path: "маршрут профессии"
};

export const relationColors: Record<RelationType, string> = {
  foundation: "#2563eb",
  applied_in: "#059669",
  continues: "#7c3aed",
  tool_for: "#d97706",
  career_path: "#e11d48"
};

const inferred = "inferred" as const;

export const relations: Relation[] = [
  { source: "higher-math", target: "theoretical-mechanics", type: "foundation", label: "математика нужна для расчёта сил", confidence: inferred },
  { source: "higher-math", target: "automatic-control-theory", type: "foundation", label: "формулы для устойчивости", confidence: inferred },
  { source: "higher-math", target: "kinematics-dynamics", type: "foundation", label: "расчёт движения", confidence: inferred },
  { source: "math-logic-algorithms", target: "algorithmic-languages", type: "foundation", label: "логика превращается в код", confidence: inferred },
  { source: "algorithmic-languages", target: "robotics-programming", type: "continues", label: "общий код → код робота", confidence: inferred },
  { source: "algorithmic-languages", target: "mechatronic-software", type: "foundation", label: "база для системного ПО", confidence: inferred },
  { source: "computer-architecture-networks", target: "digital-electronics", type: "foundation", label: "железо и интерфейсы", confidence: inferred },
  { source: "digital-electronics", target: "servo-systems", type: "tool_for", label: "электроника управляет приводами", confidence: inferred },
  { source: "theoretical-mechanics", target: "technical-mechanics", type: "continues", label: "от сил к механизмам", confidence: inferred },
  { source: "technical-mechanics", target: "kinematics-dynamics", type: "foundation", label: "механизмы → движение робота", confidence: inferred },
  { source: "engineering-graphics", target: "robot-parts-design", type: "foundation", label: "чертежи нужны конструктору", confidence: inferred },
  { source: "automatic-control-theory", target: "servo-systems", type: "applied_in", label: "регуляторы в приводах", confidence: inferred },
  { source: "automatic-control-theory", target: "orientation-navigation-stabilization", type: "applied_in", label: "стабилизация и курс", confidence: inferred },
  { source: "automatic-control-theory", target: "mobile-robot-control", type: "applied_in", label: "управление движением", confidence: inferred },
  { source: "kinematics-dynamics", target: "mechatronic-systems-design", type: "applied_in", label: "модель нужна проекту", confidence: inferred },
  { source: "servo-systems", target: "mechatronic-systems-design", type: "applied_in", label: "подбор приводов", confidence: inferred },
  { source: "hydro-pneumo-drives", target: "mechatronic-systems-design", type: "applied_in", label: "силовые приводы", confidence: inferred },
  { source: "mechatronic-software", target: "mobile-robot-control", type: "tool_for", label: "ПО управляет роботом", confidence: inferred },
  { source: "robot-parts-design", target: "mechatronic-systems-design", type: "applied_in", label: "детали входят в систему", confidence: inferred },
  { source: "mechatronic-systems-design", target: "mobile-robot-control", type: "continues", label: "проект → автономное движение", confidence: inferred },
  { source: "automation-systems", target: "automatic-control-theory", type: "foundation", label: "от автоматики к управлению", confidence: inferred },
  { source: "automation-systems", target: "digital-electronics", type: "foundation", label: "датчики и контроллеры", confidence: inferred },
  { source: "automation-systems", target: "hydro-pneumo-drives", type: "applied_in", label: "автоматика включает приводы", confidence: inferred },
  { source: "computer-architecture-networks", target: "mechatronic-software", type: "tool_for", label: "сети и обмен данными", confidence: inferred },
  { source: "computer-architecture-networks", target: "mobile-robot-control", type: "tool_for", label: "телеметрия и связь", confidence: inferred },
  { source: "math-logic-algorithms", target: "robotics-programming", type: "foundation", label: "алгоритмы поведения", confidence: inferred },
  { source: "robotics-programming", target: "mechatronic-software", type: "continues", label: "учебные скрипты → система", confidence: inferred },
  { source: "robotics-programming", target: "mobile-robot-control", type: "tool_for", label: "код сценариев движения", confidence: inferred },
  { source: "engineering-graphics", target: "mechatronic-systems-design", type: "tool_for", label: "модели и компоновка", confidence: inferred },
  { source: "technical-mechanics", target: "robot-parts-design", type: "foundation", label: "нагрузки деталей", confidence: inferred },
  { source: "technical-mechanics", target: "hydro-pneumo-drives", type: "foundation", label: "силы в приводах", confidence: inferred },
  { source: "kinematics-dynamics", target: "orientation-navigation-stabilization", type: "foundation", label: "модель движения для навигации", confidence: inferred },
  { source: "servo-systems", target: "mobile-robot-control", type: "applied_in", label: "точное движение колёс", confidence: inferred },
  { source: "digital-electronics", target: "mechatronic-software", type: "tool_for", label: "ПО общается с платой", confidence: inferred },
  { source: "orientation-navigation-stabilization", target: "mobile-robot-control", type: "applied_in", label: "понимание положения", confidence: inferred },
  { source: "higher-math", target: "math-logic-algorithms", type: "foundation", label: "строгое мышление", confidence: inferred },
  { source: "theoretical-mechanics", target: "hydro-pneumo-drives", type: "foundation", label: "силы и давление", confidence: inferred },
  { source: "digital-electronics", target: "orientation-navigation-stabilization", type: "tool_for", label: "датчики ориентации", confidence: inferred }
];
