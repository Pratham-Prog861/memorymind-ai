import { getEnv } from "@/lib/env";
import SettingsClient from "./SettingsClient";
import { Settings, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const envResult = getEnv();
  
  const config = envResult.success
    ? envResult.data
    : { IMMICH_API_URL: "http://localhost:2283", IMMICH_API_KEY: "", GEMINI_API_KEY: "" };

  // Helper to mask sensitive keys for display
  const maskKey = (key: string) => {
    if (!key) return "Not Configured";
    if (key.length <= 8) return "••••••••";
    return `${key.slice(0, 6)}••••••••${key.slice(-4)}`;
  };

  const currentSettings = {
    immichApiUrl: config.IMMICH_API_URL,
    immichApiKey: maskKey(config.IMMICH_API_KEY),
    geminiApiKey: maskKey(config.GEMINI_API_KEY),
    isConfigured: !!(config.IMMICH_API_KEY && config.GEMINI_API_KEY),
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="size-5 text-indigo-400" />
          <span>System Settings</span>
        </h2>
        <p className="text-sm text-zinc-500 max-w-xl">
          Configure API credentials and run connection health checks for Immich and Gemini 2.5 Flash.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: display & check connection */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <SettingsClient currentSettings={currentSettings} />
        </div>

        {/* Right column: help documentation */}
        <div className="lg:col-span-5 border border-zinc-800 bg-zinc-950/20 rounded-2xl p-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="size-4 text-indigo-400" />
            <span>Setup Instructions</span>
          </h3>
          <div className="text-xs text-zinc-400 space-y-3 leading-relaxed">
            <p>
              MemoryMind AI requires environment variables to connect to your photo library and AI models.
            </p>
            <p className="font-semibold text-zinc-300">How to configure credentials:</p>
            <ol className="list-decimal pl-4 space-y-1.5 text-zinc-400">
              <li>Open or create the <code className="text-zinc-200 bg-zinc-900 px-1 py-0.5 rounded border border-zinc-850">.env.local</code> file in your workspace root.</li>
              <li>Add the following parameters:</li>
            </ol>
            <pre className="p-3 bg-zinc-950 rounded-lg border border-zinc-900 text-[10px] text-zinc-300 overflow-x-auto select-all">
{`IMMICH_API_URL=http://your-immich-ip:2283
IMMICH_API_KEY=your_immich_api_key
GEMINI_API_KEY=your_gemini_api_key`}
            </pre>
            <p>
              To get an **Immich API Key**, log into your Immich server, navigate to **Account Settings &gt; API Keys**, and click **Create Key**.
            </p>
            <p>
              To get a **Gemini API Key**, head over to Google AI Studio and generate a free API Key.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
