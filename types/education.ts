export type EducationYear = 1 | 2 | 3 | 4;

export type SubjectCategory =
  | "automation"
  | "programming"
  | "math"
  | "mechanics"
  | "control"
  | "electronics"
  | "design"
  | "robotics";

export type SubjectFormat = "лекции" | "практики" | "лабораторные" | "проект" | "экзамен" | "зачёт";

export type CareerName =
  | "Инженер-робототехник"
  | "Инженер-мехатроник"
  | "Разработчик ПО для роботов"
  | "Инженер по системам управления"
  | "Конструктор мехатронных систем";

export interface Subject {
  id: string;
  title: string;
  year: EducationYear;
  category: SubjectCategory;
  formats: SubjectFormat[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  descriptionForApplicant: string;
  whatStudentLearns: string[];
  realTasks: string[];
  usefulForCareers: CareerName[];
  keywords: string[];
}

export type RelationType = "foundation" | "applied_in" | "continues" | "tool_for" | "career_path";
export type RelationConfidence = "explicit" | "inferred";

export interface Relation {
  source: string;
  target: string;
  type: RelationType;
  label: string;
  confidence: RelationConfidence;
}

export interface CareerPath {
  id: string;
  title: CareerName;
  shortDescription: string;
  outcome: string;
  subjectIds: string[];
  accent: string;
}

export interface GraphFiltersState {
  year: EducationYear | "all";
  category: SubjectCategory | "all";
  difficulty: number;
  career: CareerName | "all";
}
