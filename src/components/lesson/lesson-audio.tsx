"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, Square } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "playing" | "paused";

const SECTION_IDS = ["typescript", "comparison", "differences", "remember"];
const BLOCK_SELECTOR = "h2, h3, p, li";
const MAX_CHUNK = 170;

function collectBlocks() {
  const seen = new Set<string>();
  const blocks: string[] = [];

  for (const id of SECTION_IDS) {
    const root = document.getElementById(id);
    if (!root) continue;

    for (const element of root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR)) {
      // Only read leaf blocks, otherwise a list item is read twice.
      if (element.querySelector(BLOCK_SELECTOR)) continue;
      if (element.closest("pre, code, [data-audio-skip]")) continue;
      if (element.closest("[aria-hidden='true']")) continue;

      const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
      if (text.length < 3 || seen.has(text)) continue;
      seen.add(text);
      blocks.push(text);
    }
  }

  return blocks;
}

function toChunks(blocks: string[]) {
  const speechText = blocks
    .map((block) => (/[.!?:;]$/.test(block) ? block : `${block}.`))
    .join(" ");
  const sentences =
    speechText.match(/.*?[.!?]["')\]]*(?=\s|$)|.+$/g) ?? [];
  const chunks: string[] = [];
  let current = "";

  const push = (sentence: string) => {
    if (!sentence) return;
    if (!current) {
      current = sentence;
      return;
    }
    if (current.length + 1 + sentence.length <= MAX_CHUNK) {
      current = `${current} ${sentence}`;
      return;
    }
    chunks.push(current);
    current = sentence;
  };

  for (const raw of sentences) {
    let sentence = raw.trim();
    if (!sentence) continue;

    // Very long sentences are split on a word boundary so the browser does not
    // cut them off halfway through.
    while (sentence.length > MAX_CHUNK) {
      const cut = sentence.lastIndexOf(" ", MAX_CHUNK);
      const at = cut > 40 ? cut : MAX_CHUNK;
      push(sentence.slice(0, at).trim());
      sentence = sentence.slice(at).trim();
    }

    push(sentence);
  }

  if (current) chunks.push(current);
  return chunks;
}

export function LessonAudio({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [unsupported, setUnsupported] = useState(false);
  const session = useRef(0);

  useEffect(() => {
    return () => {
      session.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);

  function stop() {
    session.current += 1;
    window.speechSynthesis?.cancel();
    setStatus("idle");
  }

  function start() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setUnsupported(true);
      return;
    }

    const synth = window.speechSynthesis;
    const chunks = toChunks([title, description, ...collectBlocks()]);
    if (!chunks.length) return;

    const voices = synth.getVoices();
    const voice =
      voices.find((item) => /^en[-_]/i.test(item.lang) && item.localService) ??
      voices.find((item) => /^en[-_]/i.test(item.lang));

    session.current += 1;
    const run = session.current;
    setUnsupported(false);
    setStatus("playing");

    chunks.forEach((text, index) => {
      const utterance = new SpeechSynthesisUtterance(text);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang ?? "en-US";
      utterance.rate = 0.98;
      utterance.pitch = 1;

      utterance.onend = () => {
        if (session.current !== run) return;
        if (index === chunks.length - 1) {
          setStatus("idle");
        }
      };

      utterance.onerror = (event) => {
        if (session.current !== run) return;
        if (event.error === "interrupted" || event.error === "canceled") return;
        setStatus("idle");
      };

      synth.speak(utterance);
    });
  }

  function toggle() {
    if (status === "idle") {
      start();
      return;
    }
    if (status === "playing") {
      window.speechSynthesis.pause();
      setStatus("paused");
      return;
    }
    window.speechSynthesis.resume();
    setStatus("playing");
  }

  const active = status !== "idle";

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        aria-label={
          status === "playing"
            ? "Pause reading this lesson"
            : status === "paused"
              ? "Resume reading this lesson"
              : "Listen to this lesson"
        }
        title={
          unsupported
            ? "Reading aloud is not available in this browser"
            : "Read this lesson aloud using your browser"
        }
        className={cn(
          "press inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors",
          active
            ? "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand-strong)]"
            : "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted",
        )}
      >
        {status === "playing" ? (
          <Pause className="size-3.5" aria-hidden="true" />
        ) : status === "paused" ? (
          <Play className="size-3.5" aria-hidden="true" />
        ) : (
          <Headphones className="size-3.5" aria-hidden="true" />
        )}
        {status === "playing" ? "Pause" : status === "paused" ? "Resume" : "Listen"}
        {status === "playing" ? (
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <span
                key={bar}
                className="audio-bar w-[2px] rounded-full bg-current"
                style={{ animationDelay: `${bar * 130}ms` }}
              />
            ))}
          </span>
        ) : null}
      </button>

      {unsupported ? (
        <span className="text-[11.5px] text-muted-foreground">
          Not available in this browser
        </span>
      ) : null}

      <span className="sr-only" role="status" aria-live="polite">
        {status === "playing"
          ? "Reading this lesson aloud"
          : status === "paused"
            ? "Reading paused"
            : ""}
      </span>

      {active ? (
        <button
          type="button"
          onClick={stop}
          aria-label="Stop reading this lesson"
          title="Stop"
          className="press grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
        >
          <Square className="size-2.5 fill-current" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
