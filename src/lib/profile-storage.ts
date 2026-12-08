// Local-first learner profile. Everything lives in this browser's localStorage.
// A profile can be exported to a JSON file and imported on another device.

export const COMPLETED_KEY = "beyondts:completed:v1";
export const LEGACY_COMPLETED_KEY = "typebridge:completed:v1";
export const FOCUS_KEY = "beyondts:focus:v1";
export const QUIZ_PREFIX = "beyondts:quiz:";
export const EXERCISE_PREFIX = "beyondts:exercise:";

export const PROFILE_FORMAT = "beyondts-profile";
export const PROFILE_VERSION = 1;

const MAX_FILE_BYTES = 1_000_000;
const MAX_NOTES_LENGTH = 5_000;
const MAX_ENTRIES = 500;
const SLUG_PATTERN = /^[a-z0-9-]{1,100}$/;

export type LearningFocus = "both" | "go" | "rust";
export const LEARNING_FOCUS_OPTIONS: LearningFocus[] = ["both", "go", "rust"];

export type QuizAnswers = Record<string, number>;
export type ExerciseState = { notes: string; completed: boolean };

export type ProfileBackup = {
  format: typeof PROFILE_FORMAT;
  version: typeof PROFILE_VERSION;
  exportedAt: string;
  progress: {
    completed: string[];
    focus: LearningFocus;
    quizzes: Record<string, QuizAnswers>;
    exercises: Record<string, ExerciseState>;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function allStorageKeys(storage: Storage): string[] {
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key) keys.push(key);
  }
  return keys;
}

