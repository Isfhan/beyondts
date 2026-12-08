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
    <footer className="mt-24 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              You know TypeScript. Now learn Go and Rust by seeing the same idea through three
              languages, not three separate courses.
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Built for developers, not classrooms
            </p>
          </div>

          <FooterColumn title="Learn" links={learnLinks} />
          <FooterColumn title="About" links={aboutLinks} />
          <FooterColumn title="Reference" links={referenceLinks} external />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BeyondTS. Learn by comparison.</p>
          <p className="max-w-lg text-muted-foreground">
            Not affiliated with Microsoft, the Go team, or the Rust Foundation. Language names and
            marks belong to their respective owners.
          </p>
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
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) =>
          external ? (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[14.5px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight className="size-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ) : (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[14.5px] text-muted-foreground transition-colors hover:text-foreground"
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
