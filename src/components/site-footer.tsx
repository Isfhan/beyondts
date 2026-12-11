import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";

const learnLinks = [
  { href: "/course", label: "Full curriculum" },
  { href: "/dashboard", label: "Your progress" },
  { href: "/lessons/why-go-and-rust", label: "Start with lesson 01" },
  { href: "/setup", label: "Local setup" },
  { href: "/prompts", label: "AI study prompts" },
];

const aboutLinks = [
  { href: "/about", label: "Why BeyondTS" },
  { href: "/about#method", label: "Teaching method" },
  { href: "/about#accuracy", label: "Code accuracy" },
];

const referenceLinks = [
  { href: "https://www.typescriptlang.org/docs/", label: "TypeScript docs" },
  { href: "https://go.dev/doc/", label: "Go documentation" },
  { href: "https://doc.rust-lang.org/book/", label: "The Rust Book" },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-[var(--inverse)] text-[var(--inverse-foreground)]">
      <div className="language-line h-1" />

      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Logo inverse />
            <p className="display mt-10 text-[3.1rem] leading-[0.92] sm:text-[4.3rem]">
              Learn by
              <span className="block w-fit bg-[linear-gradient(90deg,var(--logo-ts),var(--logo-go),var(--logo-rust))] bg-clip-text text-transparent">
                comparison.
              </span>
            </p>
            <p className="mt-5 max-w-sm text-[14px] leading-6 text-[var(--inverse-muted)]">
              You know TypeScript. Now learn Go and Rust by seeing the same idea
              through three languages, not three separate courses.
            </p>
            <p className="mt-6 font-mono text-[10.5px] text-[var(--inverse-muted)]">
              Built for developers, not classrooms.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterColumn title="Learn" links={learnLinks} />
            <FooterColumn title="About" links={aboutLinks} />
            <FooterColumn title="Reference" links={referenceLinks} external />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--inverse-border)] pt-6 font-mono text-[10.5px] text-[var(--inverse-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BeyondTS. Learn by comparison.</p>
          <p>34 lessons / 102 checked examples</p>
          <p>Progress is stored in this browser only.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  external = false,
}: {
  title: string;
  links: { href: string; label: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h2 className="font-mono text-[10.5px] font-medium text-[var(--inverse-muted)]">
        {title}
      </h2>
      <ul className="mt-4 space-y-1 sm:space-y-2.5">
        {links.map((link) =>
          external ? (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 py-1 text-[14px] text-[var(--inverse-foreground)]/85 transition-colors hover:text-[var(--inverse-foreground)] sm:py-0"
              >
                <span className="underline-slide">{link.label}</span>
                <ArrowUpRight className="size-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ) : (
            <li key={link.href}>
              <Link
                href={link.href}
                className="underline-slide inline-block py-1 text-[14px] text-[var(--inverse-foreground)]/85 transition-colors hover:text-[var(--inverse-foreground)] sm:py-0"
              >
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
