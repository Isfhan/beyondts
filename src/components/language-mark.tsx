import { LanguageLogo } from "@/components/language-logo";
import { languageMeta, type LanguageKey } from "@/lib/languages";
import { cn } from "@/lib/utils";

const sizes = {
  xs: "size-5 rounded-[4px]",
  sm: "size-6 rounded-[5px]",
  md: "size-7 rounded-md",
  lg: "size-9 rounded-lg",
};

export function LanguageMark({
  language,
  size = "md",
  tone = "soft",
  className,
}: {
  language: LanguageKey;
  size?: keyof typeof sizes;
  tone?: "soft" | "onColor";
  className?: string;
}) {
  const meta = languageMeta[language];
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center border",
        sizes[size],
        className,
      )}
      style={
        tone === "onColor"
          ? {
              color: `var(${meta.cssVar})`,
              backgroundColor: "rgb(255 255 255 / 0.94)",
              borderColor: "transparent",
            }
          : {
              color: `var(${meta.cssVar})`,
              backgroundColor: `var(${meta.softVar})`,
              borderColor: `var(${meta.cssVar}-border)`,
            }
      }
      aria-hidden="true"
    >
      <LanguageLogo
        language={language}
        className={language === "go" ? "w-[86%]" : "w-[76%]"}
      />
    </span>
  );
}
