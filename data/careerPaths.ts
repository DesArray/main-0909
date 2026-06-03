import type { CareerPath } from "@/types/education";

export const careerPaths: CareerPath[] = [
  {
    id: "robotics-engineer",
    title: "Инженер-робототехник",
    shortDescription: "Собирает механику, электронику, приводы, управление и ПО в работающего робота.",
    outcome: "К 4 курсу видит робота как цельную систему и может участвовать в проектировании прототипа.",
    accent: "#0891b2",
    subjectIds: ["higher-math", "theoretical-mechanics", "technical-mechanics", "kinematics-dynamics", "servo-systems", "mechatronic-systems-design", "mobile-robot-control"]
  },
  {
    id: "robot-software-developer",
    title: "Разработчик ПО для роботов",
    shortDescription: "Пишет код, который связывает датчики, контроллеры, приводы и поведение робота.",
    outcome: "Маршрут ведёт от логики и языков программирования к программным модулям реальных роботов.",
    accent: "#4f46e5",
    subjectIds: ["math-logic-algorithms", "algorithmic-languages", "robotics-programming", "computer-architecture-networks", "mechatronic-software", "mobile-robot-control"]
  },
  {
    id: "control-systems-engineer",
    title: "Инженер по системам управления",
    shortDescription: "Настраивает обратную связь, устойчивость, стабилизацию и точное движение роботов.",
    outcome: "Главный фокус — сделать так, чтобы система вела себя предсказуемо и точно.",
    accent: "#059669",
    subjectIds: ["higher-math", "automatic-control-theory", "servo-systems", "orientation-navigation-stabilization", "mobile-robot-control"]
  },
  {
    id: "mechatronic-designer",
    title: "Конструктор мехатронных систем",
    shortDescription: "Проектирует детали, узлы, приводы и компоновку мехатронной системы.",
    outcome: "Маршрут показывает путь от чертежа к конструктивному решению для промышленного или мобильного робота.",
    accent: "#e11d48",
    subjectIds: ["engineering-graphics", "technical-mechanics", "robot-parts-design", "hydro-pneumo-drives", "mechatronic-systems-design"]
  },
  {
    id: "mechatronics-engineer",
    title: "Инженер-мехатроник",
    shortDescription: "Интегрирует механические узлы, приводы, датчики и контроллеры в автоматизированные системы.",
    outcome: "Сильный универсальный маршрут для производственной автоматизации и роботизированных модулей.",
    accent: "#0284c7",
    subjectIds: ["automation-systems", "computer-architecture-networks", "technical-mechanics", "digital-electronics", "hydro-pneumo-drives", "mechatronic-software", "mechatronic-systems-design"]
  }
];
