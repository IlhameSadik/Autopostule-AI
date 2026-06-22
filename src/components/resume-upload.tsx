"use client";

import type { ChangeEvent } from "react";
import { useState } from "react";
import type { ResumeAnalysis } from "@/lib/api";

type ResumeUploadResponse = {
  filename: string;
  message: string;
  analysis: ResumeAnalysis;
};

type UploadState = {
  fileName: string;
  message: string;
  status: "idle" | "uploading" | "ready" | "error";
};

type ResumeUploadProps = {
  onAnalyzed: (analysis: ResumeAnalysis) => void;
};

export function ResumeUpload({ onAnalyzed }: ResumeUploadProps) {
  const [upload, setUpload] = useState<UploadState>({
    fileName: "candidate_resume.pdf",
    message: "Upload your CV to start AI analysis.",
    status: "idle",
  });

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    // ✅ validation PDF
    if (file.type !== "application/pdf") {
      setUpload({
        fileName: file.name,
        message: "Please upload a valid PDF file.",
        status: "error",
      });
      return;
    }

    setUpload({
      fileName: file.name,
      message: "Uploading CV to AI pipeline (n8n)...",
      status: "uploading",
    });

    const formData = new FormData();
    formData.append("file", file);

    const N8N_WEBHOOK_URL =
      process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ??
      "https://nezhapp.app.n8n.cloud/webhook-test/resume-upload";

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Webhook request failed");
      }

      const result = (await response.json()) as ResumeUploadResponse;

      setUpload({
        fileName: result.filename,
        message: result.message,
        status: "ready",
      });

      // ✅ send analysis to parent component
      onAnalyzed(result.analysis);
    } catch (error) {
      console.error(error);

      setUpload({
        fileName: file.name,
        message:
          "n8n not reachable. Check webhook URL or workflow execution.",
        status: "error",
      });
    }
  }

  const statusLabel =
    upload.status === "uploading"
      ? "Analyzing..."
      : upload.status === "error"
      ? "Error"
      : "Ready";

  return (
    <div className="mt-4 rounded-[28px] border border-dashed border-sky-300 bg-sky-500/5 p-6 dark:border-sky-500/30 dark:bg-sky-500/10">
      
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">
            {upload.fileName}
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {upload.message}
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-sky-500">
          Upload CV
          <input
            type="file"
            accept="application/pdf"
            className="sr-only"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {/* Progress bar */}
      <div className="mt-5 h-3 rounded-full bg-slate-200/80 dark:bg-slate-800">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
          style={{
            width:
              upload.status === "uploading"
                ? "60%"
                : upload.status === "error"
                ? "20%"
                : "100%",
          }}
        />
      </div>

      {/* Status */}
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
        {statusLabel}
      </p>
    </div>
  );
}