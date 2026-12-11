import { highlightCode } from "@/lib/highlight";
import { languageMeta, languageOrder } from "@/lib/languages";
import { LanguageMark } from "@/components/language-mark";
import type { Language } from "@/content/lessons/types";

const snippets: Record<Language, { code: string; filename: string }> = {
  typescript: {
    filename: "total.ts",
    code: `const taxRate = 0.08;
let quantity = 3;`,
  },
  go: {
    filename: "main.go",
    code: `const taxRate = 0.08
quantity := 3`,
  },
  rust: {
    filename: "main.rs",
    code: `const TAX_RATE: f64 = 0.08;
let mut quantity = 3;`,
  },
};

const logoVar: Record<Language, string> = {
  typescript: "--logo-ts",
  go: "--logo-go",
  rust: "--logo-rust",
};

const laneInk: Record<Language, string> = {
  typescript: "#ffffff",
  go: "#042a33",
  rust: "#ffffff",
};

/**
 * The first thing a visitor sees: one idea, written three ways, all at once.
 * The lanes are tickets in a specimen sheet, each headed by its language.
 */
export async function HeroPreview() {
  const lanes = await Promise.all(
    languageOrder.map(async (language) => ({
      language,
      html: await highlightCode(snippets[language].code, language),
    })),
  );

  return (
    <div className="reveal reveal-delay-2">
      <div className="panel panel-hero overflow-hidden rounded-[1.35rem]">
        <div className="language-line h-[3px]" />

        <div className="flex h-11 items-center justify-between bg-[var(--inverse)] px-4 text-[var(--inverse-foreground)]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--logo-ts)]" />
            <span className="size-2 rounded-full bg-[var(--logo-go)]" />
            <span className="size-2 rounded-full bg-[var(--logo-rust)]" />
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
            Live comparison
          </span>
          <span className="font-mono text-[10.5px] text-[var(--inverse-muted)]">
            03 languages
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-[18px] font-semibold tracking-[-0.035em]">
                Same idea, three rulebooks
              </p>
              <p className="mt-1 text-[12.5px] leading-5 text-muted-foreground">
                Bind a tax rate. Keep a quantity mutable.
              </p>
            </div>
            <span className="hidden rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[10px] text-muted-foreground sm:inline-block">
              Lesson 04
            </span>
          </div>

          <div className="space-y-3">
            {lanes.map(({ language, html }, index) => {
              const meta = languageMeta[language];
              return (
                <div
                  key={language}
                  className="lane-in overflow-hidden rounded-[var(--radius-row)] border border-border bg-[var(--code-bg)]"
                  style={{ animationDelay: `${250 + index * 120}ms` }}
                >
                  <div
                    className="flex items-center gap-2 px-3 py-2"
                    style={{
                      backgroundColor: `var(${logoVar[language]})`,
                      color: laneInk[language],
                    }}
                  >
                    <LanguageMark language={language} size="sm" tone="onColor" />
                    <span className="text-[12.5px] font-semibold">{meta.label}</span>
                    <span className="ml-auto font-mono text-[10.5px]">
                      {snippets[language].filename}
                    </span>
                  </div>
                  <div
                    className="code-block code-compact no-line-numbers overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--inverse-border)] bg-[var(--inverse)] px-4 py-3 text-[var(--inverse-foreground)]">
          <div className="flex items-center gap-2 font-mono text-[10.5px] text-[var(--inverse-muted)]">
            <span className="size-1.5 rounded-full bg-[var(--logo-go)]" aria-hidden="true" />
            One concept. Three mental models.
          </div>
          <span className="font-mono text-[11px] font-medium">Total: $86.36</span>
        </div>
      </div>
    </div>
  );
}
