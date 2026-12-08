"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { AlertCircle, CheckCircle2, Download, ShieldCheck, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  downloadProfileBackup,
  parseProfileBackup,
  restoreProfileBackup,
} from "@/lib/profile-storage";

export function ProfileBackup() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  function handleDownload() {
    try {
      downloadProfileBackup();
      setNotice({ tone: "success", text: "Profile downloaded. Keep the file somewhere safe." });
    } catch {
      setNotice({ tone: "error", text: "Could not create the profile file in this browser." });
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setBusy(true);
    setNotice(null);
    try {
      const backup = parseProfileBackup(await file.text());
      const confirmed = window.confirm(
        "Import this profile? It will replace the progress saved in this browser.",
      );
      if (!confirmed) {
        setBusy(false);
        return;
      }
      restoreProfileBackup(backup);
      window.location.reload();
    } catch (error) {
      setBusy(false);
      setNotice({
        tone: "error",
        text: error instanceof Error ? error.message : "The profile could not be imported.",
      });
    }
  }

  return (
    <div className="mt-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="size-3.5 text-[var(--brand)]" />
        <p className="text-[13px] font-semibold">Your profile</p>
      </div>
      <p className="mt-1.5 text-[12px] leading-5 text-muted-foreground">
        Progress is saved in this browser only. Download a profile file to continue on another
        device, or import one to restore your progress.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleDownload}>
          <Download className="size-3.5" />
          Download
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={busy}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="size-3.5" />
          {busy ? "Importing…" : "Upload"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Choose a BeyondTS profile file"
          onChange={(event) => void handleFileChange(event)}
        />
      </div>

      {notice ? (
        <p
          role={notice.tone === "error" ? "alert" : "status"}
          className={
            notice.tone === "error"
              ? "mt-3 flex items-start gap-2 text-[12px] leading-5 text-red-600 dark:text-red-400"
              : "mt-3 flex items-start gap-2 text-[12px] leading-5 text-emerald-700 dark:text-emerald-400"
          }
        >
          {notice.tone === "error" ? (
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
          )}
          <span>{notice.text}</span>
        </p>
      ) : null}
    </div>
  );
}
