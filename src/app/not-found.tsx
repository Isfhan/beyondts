import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { availableLessons } from "@/content/catalog";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--brand)]">
          404 · Not found
        </p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          This part of the path is still being built.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[16px] leading-7 text-muted-foreground">
          The page does not exist, or the lesson is not ready yet.{" "}
          {availableLessons.length} complete lessons are available now, and the rest of the
          curriculum is on the way.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/lessons/why-go-and-rust"
            className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
          >
            Start lesson 01
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/course"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "w-full sm:w-auto",
            })}
          >
            <Compass className="size-4" />
            View the curriculum
          </Link>
        </div>
      </div>
    </main>
  );
}
