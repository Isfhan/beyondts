import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Terminal } from "lucide-react";
import { CommandBlock } from "@/components/setup/command-block";
import { SetupRail } from "@/components/setup/setup-rail";
import { LanguageMark } from "@/components/language-mark";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Language } from "@/content/lessons/types";

export const metadata: Metadata = {
  title: "Local setup",
  description:
    "Install Bun, Go, and Rust. Then run the BeyondTS examples on your computer.",
};

const tools: { language: Language; label: string; command: string }[] = [
  { language: "typescript", label: "TypeScript", command: "bun --version" },
  { language: "go", label: "Go", command: "go version" },
  { language: "rust", label: "Rust", command: "rustc --version" },
];

const stepAccents = [
  { solid: "var(--logo-ts)", ink: "#ffffff" },
  { solid: "var(--logo-go)", ink: "#042a33" },
  { solid: "var(--logo-rust)", ink: "#ffffff" },
  { solid: "var(--foreground)", ink: "var(--background)" },
] as const;

type Step = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  link?: { href: string; label: string };
  blocks: { label: string; command: string; check?: boolean; wide?: boolean }[];
  note?: string;
};

const steps: Step[] = [
  {
    id: "bun",
    number: "01",
    title: "Bun and TypeScript",
    short: "Bun & TypeScript",
    description: "Bun runs TypeScript files and manages the BeyondTS packages.",
    link: { href: "https://bun.sh/docs/installation", label: "Install Bun" },
    blocks: [
      { label: "Check", command: "bun --version", check: true },
      { label: "Run a TypeScript file", command: "bun hello.ts" },
      {
        label: "Compile, then run",
        command: "bunx tsc hello.ts --outDir dist\nbun dist/hello.js",
      },
    ],
  },
  {
    id: "go",
    number: "02",
    title: "Go",
    short: "Go",
    description:
      "Download the Go installer for Windows, macOS or Linux, then check the go command.",
    link: { href: "https://go.dev/dl/", label: "Download Go" },
    blocks: [
      { label: "Check", command: "go version", check: true },
      { label: "Create a module and run", command: "go mod init example\ngo run main.go", wide: true },
      { label: "Build + run · macOS / Linux", command: "go build -o app main.go\n./app" },
      { label: "Build + run · Windows", command: "go build -o app.exe main.go\n.\\app.exe" },
    ],
  },
  {
    id: "rust",
    number: "03",
    title: "Rust",
    short: "Rust",
    description:
      "Install Rust with rustup. On Windows, install the MSVC C++ build tools first, or choose the GNU toolchain during setup.",
    link: { href: "https://rustup.rs/", label: "Install with rustup" },
    blocks: [
      { label: "Check", command: "rustc --version\ncargo --version", check: true },
      {
        label: "Install · macOS / Linux",
        command: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
        wide: true,
      },
      { label: "Compile + run · macOS / Linux", command: "rustc main.rs\n./main" },
      { label: "Compile + run · Windows", command: "rustc main.rs\n.\\main.exe" },
      { label: "Cargo project", command: "cargo new hello\ncd hello\ncargo run", wide: true },
    ],
    note: "Without a local linker, BeyondTS can check Rust examples on the official Rust Playground. Install MSVC Build Tools or the GNU toolchain to run Rust on your computer.",
  },
  {
    id: "project",
    number: "04",
    title: "Run BeyondTS",
    short: "BeyondTS",
    description:
      "Install the packages and start the development server. It prints a local address, such as http://localhost:3000.",
    blocks: [
      { label: "Install and start", command: "bun install\nbun run dev" },
      {
        label: "Check everything",
        command:
          "bun run typecheck\nbun run lint\nbun run build\nbun run validate:examples",
      },
    ],
  },
];

