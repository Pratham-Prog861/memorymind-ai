"use client";

import { useState } from "react";
import { verifyConnectionAction, ConnectionStatus } from "@/actions/settings.action";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, XCircle, Activity, Loader2 } from "lucide-react";

interface SettingsClientProps {
  currentSettings: {
    immichApiUrl: string;
    immichApiKey: string;
    geminiApiKey: string;
    isConfigured: boolean;
  };
}

export default function SettingsClient({ currentSettings }: SettingsClientProps) {
  const [checking, setChecking] = useState(false);
  const [status, setStatus] = useState<ConnectionStatus | null>(null);

  const handleVerify = async () => {
    setChecking(true);
    setStatus(null);
    try {
      const result = await verifyConnectionAction();
      setStatus(result);
    } catch (e) {
      console.error(e);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Configuration status card */}
      <Card className="border-zinc-800 bg-zinc-950/45 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-sm font-bold text-white uppercase tracking-wider">
            API Environment Configurations
          </CardTitle>
          <CardDescription className="text-zinc-500">
            Read-only configuration loaded from your local server environment variables
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm">
          {/* Immich URL */}
          <div className="flex justify-between items-center py-2.5 border-b border-zinc-900">
            <span className="font-semibold text-zinc-400">Immich API URL</span>
            <code className="text-zinc-300 bg-zinc-900/40 px-2 py-0.5 rounded border border-zinc-850 text-xs">
              {currentSettings.immichApiUrl}
            </code>
          </div>

          {/* Immich Key */}
          <div className="flex justify-between items-center py-2.5 border-b border-zinc-900">
            <span className="font-semibold text-zinc-400">Immich API Key</span>
            <span className="text-xs text-zinc-500 font-mono">
              {currentSettings.immichApiKey}
            </span>
          </div>

          {/* Gemini Key */}
          <div className="flex justify-between items-center py-2.5">
            <span className="font-semibold text-zinc-400">Gemini API Key</span>
            <span className="text-xs text-zinc-500 font-mono">
              {currentSettings.geminiApiKey}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Connectivity check card */}
      <Card className="border-zinc-800 bg-zinc-950/45 backdrop-blur-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="size-4 text-indigo-400" />
              <span>Connectivity Diagnostics</span>
            </CardTitle>
            <CardDescription className="text-zinc-500">
              Run diagnostic pings to verify healthy API integration status
            </CardDescription>
          </div>
          <Button
            onClick={handleVerify}
            disabled={checking}
            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-200 text-xs font-semibold py-1.5 px-3.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
          >
            {checking ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>Checking...</span>
              </>
            ) : (
              <span>Verify Connections</span>
            )}
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {status ? (
            <div className="flex flex-col gap-3 animate-in fade-in duration-200">
              {/* Immich diagnostics */}
              <div className="flex items-start justify-between p-3 rounded-lg border border-zinc-900 bg-zinc-900/20 text-xs">
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-zinc-200">Immich API Link</span>
                  {status.immich ? (
                    <span className="text-zinc-500">Connection established and authenticated.</span>
                  ) : (
                    <span className="text-rose-400">{status.immichError}</span>
                  )}
                </div>
                {status.immich ? (
                  <CheckCircle2 className="size-5 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="size-5 text-rose-500 shrink-0 mt-0.5" />
                )}
              </div>

              {/* Gemini diagnostics */}
              <div className="flex items-start justify-between p-3 rounded-lg border border-zinc-900 bg-zinc-900/20 text-xs">
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-zinc-200">Gemini 2.5 Flash API</span>
                  {status.gemini ? (
                    <span className="text-zinc-500">Prompt pipeline responding normally.</span>
                  ) : (
                    <span className="text-rose-400">{status.geminiError}</span>
                  )}
                </div>
                {status.gemini ? (
                  <CheckCircle2 className="size-5 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="size-5 text-rose-500 shrink-0 mt-0.5" />
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-zinc-500 border border-dashed border-zinc-800 rounded-lg bg-zinc-950/20">
              {checking ? "Testing connection endpoints..." : "Click 'Verify Connections' to run diagnostics."}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
