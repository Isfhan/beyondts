"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Columns2,
  Columns3,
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
  const [fullScreenAll, setFullScreenAll] = useState(false);
  const [commentsOn, setCommentsOn] = useState(true);
  const [hideTs, setHideTs] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visiblePanels = hideTs
    ? panels.filter((panel) => panel.language !== "typescript")
    : panels;
  const activeLanguage =
    hideTs && active === "typescript" ? (visiblePanels[0]?.language ?? "go") : active;
  const expandedPanel = expanded ? panels.find((panel) => panel.language === expanded) : undefined;
  const dialogOpen = Boolean(expanded || fullScreenAll);
  const commentsVisible = showComments && commentsOn;
  const tabsBreakpoint = hideTs
    ? "min-[1024px]:hidden"
    : fullWidth
      ? "min-[1280px]:hidden"
      : "min-[1440px]:hidden";
  const gridBreakpoint = hideTs
    ? "min-[1024px]:grid-cols-2"
    : fullWidth
      ? "min-[1280px]:grid-cols-3"
      : "min-[1440px]:grid-cols-3";
  const panelBreakpoint = hideTs
    ? "min-[1024px]:flex"
    : fullWidth
      ? "min-[1280px]:flex"
      : "min-[1440px]:flex";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialogOpen) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [dialogOpen]);

  function closeDialog() {
    setExpanded(null);
    setFullScreenAll(false);
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = visiblePanels[(index + direction + visiblePanels.length) % visiblePanels.length];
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
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setHideTs((value) => !value)}
            aria-pressed={hideTs}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium transition-colors sm:h-9 sm:gap-2 sm:px-3.5 sm:text-[12.5px]",
              hideTs
                ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {hideTs ? <Columns3 className="size-3.5" /> : <Columns2 className="size-3.5" />}
            {hideTs ? "Show TypeScript" : "Go + Rust only"}
          </button>
          {showComments ? (
            <button
              type="button"
              onClick={() => setCommentsOn((value) => !value)}
              aria-pressed={commentsOn}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium transition-colors sm:h-9 sm:gap-2 sm:px-3.5 sm:text-[12.5px]",
                commentsOn
                  ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                  : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              <MessageSquareText className="size-3.5" />
              <span className="sm:hidden">Comments {commentsOn ? "on" : "off"}</span>
              <span className="hidden sm:inline">Line comments {commentsOn ? "on" : "off"}</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setExpanded(null);
              setFullScreenAll(true);
            }}
            aria-haspopup="dialog"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-[12px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground sm:h-9 sm:gap-2 sm:px-3.5 sm:text-[12.5px]"
          >
            <Maximize2 className="size-3.5" />
            Full screen
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Choose a language"
        className={cn(
          "mb-3 flex gap-1 rounded-xl border border-border bg-[var(--code-header)] p-1.5",
          tabsBreakpoint,
        )}
      >
        {visiblePanels.map((panel, index) => {
          const meta = languageMeta[panel.language];
          const selected = activeLanguage === panel.language;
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

      <div className={cn("grid items-stretch gap-3", gridBreakpoint)}>
        {visiblePanels.map((panel) => {
          const meta = languageMeta[panel.language];
          const selected = activeLanguage === panel.language;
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
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => {
                    setFullScreenAll(false);
                    setExpanded(panel.language);
                  }}
                  aria-label={`Expand ${meta.label} code`}
                  title="Expand code"
                  aria-haspopup="dialog"
                >
                  <Maximize2 className="size-4" />
                </Button>
                <CopyButton code={panel.source} label={`${meta.label} code`} />
              </header>

              <div
                className="code-scroll min-w-0 flex-1 max-h-[460px] overflow-y-auto bg-[var(--code-bg)]"
                tabIndex={0}
                aria-label={`${meta.label} code, scrollable`}
              >
                <div className="py-3">
                  {lines.map((_, index) => {
                    const note = notesByEnd.get(index + 1);
                    const tokens = panel.tokens[index] ?? [];

                    return (
                      <div key={`${panel.language}-${index}`}>
                        <div className="whitespace-pre-wrap break-words px-2.5 font-mono text-[12px] leading-[1.7] sm:px-3 sm:text-[13px] sm:leading-[1.8]">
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

              <div className="mt-auto border-t border-border bg-card px-4 py-3">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  <Terminal className="size-3" aria-hidden="true" />
                  Output
                </div>
                <pre className="code-scroll max-h-[120px] overflow-y-auto whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-muted-foreground">
                  {panel.output}
                </pre>
              </div>
            </section>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className={cn(
          "code-dialog m-auto overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl",
          fullScreenAll
            ? "h-[94dvh] w-[calc(100vw-1rem)] sm:h-[92vh] sm:w-[min(1680px,calc(100vw-2rem))]"
            : "max-h-[92dvh] w-[calc(100vw-1rem)] sm:max-h-[90vh] sm:w-[min(1080px,calc(100vw-2rem))]",
        )}
        aria-label={
          fullScreenAll
            ? "Full-screen code comparison"
            : expandedPanel
              ? `${languageMeta[expandedPanel.language].label} full code`
              : "Full code"
        }
        onClose={closeDialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        {fullScreenAll ? (
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[var(--code-header)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Side by side · Full screen
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHideTs((value) => !value)}
                  aria-pressed={hideTs}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors",
                    hideTs
                      ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                      : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {hideTs ? <Columns3 className="size-3.5" /> : <Columns2 className="size-3.5" />}
                  {hideTs ? "Show TypeScript" : "Go + Rust only"}
                </button>
                {showComments ? (
                  <button
                    type="button"
                    onClick={() => setCommentsOn((value) => !value)}
                    aria-pressed={commentsOn}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors",
                      commentsOn
                        ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                        : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
                    )}
                  >
                    <MessageSquareText className="size-3.5" />
                    Comments {commentsOn ? "on" : "off"}
                  </button>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={closeDialog}
                  aria-label="Close full-screen comparison"
                  autoFocus
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-1 border-b border-border bg-[var(--code-header)] p-1.5 md:hidden">
              {visiblePanels.map((panel) => {
                const meta = languageMeta[panel.language];
                const selected = activeLanguage === panel.language;
                return (
                  <button
                    key={`fs-tab-${panel.language}`}
                    type="button"
                    onClick={() => setActive(panel.language)}
                    className={cn(
                      "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent text-[12.5px] font-medium transition-all",
                      selected
                        ? "border-border bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                  >
                    <LanguageMark language={panel.language} size="sm" />
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className={cn(
                "grid min-h-0 flex-1 gap-3 overflow-y-auto bg-background/60 p-2.5 sm:p-3",
                hideTs ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3",
              )}
            >
              {visiblePanels.map((panel) => {
                const meta = languageMeta[panel.language];
                const selected = activeLanguage === panel.language;
                const notesByEnd = new Map<number, LineNote>();
                for (const note of panel.lineNotes) notesByEnd.set(note.to, note);
                const lines = panel.source.split("\n");

                return (
                  <section
                    key={`fs-${panel.language}`}
                    className={cn(
                      "min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card",
                      selected ? "flex" : "hidden md:flex",
                    )}
                  >
                    <div
                      className="h-[2px] w-full shrink-0 opacity-80"
                      style={{ backgroundColor: `var(${meta.cssVar})` }}
                      aria-hidden="true"
                    />
                    <header className="flex min-h-[52px] shrink-0 items-center gap-2 border-b border-border bg-[var(--code-header)] px-3 py-2">
                      <LanguageMark language={panel.language} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-semibold leading-tight">
                          {meta.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                          {panel.filename}
                        </div>
                      </div>
                      <CopyButton code={panel.source} label={`${meta.label} code`} />
                    </header>

                    <div className="code-scroll min-h-0 min-w-0 flex-1 overflow-y-auto bg-[var(--code-bg)] py-3">
                      {lines.map((_, index) => {
                        const note = notesByEnd.get(index + 1);
                        const tokens = panel.tokens[index] ?? [];

                        return (
                          <div key={`fs-${panel.language}-${index}`}>
                            <div className="whitespace-pre-wrap break-words px-2.5 font-mono text-[12px] leading-[1.7] sm:px-3 sm:text-[13px] sm:leading-[1.8]">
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

                    <div className="mt-auto shrink-0 border-t border-border bg-card px-4 py-2.5">
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        <Terminal className="size-3" aria-hidden="true" />
                        Output
                      </div>
                      <pre className="code-scroll max-h-[100px] overflow-y-auto whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-muted-foreground">
                        {panel.output}
                      </pre>
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        ) : expandedPanel ? (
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
                onClick={closeDialog}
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