export default function SetupPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border hero-wash">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[300px] opacity-40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
            <div className="reveal">
              <p className="kicker">Local setup</p>
              <h1 className="display mt-4 text-[2.9rem] sm:text-[3.7rem] lg:text-[3.9rem]">
                Run the examples on{" "}
                <span className="text-[var(--brand)]">your own machine</span>.
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[16px] leading-7 text-muted-foreground">
                You can read every lesson without installing anything. To run the
                examples, install three tools, then start the project.
              </p>

              <nav aria-label="Setup steps" className="mt-7 flex flex-wrap gap-2 lg:hidden">
                {steps.map((step) => (
                  <a
                    key={step.id}
                    href={`#${step.id}`}
                    className="press rounded-full border border-border bg-card px-3.5 py-2 text-[12px] font-medium text-muted-foreground hover:border-border-strong hover:text-foreground"
                  >
                    {step.short}
                  </a>
                ))}
              </nav>
            </div>

            <div className="reveal reveal-delay-1">
              <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-[var(--inverse)] text-[var(--inverse-foreground)] shadow-[8px_8px_0_var(--logo-ts)]">
                <div className="language-line h-1" />
                <div className="flex h-11 items-center justify-between border-b border-[var(--inverse-border)] px-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-[var(--logo-ts)]" />
                    <span className="size-2 rounded-full bg-[var(--logo-go)]" />
                    <span className="size-2 rounded-full bg-[var(--logo-rust)]" />
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
                    Check what you have
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--inverse-muted)]">Terminal</span>
                </div>

                <div className="divide-y divide-[var(--inverse-border)]">
                  {tools.map((tool) => (
                    <div key={tool.language} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3.5">
                      <LanguageMark language={tool.language} size="sm" />
                      <span className="text-[13.5px] font-medium">{tool.label}</span>
                      <code className="ml-auto font-mono text-[12.5px] text-[var(--inverse-foreground)]/80">
                        <span className="mr-2 select-none text-[var(--inverse-muted)]" aria-hidden="true">
                          $
                        </span>
                        {tool.command}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[var(--inverse-border)] px-4 py-3 text-[12px] leading-5 text-[var(--inverse-muted)]">
                  Each command prints a version number. If it says the command is not
                  found, install that tool, then open a new terminal.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <SetupRail
                steps={steps.map(({ id, number, short }) => ({ id, number, label: short }))}
              />
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            {steps.map((step, index) => {
              const accent = stepAccents[index % stepAccents.length];

              return (
                <Reveal
                  as="section"
                  key={step.id}
                  id={step.id}
                  className="panel relative scroll-mt-24 overflow-hidden p-5 pt-6 sm:p-6 sm:pt-7"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: accent.solid }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-[7px] font-display text-[13px] font-semibold tracking-[-0.02em]"
                        style={{ backgroundColor: accent.solid, color: accent.ink }}
                        aria-hidden="true"
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-[22px] font-semibold tracking-[-0.03em] sm:text-[25px]">
                          {step.title}
                        </h2>
                        <p className="mt-1.5 max-w-xl text-[13.5px] leading-6 text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    {step.link ? (
                      <a
                        href={step.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonVariants({
                          size: "sm",
                          variant: "outline",
                          className: "shrink-0",
                        })}
                      >
                        {step.link.label}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    ) : null}
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {step.blocks.map((block) => (
                      <CommandBlock
                        key={block.label}
                        command={block.command}
                        label={block.label}
                        check={block.check}
                        className={cn((block.check || block.wide) && "sm:col-span-2")}
                      />
                    ))}
                  </div>

                  {step.note ? (
                    <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-5 text-muted-foreground">
                      <Terminal className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      <span>{step.note}</span>
                    </p>
                  ) : null}
                </Reveal>
              );
            })}

            <Reveal className="panel p-5">
              <p className="text-[13.5px] font-semibold">Official references</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[12px]">
                <OfficialLink href="https://www.typescriptlang.org/docs/" label="TypeScript handbook" />
                <OfficialLink href="https://go.dev/doc/" label="Go documentation" />
                <OfficialLink href="https://doc.rust-lang.org/book/" label="The Rust Book" />
              </div>
              <p className="mt-4 text-[11px] leading-5 text-muted-foreground">
                Tools can change. Use these official docs for the latest instructions.
              </p>
            </Reveal>

            <Reveal className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/50 px-5 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[13.5px] font-semibold">Want to ask an AI for help?</p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  Copy a prompt that already explains your TypeScript background.
                </p>
              </div>
              <Link
                href="/prompts"
                className={buttonVariants({ size: "sm", variant: "outline", className: "shrink-0" })}
              >
                Open AI study prompts
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}

function OfficialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--brand)]"
    >
      <span className="underline-slide">{label}</span>
      <ArrowUpRight className="size-3" />
    </a>
  );
}
