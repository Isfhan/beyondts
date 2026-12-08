export const languageMeta = {
  typescript: {
    label: "TypeScript",
    short: "TS",
    mark: "TS",
    extension: "ts",
    cssVar: "--ts",
    softVar: "--ts-soft",
    description: "Your reference language",
  },
  go: {
    label: "Go",
    short: "GO",
    mark: "Go",
    extension: "go",
    cssVar: "--go",
    softVar: "--go-soft",
    description: "Simple and explicit",
  },
  rust: {
    label: "Rust",
    short: "RS",
    mark: "Rs",
    extension: "rs",
    cssVar: "--rust",
    softVar: "--rust-soft",
    description: "Precise and safe",
  },
} as const;

export type LanguageKey = keyof typeof languageMeta;

export const languageOrder: LanguageKey[] = ["typescript", "go", "rust"];