function readJson(storage: Storage, key: string): unknown {
  try {
    const raw = storage.getItem(key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function readCompleted(storage: Storage): string[] {
  const raw = readJson(storage, COMPLETED_KEY) ?? readJson(storage, LEGACY_COMPLETED_KEY);
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(raw.filter((item): item is string => typeof item === "string" && SLUG_PATTERN.test(item))),
  );
}

function readFocus(storage: Storage): LearningFocus {
  return parseLearningFocus(storage.getItem(FOCUS_KEY));
}

export function buildProfileBackup(): ProfileBackup {
  const storage = window.localStorage;
  const quizzes: Record<string, QuizAnswers> = {};
  const exercises: Record<string, ExerciseState> = {};

  for (const key of allStorageKeys(storage)) {
    if (key.startsWith(QUIZ_PREFIX)) {
      const parsed = readJson(storage, key);
      if (isRecord(parsed)) {
        quizzes[key.slice(QUIZ_PREFIX.length)] = parsed as QuizAnswers;
      }
    } else if (key.startsWith(EXERCISE_PREFIX)) {
      const parsed = readJson(storage, key);
      if (isRecord(parsed)) {
        exercises[key.slice(EXERCISE_PREFIX.length)] = {
          notes: typeof parsed.notes === "string" ? parsed.notes : "",
          completed: parsed.completed === true,
        };
      }
    }
  }

  return {
    format: PROFILE_FORMAT,
    version: PROFILE_VERSION,
    exportedAt: new Date().toISOString(),
    progress: {
      completed: readCompleted(storage),
      focus: readFocus(storage),
      quizzes,
      exercises,
    },
  };
}

export function downloadProfileBackup() {
  const backup = buildProfileBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().slice(0, 10);

  const link = document.createElement("a");
  link.href = url;
  link.download = `beyondts-profile-${date}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function parseProfileBackup(text: string): ProfileBackup {
  if (text.length > MAX_FILE_BYTES) {
    throw new Error("This file is too large to be a BeyondTS profile.");
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("This file is not valid JSON.");
  }

  if (!isRecord(raw) || raw.format !== PROFILE_FORMAT) {
    throw new Error("This is not a BeyondTS profile file.");
  }
  if (raw.version !== PROFILE_VERSION) {
    throw new Error("This profile was made by a different version of BeyondTS.");
  }

  const progress = raw.progress;
  if (!isRecord(progress)) throw new Error("The profile is missing its progress data.");

  const { completed, focus, quizzes, exercises } = progress;

  if (
    !Array.isArray(completed) ||
    completed.length > MAX_ENTRIES ||
    !completed.every((slug) => typeof slug === "string" && SLUG_PATTERN.test(slug))
  ) {
    throw new Error("The completed lessons list is invalid.");
  }

  if (!LEARNING_FOCUS_OPTIONS.includes(focus as LearningFocus)) {
    throw new Error("The learning focus is invalid.");
  }

  if (!isRecord(quizzes) || Object.keys(quizzes).length > MAX_ENTRIES) {
    throw new Error("The quiz results are invalid.");
  }
  const cleanQuizzes: Record<string, QuizAnswers> = {};
  for (const [slug, answers] of Object.entries(quizzes)) {
    if (!SLUG_PATTERN.test(slug) || !isRecord(answers)) {
      throw new Error("The quiz results are invalid.");
    }
    const cleanAnswers: QuizAnswers = {};
    for (const [questionIndex, optionIndex] of Object.entries(answers)) {
      if (
        !/^\d{1,3}$/.test(questionIndex) ||
        typeof optionIndex !== "number" ||
        !Number.isInteger(optionIndex) ||
        optionIndex < 0 ||
        optionIndex > 10
      ) {
        throw new Error("The quiz answers are invalid.");
      }
      cleanAnswers[questionIndex] = optionIndex;
    }
    cleanQuizzes[slug] = cleanAnswers;
  }

  if (!isRecord(exercises) || Object.keys(exercises).length > MAX_ENTRIES) {
    throw new Error("The exercise notes are invalid.");
  }
  const cleanExercises: Record<string, ExerciseState> = {};
  for (const [slug, state] of Object.entries(exercises)) {
    if (
      !SLUG_PATTERN.test(slug) ||
      !isRecord(state) ||
      typeof state.notes !== "string" ||
      state.notes.length > MAX_NOTES_LENGTH ||
      typeof state.completed !== "boolean"
    ) {
      throw new Error("The exercise notes are invalid.");
    }
    cleanExercises[slug] = { notes: state.notes, completed: state.completed };
  }

  return {
    format: PROFILE_FORMAT,
    version: PROFILE_VERSION,
    exportedAt: typeof raw.exportedAt === "string" ? raw.exportedAt : "",
    progress: {
      completed: Array.from(new Set(completed as string[])),
      focus: focus as LearningFocus,
      quizzes: cleanQuizzes,
      exercises: cleanExercises,
    },
  };
}

/** Replaces the progress stored in this browser with the imported profile. */
export function restoreProfileBackup(backup: ProfileBackup) {
  const storage = window.localStorage;
  const { progress } = backup;

  for (const key of allStorageKeys(storage)) {
    if (key.startsWith(QUIZ_PREFIX) || key.startsWith(EXERCISE_PREFIX)) {
      storage.removeItem(key);
    }
  }

  storage.setItem(COMPLETED_KEY, JSON.stringify(progress.completed));
  storage.removeItem(LEGACY_COMPLETED_KEY);
  storage.setItem(FOCUS_KEY, progress.focus);

  for (const [slug, answers] of Object.entries(progress.quizzes)) {
    storage.setItem(`${QUIZ_PREFIX}${slug}`, JSON.stringify(answers));
  }
  for (const [slug, state] of Object.entries(progress.exercises)) {
    storage.setItem(`${EXERCISE_PREFIX}${slug}`, JSON.stringify(state));
  }
}

/** Parses a raw localStorage value (or null) into a learning focus. */
export function parseLearningFocus(raw: string | null): LearningFocus {
  return LEARNING_FOCUS_OPTIONS.includes(raw as LearningFocus) ? (raw as LearningFocus) : "both";
}

/** Parses a raw localStorage value (or null) into quiz answers. */
export function parseQuizAnswers(raw: string | null): QuizAnswers {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return isRecord(parsed) ? (parsed as QuizAnswers) : {};
  } catch {
    return {};
  }
}

/** Parses a raw localStorage value (or null) into exercise notes and completion. */
export function parseExerciseState(raw: string | null): ExerciseState {
  if (!raw) return { notes: "", completed: false };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return { notes: "", completed: false };
    return {
      notes: typeof parsed.notes === "string" ? parsed.notes : "",
      completed: parsed.completed === true,
    };
  } catch {
    return { notes: "", completed: false };
  }
}
