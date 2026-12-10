import { CheckCircle2 } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

export function CommandBlock({
  command,
  label,
  className,
  check = false,
}: {
  command: string;
  label?: string;
  className?: string;
  /** Marks the command that tells you whether the tool is installed. */
  check?: boolean;
}) {
  const name = label ?? "Terminal";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-row)] border bg-[var(--code-bg)]",
        check ? "border-[var(--brand-border)]" : "border-border",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b px-3 py-1",
          check
            ? "border-[var(--brand-border)] bg-[var(--brand-soft)]/50"
            : "border-border bg-[var(--code-header)]",
        )}
      >
        <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
          {check ? (
            <CheckCircle2 className="size-3.5 text-[var(--brand)]" aria-hidden="true" />
          ) : null}
          {name}
        </span>
        <CopyButton code={command} label="command" className="size-8" />
      </div>
      <div
        className="code-scroll overflow-x-auto px-3.5 py-3"
        tabIndex={0}
        role="group"
        aria-label={`${name} command, scrollable`}
      >
        <code className="whitespace-pre-wrap break-words font-mono text-[12px] leading-6 text-foreground">
          {command}
        </code>
      </div>
    </div>
  );
}
