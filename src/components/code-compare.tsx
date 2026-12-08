import type { Comparison } from "@/content/lessons/types";
import { highlightCode, highlightLines } from "@/lib/highlight";
import { languageOrder } from "@/lib/languages";
import { CodeComparison, type CodePanelData } from "@/components/code-comparison";

export async function CodeCompare({
  comparison,
  className,
  showComments = true,
  fullWidth = false,
}: {
  comparison: Comparison;
  className?: string;
  showComments?: boolean;
  fullWidth?: boolean;
}) {
  const highlighted = await Promise.all(
    languageOrder.map(async (language) => {
      const sample = comparison.code[language];
      const [html, tokens] = await Promise.all([
        highlightCode(sample.code, language),
        highlightLines(sample.code, language),
      ]);
      return {
        language,
        html,
        tokens,
        source: sample.code,
        output: sample.output,
        filename: sample.filename,
        lineNotes: sample.lineNotes ?? [],
      } satisfies CodePanelData;
    }),
  );

  return (
    <div className={className}>
      <CodeComparison
        panels={highlighted}
        showComments={showComments}
        fullWidth={fullWidth}
      />
    </div>
  );
}
