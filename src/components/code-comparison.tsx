"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Columns2, Columns3, Maximize2, Terminal, X } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { InlineCode } from "@/components/inline-code";
import { LanguageMark } from "@/components/language-mark";
import { Button } from "@/components/ui/button";
import type { LineNote } from "@/content/lessons/types";
import type { HighlightedLine } from "@/lib/highlight";
import { languageMeta, type LanguageKey } from "@/lib/languages";
import { cn } from "@/lib/utils";

const panelColor: Record<LanguageKey, string> = {
  typescript: "--logo-ts",
  go: "--logo-go",
  rust: "--logo-rust",
};

const panelInk: Record<LanguageKey, string> = {
  typescript: "#ffffff",
  go: "#042a33",
  rust: "#ffffff",
};

export type CodePanelData = {
  language: LanguageKey;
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
  const [hideTs, setHideTs] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inlineRef = useRef<HTMLDivElement>(null);
  const [frameHeights, setFrameHeights] = useState<Record<string, number>>({});
  const visiblePanels = hideTs
    ? panels.filter((panel) => panel.language !== "typescript")
    : panels;
  const frameKey = visiblePanels.map((panel) => panel.language).join(",");
  const activeLanguage =
    hideTs && active === "typescript" ? (visiblePanels[0]?.language ?? "go") : active;
  const expandedPanel = expanded ? panels.find((panel) => panel.language === expanded) : undefined;
  const dialogOpen = Boolean(expanded || fullScreenAll);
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

  useLayoutEffect(() => {
    const root = inlineRef.current;
    if (!root) return;

    const measure = () => {
      const sections = [...root.querySelectorAll<HTMLElement>("[data-language-panel]")].filter(
        (section) => section.getClientRects().length > 0,
      );
      const measured = sections.flatMap((section) => {
        const body = section.querySelector<HTMLElement>("[data-code-body]");
        const output = section.querySelector<HTMLElement>("[data-code-output]");
        const language = section.dataset.languagePanel;
        if (!body || !output || !language || body.offsetHeight === 0) return [];
        const story = section.querySelector<HTMLElement>("[data-line-story]");
        return [
          {
            language,
            content: body.offsetHeight,
            story: story?.offsetHeight ?? 0,
            output: output.offsetHeight,
          },
        ];
      });
      if (measured.length === 0) return;
      const codeTarget = Math.min(460, Math.max(...measured.map((panel) => panel.content)));
      const storyMax = Math.max(...measured.map((panel) => panel.story));
      const outputMax = Math.max(...measured.map((panel) => panel.output));
      const next: Record<string, number> = {};
      for (const panel of measured) {
        next[panel.language] = codeTarget + storyMax + outputMax - panel.story - panel.output;
      }
      setFrameHeights((current) => {
        const languages = Object.keys(next);
        const same =
          languages.length === Object.keys(current).length &&
          languages.every((language) => current[language] === next[language]);
        return same ? current : next;
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    for (const node of root.querySelectorAll("[data-code-body], [data-line-story], [data-code-output]")) {
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, [frameKey, activeLanguage]);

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
        <p className="kicker">
          Side by side
          {showComments ? <span className="text-muted-foreground"> · step through the explanation</span> : null}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setHideTs((value) => !value)}
            aria-pressed={hideTs}
            className={cn(
              "press inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium sm:gap-2 sm:px-3.5 sm:text-[12.5px]",
              hideTs
                ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {hideTs ? <Columns3 className="size-3.5" /> : <Columns2 className="size-3.5" />}
            {hideTs ? "Show TypeScript" : "Go + Rust only"}
          </button>
          <button
            type="button"
            onClick={() => {
              setExpanded(null);
              setFullScreenAll(true);
            }}
            aria-haspopup="dialog"
            className="press inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-[12px] font-medium text-muted-foreground hover:border-border-strong hover:text-foreground sm:gap-2 sm:px-3.5 sm:text-[12.5px]"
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
          "relative mb-3 grid gap-1 rounded-[var(--radius-card)] border border-border bg-[var(--code-header)] p-1.5",
          tabsBreakpoint,
        )}
        style={{
          gridTemplateColumns: `repeat(${visiblePanels.length}, minmax(0, 1fr))`,
        }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 block">
          <span
            className="block h-full rounded-[var(--radius-row)] bg-card shadow-sm transition-transform duration-300 ease-out"
            style={{
              width: `${100 / visiblePanels.length}%`,
              transform: `translateX(${
                visiblePanels.findIndex((panel) => panel.language === activeLanguage) * 100
              }%)`,
            }}
          />
        </span>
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
                "relative z-10 flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-[var(--radius-row)] border border-transparent px-1.5 text-[12px] font-medium transition-colors duration-200 sm:gap-2 sm:px-2 sm:text-[13.5px]",
                selected
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LanguageMark language={panel.language} size="sm" />
              <span className="min-w-0 truncate">{meta.label}</span>
            </button>
          );
        })}
      </div>

      <div ref={inlineRef} className={cn("grid items-start gap-3", gridBreakpoint)}>
        {visiblePanels.map((panel) => {
          const meta = languageMeta[panel.language];
          const selected = activeLanguage === panel.language;

          return (
            <section
              key={panel.language}
              id={`language-panel-${panel.language}`}
              data-language-panel={panel.language}
              role="tabpanel"
              aria-labelledby={`language-tab-${panel.language}`}
              aria-label={`${meta.label} example`}
              className={cn(
                "panel group min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)]",
                selected ? "flex" : "hidden",
                panelBreakpoint,
              )}
            >
              <div
                className="h-[3px] w-full opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                style={{ backgroundColor: `var(${panelColor[panel.language]})` }}
                aria-hidden="true"
              />
              <div
                className="flex min-h-[58px] items-center gap-2.5 border-b border-transparent px-3.5 py-2.5"
                style={{
                  backgroundColor: `var(${panelColor[panel.language]})`,
                  color: panelInk[panel.language],
                }}
              >
                <LanguageMark language={panel.language} tone="onColor" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold leading-tight">{meta.label}</div>
                  <div className="mt-0.5 truncate font-mono text-[11px]">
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
                  className="text-current hover:bg-white/15 hover:text-current"
                >
                  <Maximize2 className="size-4" />
                </Button>
                <CopyButton
                  code={panel.source}
                  label={`${meta.label} code`}
                  className="text-current hover:bg-white/15 hover:text-current"
                />
              </div>

              <CodeLines
                className="min-h-0 min-w-0"
                scrollClassName="max-h-[460px]"
                scrollLabel={`${meta.label} code, scrollable`}
                tokens={panel.tokens}
                source={panel.source}
                lineNotes={showComments ? panel.lineNotes : []}
                label={panel.language}
                language={panel.language}
                frameHeights={frameHeights}
              />

              <div data-code-output className="border-t border-border bg-card px-4 py-3">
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
          "code-dialog panel m-auto overflow-hidden rounded-[var(--radius-panel)] p-0 text-foreground shadow-2xl",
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
                    "press inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium",
                    hideTs
                      ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                      : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {hideTs ? <Columns3 className="size-3.5" /> : <Columns2 className="size-3.5" />}
                  {hideTs ? "Show TypeScript" : "Go + Rust only"}
                </button>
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
                      "flex h-9 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg border border-transparent px-1 text-[12px] font-medium transition-all sm:gap-1.5 sm:px-1.5 sm:text-[12.5px]",
                      selected
                        ? "border-border bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                  >
                    <LanguageMark language={panel.language} size="sm" />
                    <span className="min-w-0 truncate">{meta.label}</span>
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

                return (
                  <section
                    key={`fs-${panel.language}`}
                    className={cn(
                      "panel min-h-0 min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)]",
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

                    <CodeLines
                      className="min-h-0 min-w-0 flex-1"
                      scrollLabel={`${meta.label} code, scrollable`}
                      tokens={panel.tokens}
                      source={panel.source}
                      lineNotes={showComments ? panel.lineNotes : []}
                      label={`fs-${panel.language}`}
                      language={panel.language}
                    />

                    <div className="shrink-0 border-t border-border bg-card px-4 py-2.5">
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
          <div className="flex max-h-[92dvh] flex-col sm:max-h-[90vh]">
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

            <CodeLines
              className="min-h-0 min-w-0 flex-1"
              scrollLabel={`${languageMeta[expandedPanel.language].label} full code, scrollable`}
              tokens={expandedPanel.tokens}
              source={expandedPanel.source}
              lineNotes={showComments ? expandedPanel.lineNotes : []}
              label={`expand-${expandedPanel.language}`}
              language={expandedPanel.language}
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

function notesCoveringLines(notes: LineNote[], lineCount: number) {
  const byLine: Array<LineNote | undefined> = new Array(lineCount);
  for (const note of notes) {
    for (let line = note.from; line <= note.to && line <= lineCount; line += 1) {
      byLine[line - 1] = note;
    }
  }
  return byLine;
}

function explanationBeats(byLine: Array<LineNote | undefined>) {
  const beats: LineNote[] = [];
  for (const note of byLine) {
    if (note && beats[beats.length - 1] !== note) beats.push(note);
  }
  return beats;
}

function CodeLines({
  tokens,
  source,
  lineNotes,
  label,
  language,
  className,
  scrollClassName,
  scrollLabel,
  frameHeights,
}: {
  tokens: HighlightedLine[];
  source: string;
  lineNotes: LineNote[];
  label: string;
  language: LanguageKey;
  className?: string;
  scrollClassName?: string;
  scrollLabel: string;
  frameHeights?: Record<string, number>;
}) {
  const lines = source.split("\n");
  const byLine = useMemo(
    () => notesCoveringLines(lineNotes, lines.length),
    [lineNotes, lines.length],
  );
  const beats = useMemo(() => explanationBeats(byLine), [byLine]);
  const gutterChars = Math.max(2, String(lines.length).length);
  const [index, setIndex] = useState(0);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const activeNote = beats[index];

  useEffect(() => {
    if (!activeNote) return;
    const row = rowRefs.current[activeNote.from - 1];
    const scroller = row?.closest(".code-scroll");
    if (!row || !(scroller instanceof HTMLElement)) return;
    const rowRect = row.getBoundingClientRect();
    const box = scroller.getBoundingClientRect();
    if (rowRect.top >= box.top && rowRect.bottom <= box.bottom) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      top: Math.max(0, scroller.scrollTop + (rowRect.top - box.top) - 12),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeNote]);

  function choose(note: LineNote) {
    const next = beats.indexOf(note);
    if (next >= 0) setIndex(next);
  }

  const frameHeight = frameHeights?.[language];

  return (
    <div
      className={cn(
        "flex min-h-0 min-w-0 flex-col",
        className,
        frameHeight != null ? "flex-none" : "flex-1",
      )}
    >
      <div
        data-code-frame
        data-language={language}
        className={cn(
          "code-scroll overflow-y-auto bg-[var(--code-bg)]",
          frameHeight == null && "min-h-0 flex-1",
          frameHeight == null && scrollClassName,
        )}
        style={frameHeight != null ? { height: frameHeight } : undefined}
        tabIndex={0}
        aria-label={scrollLabel}
      >
        <div data-code-body className="py-3">
          {lines.map((_, lineIndex) => {
            const lineNumber = lineIndex + 1;
            const note = byLine[lineIndex];
            const lineTokens = tokens[lineIndex] ?? [];
            const highlighted = Boolean(activeNote && note === activeNote);
            const sharedClass = cn(
              "relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start overflow-hidden text-left",
              highlighted && "bg-[var(--brand-soft)]/80 shadow-[inset_2px_0_0_var(--brand)]",
            );
            const scan = highlighted ? (
              <span key={`${label}-scan-${index}`} aria-hidden="true" className="line-story-scan" />
            ) : null;
            const gutter = (
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-[1] select-none pr-3 text-right font-mono text-[11px] leading-[1.7] tabular-nums sm:text-[12px] sm:leading-[1.8]",
                  highlighted
                    ? "font-medium text-[var(--brand)]"
                    : note
                      ? "text-muted-foreground/75"
                      : "text-muted-foreground/45",
                )}
                style={{ width: `calc(${gutterChars}ch + 0.75rem)` }}
              >
                {lineNumber}
              </span>
            );
            const code = (
              <div className="relative z-[1] whitespace-pre-wrap break-words pr-2.5 font-mono text-[12px] leading-[1.7] sm:pr-3 sm:text-[13px] sm:leading-[1.8]">
                {lineTokens.length > 0
                  ? lineTokens.map((token, tokenIndex) => (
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
            );

            if (!note) {
              return (
                <div
                  key={`${label}-${lineNumber}`}
                  ref={(node) => {
                    rowRefs.current[lineIndex] = node;
                  }}
                  className={sharedClass}
                >
                  {scan}
                  {gutter}
                  {code}
                </div>
              );
            }

            return (
              <button
                key={`${label}-${lineNumber}`}
                ref={(node) => {
                  rowRefs.current[lineIndex] = node;
                }}
                type="button"
                className={cn(
                  sharedClass,
                  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--brand)]",
                )}
                aria-pressed={highlighted}
                onClick={() => choose(note)}
              >
                {scan}
                {gutter}
                {code}
              </button>
            );
          })}
        </div>
      </div>
      {beats.length > 0 ? (
        <LineStory
          beats={beats}
          index={Math.min(index, beats.length - 1)}
          language={language}
          onChange={setIndex}
        />
      ) : null}
    </div>
  );
}

function LineStory({
  beats,
  index,
  language,
  onChange,
}: {
  beats: LineNote[];
  index: number;
  language: LanguageKey;
  onChange: (index: number) => void;
}) {
  const note = beats[index];
  if (!note) return null;
  const range = note.from === note.to ? `Line ${note.from}` : `Lines ${note.from}-${note.to}`;

  return (
    <div data-line-story className="shrink-0 border-t border-border bg-card">
      <div className="flex items-end gap-1 px-3 pt-1.5" role="group" aria-label="Explanation steps">
        {beats.map((beat, beatIndex) => {
          const current = beatIndex === index;
          const seen = beatIndex < index;
          const beatRange =
            beat.from === beat.to ? `line ${beat.from}` : `lines ${beat.from} to ${beat.to}`;
          return (
            <button
              key={`${beat.from}-${beat.to}-${beatIndex}`}
              type="button"
              aria-current={current ? "step" : undefined}
              aria-label={`Explanation ${beatIndex + 1} of ${beats.length}, ${beatRange}`}
              onClick={() => onChange(beatIndex)}
              className="group flex h-6 min-w-1 flex-1 items-end focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:h-4"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1 w-full rounded-full transition-[height,background-color] duration-300 ease-out",
                  current && "h-1.5 bg-[var(--brand)]",
                  seen && "bg-[var(--brand)]/50",
                  !current && !seen && "bg-border group-hover:bg-muted-foreground/45",
                )}
              />
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 px-3 pt-2">
        <p className="min-w-0 flex-1 font-mono text-[10.5px] text-muted-foreground">
          <span className="text-foreground">
            {index + 1}
            <span className="text-muted-foreground">{` of ${beats.length}`}</span>
          </span>
          <span className="ml-2 text-foreground/80">{range}</span>
        </p>
        <button
          type="button"
          onClick={() => onChange(index - 1)}
          disabled={index === 0}
          aria-label="Previous explanation"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] disabled:pointer-events-none disabled:opacity-35 sm:size-7"
        >
          <ChevronLeft className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onChange(index + 1)}
          disabled={index === beats.length - 1}
          aria-label="Next explanation"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] disabled:pointer-events-none disabled:opacity-35 sm:size-7"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
      <div key={`${note.from}-${note.to}-${note.note}`} className="line-story-in px-3 pt-1.5 pb-3">
        <p className="flex items-start gap-1.5 text-[13px] leading-5 text-foreground">
          <LanguageMark language={language} size="xs" className="mt-0.5" />
          <span>
            <InlineCode text={note.note} />
          </span>
        </p>
        {note.typescript ? (
          <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-5 text-muted-foreground">
            <LanguageMark language="typescript" size="xs" className="mt-0.5" />
            <span>
              <InlineCode text={note.typescript} />
            </span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
