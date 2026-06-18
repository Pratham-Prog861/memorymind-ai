import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

export interface OrganizeSummaryItem {
  category: string;
  albumId: string;
  addedCount: number;
  isNew: boolean;
}

export function useOrganizer() {
  const [status, setStatus] = useState<"idle" | "running" | "success" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [summary, setSummary] = useState<OrganizeSummaryItem[] | null>(null);
  const queryClient = useQueryClient();

  const startOrganizing = async () => {
    setStatus("running");
    setProgress(0);
    setMessage("Initializing screenshot scanning...");
    setSummary(null);

    try {
      const response = await fetch("/api/organize", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to start organization process. Please check settings.");
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("Failed to establish stream reader.");
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          
          if (trimmed.startsWith("data: ")) {
            try {
              const data = JSON.parse(trimmed.slice(6));
              
              if (data.step === "done") {
                setProgress(100);
                setMessage(data.message || "Screenshots organized successfully!");
                setSummary(data.summary || []);
                setStatus("success");
              } else {
                setProgress(data.progress || 0);
                setMessage(data.message || "");
              }
            } catch (e) {
              console.error("Error parsing progress stream chunk:", trimmed, e);
            }
          }
        }
      }

      // Invalidate queries so that dashboard stats and albums reload
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      queryClient.invalidateQueries({ queryKey: ["albums"] });
    } catch (err: any) {
      console.error("Error in organization hook:", err);
      setStatus("error");
      setMessage(err.message || "An unexpected error occurred during organization.");
    }
  };

  const reset = () => {
    setStatus("idle");
    setProgress(0);
    setMessage("");
    setSummary(null);
  };

  return {
    status,
    progress,
    message,
    summary,
    startOrganizing,
    reset,
  };
}
