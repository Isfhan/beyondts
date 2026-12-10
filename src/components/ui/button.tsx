import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.14)] hover:bg-primary/88 hover:shadow-[0_6px_18px_-8px_rgb(0_0_0/0.35)]",
        brand:
          "bg-[var(--brand)] text-white shadow-[0_6px_18px_-10px_color-mix(in_oklab,var(--brand)_70%,transparent)] hover:bg-[var(--brand-strong)] hover:shadow-[0_10px_26px_-10px_color-mix(in_oklab,var(--brand)_75%,transparent)]",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:border-foreground/30 hover:bg-muted",
        secondary: "bg-muted text-foreground hover:bg-muted-strong",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "h-auto rounded-none px-0 text-[var(--brand)] underline-slide",
      },
      size: {
        sm: "h-10 px-4 text-[14px]",
        default: "h-10 px-5",
        lg: "h-12 px-6 text-[16px]",
        icon: "size-10",
        "icon-sm": "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonStyles> & {
  className?: string;
};

/**
 * Returns the button classes with tailwind-merge applied, so a caller's
 * `className` can reliably override display, width and spacing utilities.
 */
export function buttonVariants({ className, ...props }: ButtonVariantProps = {}) {
  return cn(buttonStyles(props), className);
}

export function Button({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonStyles>) {
  return <button className={buttonVariants({ variant, size, className })} {...props} />;
}
