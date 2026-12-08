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

export async function HeroPreview() {
  const highlighted = await Promise.all(
    languageOrder.map(async (language) => ({
      language,
      html: await highlightCode(snippets[language].code, language),
    })),
  );

  return (
    <div className="relative reveal reveal-delay-2">
      <div
        className="absolute -inset-2 rotate-[1.4deg] rounded-[26px] border border-border bg-muted/45"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-36px_rgb(28_25_23/0.35)] dark:shadow-[0_30px_90px_-40px_rgb(0_0_0/0.85)]">
        <div className="flex h-11 items-center justify-between border-b border-border bg-[var(--code-header)] px-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#e88b7d]/80" />
            <span className="size-2 rounded-full bg-[#e8c77d]/80" />
            <span className="size-2 rounded-full bg-[#8fc9a0]/80" />
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
            lesson 04 / variables
          </span>
          <span className="hidden font-mono text-[10.5px] text-muted-foreground sm:inline">
            3 lanes
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold tracking-tight">Same idea, three rulebooks</p>
              <p className="mt-1 text-[12.5px] leading-5 text-muted-foreground">
                Bind a tax rate. Keep a quantity mutable.
              </p>
            </div>
            <span className="hidden rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:inline-block">
              Beginner · 8 min
            </span>
          </div>

          <div className="space-y-2.5">
            {highlighted.map(({ language, html }) => {
              const meta = languageMeta[language];
              return (
                <div
                  key={language}
                  className="overflow-hidden rounded-xl border border-border bg-[var(--code-bg)]"
                >
                  <div className="flex items-center gap-2 border-b border-border px-3 py-2">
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
          <span className="font-mono text-[11px] font-medium text-foreground">
            Total: $86.36
          </span>
        </div>
      </div>
    </div>
  );
}
