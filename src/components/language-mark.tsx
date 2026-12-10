import { languageMeta, type LanguageKey } from "@/lib/languages";
import { cn } from "@/lib/utils";

const sizes = {
  xs: "h-4 min-w-4 rounded px-0.5 text-[9px]",
  sm: "size-6 rounded-[5px] text-[10px]",
  md: "size-7 rounded-md text-[11px]",
  lg: "size-9 rounded-lg text-[13px]",
};

export function LanguageMark({
  language,
  size = "md",
  className,
}: {
  language: LanguageKey;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const meta = languageMeta[language];
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center border font-mono font-bold leading-none tracking-[-0.04em]",
        sizes[size],
        className,
      )}
      style={{
        color: `var(${meta.cssVar})`,
        backgroundColor: `var(${meta.softVar})`,
        borderColor: `var(${meta.cssVar}-border)`,
      }}
      aria-hidden="true"
    >
      {meta.mark}
    </span>
  );
}
