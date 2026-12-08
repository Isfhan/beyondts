import type { ReactNode } from "react";

/**
 * Renders backtick-delimited fragments in lesson copy as inline code.
 */
export function InlineCode({ text }: { text: string }): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className="min-w-0 [overflow-wrap:anywhere]">
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={`${part}-${index}`}
              className="break-words rounded-[4px] border border-border/80 bg-muted px-1 py-px font-mono text-[0.87em] font-normal text-foreground [overflow-wrap:anywhere]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </span>
  );
}
