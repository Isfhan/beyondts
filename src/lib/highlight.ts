import { createHighlighter, type BundledLanguage, type Highlighter } from "shiki";
import type { Language } from "@/content/lessons/types";

const shikiLanguage: Record<Language, BundledLanguage> = {
  typescript: "typescript",
  go: "go",
  rust: "rust",
};

const highlighterPromise: Promise<Highlighter> = createHighlighter({
  themes: ["github-light-high-contrast", "github-dark-high-contrast"],
  langs: ["typescript", "go", "rust"],
});

export type HighlightedToken = {
  content: string;
  light: string;
  dark: string;
};

export type HighlightedLine = HighlightedToken[];

export async function highlightCode(code: string, language: Language): Promise<string> {
  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(code, {
    lang: shikiLanguage[language],
    themes: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
    defaultColor: false,
  });
}

export async function highlightLines(
  code: string,
  language: Language,
): Promise<HighlightedLine[]> {
  const highlighter = await highlighterPromise;
  const lines = await highlighter.codeToTokensWithThemes(code, {
    lang: shikiLanguage[language],
    themes: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
  });

  return lines.map((line) =>
    line.map((token) => ({
      content: token.content,
      light: token.variants.light?.color ?? "inherit",
      dark: token.variants.dark?.color ?? "inherit",
    })),
  );
}
