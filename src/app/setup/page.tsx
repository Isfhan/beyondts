import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { CommandBlock } from "@/components/setup/command-block";
import { InlineCode } from "@/components/inline-code";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Local setup",
  description:
    "Install Node.js, Go and Rust, then compile and run the BeyondTS examples on your own computer.",
};

const anchors = [
  { href: "#node", label: "Node & TypeScript" },
  { href: "#go", label: "Go" },
  { href: "#rust", label: "Rust" },
  { href: "#project", label: "BeyondTS" },
];

export default function SetupPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[300px] opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="size-1 rounded-full bg-[var(--brand)]" aria-hidden="true" />
              Local setup
            </div>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.02]">
              Run the examples on your own machine.
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[16px] leading-7 text-muted-foreground">
              You can read every lesson without installing anything. When you want to run the
              examples, this is the short path from a terminal to TypeScript, Go and Rust.
            </p>
          </div>

          <nav aria-label="Setup sections" className="mt-7 flex flex-wrap gap-2">
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="rounded-full border border-border bg-card px-3.5 py-2 text-[11.5px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-soft)]/35 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" />
            <p className="text-[12.5px] leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">First, check what you have.</span> Open a
              terminal and run the version commands below. If a command is missing, install that
              tool and open a fresh terminal so your PATH updates.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          <SetupSection
            id="node"
            number="01"
            title="Node.js and TypeScript"
            description="Node runs the TypeScript examples and the BeyondTS app. Install the current LTS release from nodejs.org."
            link={{ href: "https://nodejs.org/en/download", label: "Download Node.js" }}
          >
            <CommandBlock command={"node --version\nnpm --version"} label="Verify" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              To run a standalone TypeScript file inside this project, use the installed
              <InlineCode text="`tsx`" /> runner:
            </p>
            <CommandBlock command={"npx tsx hello.ts"} label="Run TypeScript" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              Or compile it with TypeScript and run the emitted JavaScript:
            </p>
            <CommandBlock command={"npx tsc hello.ts --outDir dist\nnode dist/hello.js"} label="Compile + run" />
          </SetupSection>

          <SetupSection
            id="go"
            number="02"
            title="Go"
            description="Download the official installer for Windows, macOS or Linux, then verify that the go command is available."
            link={{ href: "https://go.dev/dl/", label: "Download Go" }}
          >
            <CommandBlock command={"go version"} label="Verify" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              From a folder containing main.go, create a module once and run the file:
            </p>
            <CommandBlock command={"go mod init example\ngo run main.go"} label="Run Go" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              Build a reusable executable. The Windows binary ends in .exe:
            </p>
            <CommandBlock command={"go build -o app main.go\n./app"} label="Build + run (macOS/Linux)" />
            <CommandBlock command={"go build -o app.exe main.go\n.\\app.exe"} label="Build + run (Windows)" />
          </SetupSection>

          <SetupSection
            id="rust"
            number="03"
            title="Rust"
            description="Install Rust with rustup. On Windows, install the MSVC C++ build tools first, or choose the GNU toolchain during rustup setup."
            link={{ href: "https://rustup.rs/", label: "Install with rustup" }}
          >
            <CommandBlock command={"rustc --version\ncargo --version"} label="Verify" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              macOS and Linux can install rustup from a terminal:
            </p>
            <CommandBlock
              command={"curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh"}
              label="Install (macOS/Linux)"
            />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              Compile a single file with rustc, then run the binary:
            </p>
            <CommandBlock command={"rustc main.rs\n./main"} label="Compile + run (macOS/Linux)" />
            <CommandBlock command={"rustc main.rs\n.\\main.exe"} label="Compile + run (Windows)" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              For a real project, Cargo manages dependencies, builds and tests:
            </p>
            <CommandBlock command={"cargo new hello\ncd hello\ncargo run"} label="Cargo project" />
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-[11px] leading-5 text-muted-foreground">
              <Terminal className="mt-0.5 size-3.5 shrink-0" />
              <span>
                BeyondTS can validate Rust examples through the official Rust Playground if your
                machine has no local linker. Installing MSVC Build Tools (or a GNU toolchain) lets
                you compile and run Rust locally.
              </span>
            </div>
          </SetupSection>

          <SetupSection
            id="project"
            number="04"
            title="Run BeyondTS"
            description="The project is a Next.js app. Install its dependencies, start the development server, and open the local URL."
          >
            <CommandBlock command={"npm install\nnpm run dev"} label="Start BeyondTS" />
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              The terminal prints a local address such as http://localhost:3000. Open it in your
              browser.
            </p>
            <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
              To type-check, lint, build and compile every lesson example:
            </p>
            <CommandBlock command={"npm run typecheck\nnpm run lint\nnpm run build\nnpm run validate:examples"} label="Verify the project" />
          </SetupSection>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-5">
          <p className="text-[13.5px] font-semibold">Official references</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[12px]">
            <OfficialLink href="https://www.typescriptlang.org/docs/" label="TypeScript handbook" />
            <OfficialLink href="https://go.dev/doc/" label="Go documentation" />
            <OfficialLink href="https://doc.rust-lang.org/book/" label="The Rust Book" />
          </div>
          <p className="mt-4 text-[11px] leading-5 text-muted-foreground">
            Commands may change as toolchains evolve. These links are the source of truth.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-border-strong bg-card/50 px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[13.5px] font-semibold">Want to ask an AI for help?</p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Copy a prompt that already explains your TypeScript background.
            </p>
          </div>
          <Link href="/prompts" className={buttonVariants({ size: "sm", variant: "outline", className: "shrink-0" })}>
            Open AI study prompts
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}

function SetupSection({
  id,
  number,
  title,
  description,
  link,
  children,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
  link?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="grid gap-5 sm:grid-cols-[64px_1fr] sm:gap-6">
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--brand)]">
          {number}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-[22px] font-semibold tracking-[-0.03em]">{title}</h2>
            {link ? <OfficialLink href={link.href} label={link.label} /> : null}
          </div>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-muted-foreground">
            {description}
          </p>
          <div className="mt-4">{children}</div>
        </div>
      </div>
    </section>
  );
}

function OfficialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--brand)] underline-offset-4 hover:underline"
    >
      {label}
      <ArrowUpRight className="size-3" />
    </a>
  );
}
