"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Maximize2,
  MessageSquareText,
  Terminal,
  X,
} from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { InlineCode } from "@/components/inline-code";
import { LanguageMark } from "@/components/language-mark";
import { Button } from "@/components/ui/button";
import type { LineNote } from "@/content/lessons/types";
import type { HighlightedLine } from "@/lib/highlight";
import { languageMeta, type LanguageKey } from "@/lib/languages";
import { cn } from "@/lib/utils";

export type CodePanelData = {
  language: LanguageKey;
  html: string;
  tokens: HighlightedLine[];
  source: string;
  output: string;
  filename: string;
  lineNotes: LineNote[];
};

export function CodeComparison({
  panels,
  showComments = true,
  fullWidth = false,
}: {
  panels: CodePanelData[];
  showComments?: boolean;
  fullWidth?: boolean;
}) {
  const [active, setActive] = useState<LanguageKey>("typescript");
  const [expanded, setExpanded] = useState<LanguageKey | null>(null);
  const [commentsOn, setCommentsOn] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const longExample = panels.some((panel) => panel.source.split("\n").length > 45);
  const expandedPanel = expanded ? panels.find((panel) => panel.language === expanded) : undefined;
  const commentsVisible = showComments && commentsOn;
  const tabsBreakpoint = fullWidth ? "min-[1280px]:hidden" : "min-[1440px]:hidden";
  const gridBreakpoint = fullWidth ? "min-[1280px]:grid-cols-3" : "min-[1440px]:grid-cols-3";
  const panelBreakpoint = fullWidth ? "min-[1280px]:flex" : "min-[1440px]:flex";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (expanded) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [expanded]);

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = panels[(index + direction + panels.length) % panels.length];
    setActive(next.language);
    document.getElementById(`language-tab-${next.language}`)?.focus();
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          Side by side
          {showComments ? (
            <span className="hidden sm:inline"> · line comments with TypeScript comparisons</span>
          ) : null}
        </p>
        {showComments ? (
          <button
            type="button"
            onClick={() => setCommentsOn((value) => !value)}
            aria-pressed={commentsOn}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors",
              commentsOn
                ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            <MessageSquareText className="size-3.5" />
            Line comments {commentsOn ? "on" : "off"}
          </button>
        ) : null}
      </div>

      <div
        role="tablist"
        aria-label="Choose a language"
        className={cn(
          "mb-3 flex gap-1 rounded-xl border border-border bg-[var(--code-header)] p-1.5",
          tabsBreakpoint,
        )}
      >
        {panels.map((panel, index) => {
          const meta = languageMeta[panel.language];
          const selected = active === panel.language;
          return (
            <button
              key={panel.language}
              id={`language-tab-${panel.language}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`language-panel-${panel.language}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(panel.language)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-transparent text-[13.5px] font-medium transition-all duration-200",
                selected
                  ? "border-border bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <LanguageMark language={panel.language} size="sm" />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      <div className={cn("grid items-start gap-3", gridBreakpoint)}>
        {panels.map((panel) => {
          const meta = languageMeta[panel.language];
          const selected = active === panel.language;
          const notesByEnd = new Map<number, LineNote>();
          for (const note of panel.lineNotes) notesByEnd.set(note.to, note);
          const lines = panel.source.split("\n");

          return (
            <section
              key={panel.language}
              id={`language-panel-${panel.language}`}
              role="tabpanel"
              aria-labelledby={`language-tab-${panel.language}`}
              aria-label={`${meta.label} example`}
              className={cn(
                "min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card",
                selected ? "flex" : "hidden",
                panelBreakpoint,
              )}
            >
              <div
                className="h-[2px] w-full opacity-80"
                style={{ backgroundColor: `var(${meta.cssVar})` }}
                aria-hidden="true"
              />
              <header className="flex min-h-[58px] items-center gap-2 border-b border-border bg-[var(--code-header)] px-3 py-2.5">
                <LanguageMark language={panel.language} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold leading-tight">{meta.label}</div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                    {panel.filename}
                  </div>
                </div>
                {longExample ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setExpanded(panel.language)}
                    aria-label={`Expand ${meta.label} code`}
                    title="Expand code"
                    aria-haspopup="dialog"
                  >
                    <Maximize2 className="size-4" />
                  </Button>
                ) : null}
                <CopyButton code={panel.source} label={`${meta.label} code`} />
              </header>

              <div
                className={cn(
                  "code-scroll min-w-0 flex-1 overflow-y-auto bg-[var(--code-bg)]",
                  longExample && "max-h-[760px]",
                )}
                tabIndex={longExample ? 0 : undefined}
                aria-label={longExample ? `${meta.label} code with comments, scrollable` : undefined}
              >
                <div className="py-3">
                  {lines.map((_, index) => {
                    const note = notesByEnd.get(index + 1);
                    const tokens = panel.tokens[index] ?? [];

                    return (
                      <div key={`${panel.language}-${index}`}>
                        <div className="whitespace-pre-wrap break-words px-3 font-mono text-[13px] leading-[1.8]">
                          {tokens.length > 0
                            ? tokens.map((token, tokenIndex) => (
                                <span
                                  key={tokenIndex}
                                  className="code-token"
                                  style={
                                    {
                                      color: token.light,
                                      "--token-dark": token.dark,
                                    } as CSSProperties
                                  }
                                >
                                  {token.content}
                                </span>
                              ))
                            : "\u00A0"}
                        </div>

                        {commentsVisible && note ? (
                          <div className="mx-3 mb-2.5 mt-1.5 rounded-lg border border-[var(--brand-border)] bg-[var(--brand-soft)]/45 px-3 py-2.5">
                            <div className="flex items-start gap-2">
                              <span className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
                                Why
                              </span>
                              <div className="min-w-0">
                                <p className="text-[12.5px] leading-5 text-muted-foreground">
                                  <InlineCode text={note.note} />
                                </p>
                                {note.typescript ? (
                                  <p className="mt-1 flex items-start gap-1.5 text-[11.5px] leading-5">
                                    <span className="mt-0.5 rounded border border-[var(--ts-border)] bg-[var(--ts-soft)] px-1 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wide text-[var(--ts)]">
                                      TS
                                    </span>
                                    <span className="text-muted-foreground">
                                      <InlineCode text={note.typescript} />
                                    </span>
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              {commentsVisible && panel.lineNotes.length === 0 ? (
                <div className="border-t border-border bg-card px-4 py-2.5 text-[11.5px] leading-5 text-muted-foreground">
                  TypeScript is the reference language. Line comments are shown in the Go and
                  Rust panels.
                </div>
              ) : null}

              <div className="border-t border-border bg-card px-4 py-3">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  <Terminal className="size-3" aria-hidden="true" />
                  Output
                </div>
                <pre className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-muted-foreground">
                  {panel.output}
                </pre>
              </div>
            </section>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="code-dialog m-auto max-h-[90vh] w-[min(1080px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl"
        aria-label={expandedPanel ? `${languageMeta[expandedPanel.language].label} full code` : "Full code"}
        onClose={() => setExpanded(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setExpanded(null);
        }}
      >
        {expandedPanel ? (
          <div className="flex max-h-[90vh] flex-col">
            <div className="flex items-center gap-2.5 border-b border-border bg-[var(--code-header)] px-4 py-3">
              <LanguageMark language={expandedPanel.language} />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold">
                  {languageMeta[expandedPanel.language].label}
                </p>
                <p className="font-mono text-[10.5px] text-muted-foreground">
                  {expandedPanel.filename}
                </p>
              </div>
              <CopyButton
                code={expandedPanel.source}
                label={`${languageMeta[expandedPanel.language].label} code`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setExpanded(null)}
                aria-label="Close full code"
                autoFocus
              >
                <X className="size-4" />
              </Button>
            </div>

            <div
              className="code-block code-scroll min-w-0 flex-1 overflow-auto bg-[var(--code-bg)]"
              tabIndex={0}
              aria-label={`${languageMeta[expandedPanel.language].label} full code, scrollable`}
              dangerouslySetInnerHTML={{ __html: expandedPanel.html }}
            />

            <div className="border-t border-border bg-card px-4 py-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                <Terminal className="size-3" aria-hidden="true" />
                Output
              </div>
              <pre className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-muted-foreground">
                {expandedPanel.output}
              </pre>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
