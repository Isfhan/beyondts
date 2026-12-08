export type Language = "typescript" | "go" | "rust";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface CodeSample {
  /** The code shown in the panel and copied to the clipboard. */
  code: string;
  /** The exact stdout produced by running the program. */
  output: string;
  /** A small filename shown in the panel header. */
  filename: string;
  /**
   * Crates required by this Rust sample. When present, the validator runs it
   * through the Rust Playground, which provides a curated crate set.
   */
  rustCrates?: string[];
  /** Go modules required by this sample, including pinned versions. */
  goModules?: string[];
  /**
   * Line-by-line teaching notes. Ranges cover adjacent lines that form one
   * idea. If present, the validator requires every non-blank line to be covered.
   */
  lineNotes?: LineNote[];
}

export interface LineNote {
  /** 1-based first source line covered by this note. */
  from: number;
  /** 1-based last source line covered by this note. */
  to: number;
  /** Plain-English explanation of why the line or block exists. */
  note: string;
  /** What TypeScript does instead, or why it does not need this line. */
  typescript?: string;
}

export interface Comparison {
  /** What all three programs are trying to achieve. */
  problem: string;
  code: Record<Language, CodeSample>;
  /** Optional warning about a comparison that is not one-to-one. */
  note?: string;
}

export interface Difference {
  summary: string;
  points: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Exercise {
  task: string;
  requirements: string[];
  hint: string;
}

export interface Lesson {
  slug: string;
  number: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  minutes: number;
  moduleId: string;
  /** Concrete ideas the learner leaves with. */
  learn: string[];
  /** Explanation that starts from TypeScript terminology. */
  typescript: {
    intro: string;
    points: string[];
  };
  comparison: Comparison;
  differences: {
    go: Difference;
    rust: Difference;
    caveat?: string;
  };
  takeaways: string[];
  exercise: Exercise;
  quiz: QuizQuestion[];
}
