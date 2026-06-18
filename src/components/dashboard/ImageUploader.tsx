"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";

export default function ImageUploader() {
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const uploadFiles = async (files: FileList) => {
    setStatus("uploading");
    const filesArray = Array.from(files);
    const total = filesArray.length;
    let completed = 0;
    let failed = 0;

    for (let i = 0; i < total; i++) {
      const file = filesArray[i];
      setMessage(`Uploading file ${i + 1} of ${total}: "${file.name}"...`);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/assets", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Upload failed");
        }

        completed++;
      } catch (err: any) {
        console.error(`Error uploading ${file.name}:`, err);
        failed++;
      }
    }

    if (failed === 0) {
      setStatus("success");
      setMessage(`Successfully uploaded all ${total} ${total === 1 ? "file" : "files"} directly to Immich!`);
    } else if (completed > 0) {
      setStatus("success");
      setMessage(`Uploaded ${completed} of ${total} ${total === 1 ? "file" : "files"} successfully (${failed} failed).`);
    } else {
      setStatus("error");
      setMessage(`Failed to upload all ${total} ${total === 1 ? "file" : "files"} to Immich.`);
    }

    // Invalidate queries to update library stats, dashboard counters, recent items, and photos list
    queryClient.invalidateQueries({ queryKey: ["stats"] });
    queryClient.invalidateQueries({ queryKey: ["albums"] });
    queryClient.invalidateQueries({ queryKey: ["search"] });
    queryClient.invalidateQueries({ queryKey: ["photos"] });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      uploadFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      uploadFiles(e.target.files);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="border-zinc-800 bg-zinc-950/40 backdrop-blur-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-md font-bold text-white flex items-center gap-2">
          <Upload className="size-5 text-indigo-400" />
          <span>Upload to Immich</span>
        </CardTitle>
        <CardDescription className="text-zinc-500">
          Upload photos directly to your Immich server library from here
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-colors min-h-[160px] ${
            dragActive
              ? "border-indigo-500 bg-indigo-500/5"
              : "border-zinc-800 hover:border-zinc-700 bg-zinc-900/10"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*,video/*"
            onChange={handleChange}
            disabled={status === "uploading"}
            multiple
          />

          {status === "uploading" ? (
            <div className="flex flex-col items-center gap-3 animate-in fade-in duration-200">
              <Loader2 className="size-8 text-indigo-500 animate-spin" />
              <p className="text-sm font-semibold text-zinc-300">{message}</p>
            </div>
          ) : status === "success" ? (
            <div className="flex flex-col items-center gap-3 animate-in zoom-in-95 duration-200">
              <CheckCircle className="size-8 text-emerald-500" />
              <p className="text-sm font-semibold text-emerald-400">{message}</p>
              <Button
                size="sm"
                onClick={() => setStatus("idle")}
                className="mt-1 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-xs text-white cursor-pointer rounded-lg"
              >
                Upload more files
              </Button>
            </div>
          ) : status === "error" ? (
            <div className="flex flex-col items-center gap-3 animate-in zoom-in-95 duration-200">
              <AlertCircle className="size-8 text-rose-500" />
              <p className="text-sm font-semibold text-rose-400">{message}</p>
              <Button
                size="sm"
                onClick={() => setStatus("idle")}
                className="mt-1 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-xs text-white cursor-pointer rounded-lg"
              >
                Try again
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload className="size-8 text-zinc-600 mb-1" />
              <p className="text-sm text-zinc-300 font-semibold">
                Drag and drop your photos here, or{" "}
                <button
                  type="button"
                  onClick={onButtonClick}
                  className="text-indigo-400 hover:text-indigo-300 font-bold hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  browse files
                </button>
              </p>
              <p className="text-xs text-zinc-500">Supports JPG, PNG, WEBP, MP4 files</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
