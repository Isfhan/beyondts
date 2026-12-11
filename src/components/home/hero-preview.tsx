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

/**
 * The first thing a visitor sees: one idea, written three ways, all at once.
 * The lanes arrive in the order a lesson teaches them.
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
      <div className="panel panel-hero overflow-hidden">
        <span className="language-line block h-[2px] w-full" aria-hidden="true" />
        <div className="flex h-11 items-center justify-between border-b border-border bg-[var(--code-header)] px-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--logo-ts)]" />
            <span className="size-2 rounded-full bg-[var(--logo-go)]" />
            <span className="size-2 rounded-full bg-[var(--logo-rust)]" />
          </div>
          <span className="text-[12px] font-medium text-muted-foreground">
            Lesson 04 · Variables
          </span>
          <span className="hidden text-[12px] text-muted-foreground sm:inline">3 languages</span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em]">
                Same idea, three rulebooks
              </p>
              <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
                Bind a tax rate. Keep a quantity mutable.
              </p>
            </div>
            <span className="hidden rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11.5px] text-muted-foreground sm:inline-block">
              Beginner · 8 min
            </span>
          </div>

          <div className="space-y-2.5">
            {lanes.map(({ language, html }, index) => {
              const meta = languageMeta[language];
              return (
                <div
                  key={language}
                  className="lane-in overflow-hidden rounded-[var(--radius-row)] border border-border bg-[var(--code-bg)]"
                  style={{ animationDelay: `${250 + index * 120}ms` }}
                >
                  <span
                    className="block h-[2px] w-full"
                    style={{ backgroundColor: `var(${logoVar[language]})` }}
                    aria-hidden="true"
                  />
                  <div
                    className="flex items-center gap-2 border-b border-border px-3 py-2"
                    style={{
                      backgroundColor: `color-mix(in oklab, var(${logoVar[language]}) 7%, var(--code-header))`,
                    }}
                  >
                    <LanguageMark language={language} size="sm" />
                    <span className="text-[12.5px] font-medium">{meta.label}</span>
                    <span className="ml-auto font-mono text-[10.5px] text-muted-foreground">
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

        <div className="flex items-center justify-between gap-3 border-t border-border bg-[var(--code-header)] px-4 py-3">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
            One concept. Three mental models.
          </div>
          <span className="font-mono text-[11px] font-medium text-foreground">Total: $86.36</span>
        </div>
      </div>
    </div>
  );
}
