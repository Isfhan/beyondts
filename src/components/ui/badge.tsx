import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-5 tracking-wide",
  {
    variants: {
      variant: {
        default: "border-transparent bg-muted text-muted-foreground",
        outline: "border-border-strong bg-transparent text-muted-foreground",
        brand: "border-[color:var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]",
        available: "border-[color:var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]",
        soon: "border-dashed border-border-strong bg-transparent text-muted-foreground",
        typescript: "border-[color:var(--ts-border)] bg-[var(--ts-soft)] text-[var(--ts)]",
        go: "border-[color:var(--go-border)] bg-[var(--go-soft)] text-[var(--go)]",
        rust: "border-[color:var(--rust-border)] bg-[var(--rust-soft)] text-[var(--rust)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
