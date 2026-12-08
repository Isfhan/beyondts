"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { availableLessons } from "@/content/catalog";
import { useProgress } from "@/components/progress-provider";
import { buttonVariants } from "@/components/ui/button";

export function ContinueLearningButton({ className }: { className?: string }) {
  const { completed, hydrated } = useProgress();
  const nextLesson =
    hydrated
      ? (availableLessons.find((lesson) => !completed.includes(lesson.slug)) ?? availableLessons[0])
      : availableLessons[0];

  return (
    <Link
      href={nextLesson ? `/lessons/${nextLesson.slug}` : "/course"}
      className={buttonVariants({ size: "lg", className })}
    >
      {hydrated && completed.length > 0 ? "Continue learning" : "Start learning"}
      <ArrowRight className="size-4" />
    </Link>
  );
}
