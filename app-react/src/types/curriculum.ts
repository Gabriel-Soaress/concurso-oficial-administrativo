export type SubjectKey = "port" | "rlm" | "esp" | "ger";

export type BlockKey = `w${number}_${SubjectKey | "sim"}`;

export interface WeekCurriculum {
  num: number;
  monthNum: 1 | 2 | 3;
  monthTitle: string;
  title: string;
  folder: string;
  prereq: string;
  port: string;
  rlm: string;
  esp: string;
  ger: string;
  simulado: string;
  simBanca: string;
  simNum: number;
}

export type LessonDocKind = "lesson" | "worksheet" | "classifier" | "printable";

export type ClassifierColor = "indigo" | "emerald" | "sky" | "amber" | "rose" | "purple";

export interface ClassifierSegment {
  text: string;
  slotId?: string;
  badge?: string;
  color?: ClassifierColor;
  answer?: string;
  explanation?: string;
}

export interface ClassifierSlot {
  text: string;
  slotId: string;
  badge: string;
  color: ClassifierColor;
  answer: string;
  explanation: string;
}

export interface ClassifierItem {
  id: string;
  title: string;
  eixo?: string;
  prompt?: string;
  parts: ClassifierSegment[];
  options: string[];
  tip?: string;
}

export interface ParsedClassifierData {
  introMd: string;
  items: ClassifierItem[];
  outroMd: string;
}

export interface PairDrillItem {
  id: string;
  title: string;
  eixo?: string;
  prompt?: string;
  sentence: string;
  verdicts: string[];
  reasons: string[];
  answerVerdict: string;
  answerReason: string;
  explanation: string;
  tip?: string;
}

export interface ParsedPairDrillData {
  items: PairDrillItem[];
  remainingMd: string;
}

export interface LessonDocument {
  id: string;
  file: string;
  filename: string;
  title: string;
  shortTitle: string;
  kind: LessonDocKind;
  questionCount: number;
  isMain: boolean;
  content: string;
}

export type WeekLessonsMap = Record<string, LessonDocument[]>;

export interface MCQuestion {
  num: string;
  header: string;
  banca: string;
  statement: string;
  options: Record<string, string>;
  answer: string;
  commentary: string;
}

export interface WorksheetItem {
  num: string;
  prompt: string;
  expectedRaw: string;
  expectedDisplay: string;
  explanation: string;
}

export interface WorksheetSection {
  title: string;
  items: WorksheetItem[];
}

export interface ParsedWorksheet {
  introMd: string;
  sections: WorksheetSection[];
  totalItems: number;
}

export interface LessonAxis {
  index: number; // 1-based
  id: string; // e.g. "eixo-1"
  title: string;
  cleanTitle: string;
  rawMd: string;
  theoryMd: string;
  pairDrills: PairDrillItem[];
  classifierItems: ClassifierItem[];
  checkpointQuestions: MCQuestion[];
}

export interface ParsedLessonStepper {
  hasAxes: boolean;
  introMd: string;
  summaryMd: string;
  axes: LessonAxis[];
  extraLabMd: string;
  finalQuestionsTitle: string;
  finalIntroMd?: string;
  finalPairDrills: PairDrillItem[];
  finalClassifierItems: ClassifierItem[];
  finalQuestions: MCQuestion[];
  checklistMd: string;
}
