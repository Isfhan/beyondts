import { CopyButton } from "@/components/copy-button";

export function CommandBlock({
  command,
  label,
}: {
  command: string;
  label?: string;
}) {
  return (
    <div className="mt-3 overflow-hidden rounded-[var(--radius-row)] border border-border bg-[var(--code-bg)]">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-[var(--code-header)] px-3 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {label ?? "Terminal"}
        </span>
        <CopyButton code={command} label="command" />
      </div>
      <div
        className="code-scroll overflow-x-auto px-3.5 py-3"
        tabIndex={0}
        role="group"
        aria-label={`${label ?? "Terminal"} command, scrollable`}
      >
        <code className="whitespace-pre font-mono text-[12px] leading-6 text-foreground">
          {command}
        </code>
      </div>
    </div>
  );
}
