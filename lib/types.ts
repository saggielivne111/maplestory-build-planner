export type ClassName = "warrior" | "magician" | "bowman" | "thief" | "pirate";

export interface APLevelNote {
  levelRange: string;
  allocation: string;
  statGoal?: string;
}

export interface APVariant {
  id: string;
  name: string;
  rule: string;
  recommended?: boolean;
  apLevelNotes?: APLevelNote[];
}

export interface LevelEntry {
  level: number;
  skill: string;
  spDelta: number;
  runningTotal: number;
  note?: string;
}

export interface JobTier {
  tier: "1st" | "2nd" | "3rd" | "4th";
  levelRange: string;
  entries: LevelEntry[];
  pathNote?: string;
}

export interface JobPath {
  id: string;
  name: string;         // 4th job name (e.g. "Hero")
  second?: string;      // 2nd job name (e.g. "Fighter")
  third?: string;       // 3rd job name (e.g. "Crusader")
  description?: string;
  jobTiers: JobTier[];
}

export interface ClassBuild {
  id: ClassName;
  name: string;
  icon: string;
  description: string;
  primaryStat: string;
  apVariants: APVariant[];
  jobTiers?: JobTier[];
  jobPaths?: JobPath[];
  buildPathNote?: string;
}
