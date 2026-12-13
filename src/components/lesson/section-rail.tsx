"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const LESSON_SECTIONS = [
  { id: "typescript", label: "TypeScript first" },
  { id: "comparison", label: "Side by side" },
  { id: "differences", label: "The differences" },
  { id: "remember", label: "Remember this" },
  { id: "exercise", label: "Practice" },
  { id: "quiz", label: "Check yourself" },
] as const;

/**
 * A sticky strip of the lesson's own sections. It follows the reader down the
 * page so a long lesson never feels like one long scroll.
 */
export function SectionRail() {
  const [active, setActive] = useState<string>(LESSON_SECTIONS[0].id as string);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = 160;
      let current: string = LESSON_SECTIONS[0].id;

      for (const section of LESSON_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top - marker <= 0) current = section.id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label="Lesson sections" className="flex items-center gap-2">
      <span className="hidden shrink-0 text-[12px] text-muted-foreground sm:inline">
        In this lesson
      </span>
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto py-0.5 [-ms-overflow-style:none] [mask-image:linear-gradient(to_right,black_82%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[mask-image:none]">
        {LESSON_SECTIONS.map((section) => {
          const isActive = section.id === active;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "press shrink-0 rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 min-h-9 sm:min-h-0 sm:py-1.5",
                isActive
                  ? "bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
