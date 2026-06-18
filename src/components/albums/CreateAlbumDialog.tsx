"use client";

import { useState } from "react";
import { useAlbums } from "@/hooks/useAlbums";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Plus, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function CreateAlbumDialog() {
  const [open, setOpen] = useState(false);
  const [command, setCommand] = useState("");
  
  const { createAlbum, isCreating, createError, createSuccess, createdAlbumData, reset } = useAlbums() as any;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (command.trim()) {
      createAlbum(command.trim());
    }
  };

  const handleClose = () => {
    setOpen(false);
    setCommand("");
    if (reset) reset();
  };

  const suggestions = [
    "Create album for Goa Trip",
    "Create album for Family Photos",
    "Create album for College Events",
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="h-10 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shrink-0 shadow-lg shadow-indigo-600/20 active:scale-98 rounded-lg flex items-center gap-2 cursor-pointer">
          <Plus className="size-4" data-icon="inline-start" />
          <span>New AI Album</span>
        </Button>
      } />

      <DialogContent className="max-w-md border-zinc-800 bg-zinc-950 p-6 overflow-hidden flex flex-col">
        <DialogHeader className="pb-2">
          <DialogTitle className="text-md font-bold text-white flex items-center gap-2">
            <Sparkles className="size-5 text-indigo-400" />
            <span>AI Album Creator</span>
          </DialogTitle>
        </DialogHeader>

        {createSuccess && createdAlbumData ? (
          <div className="flex flex-col items-center justify-center py-6 text-center gap-4 animate-in fade-in duration-200">
            <CheckCircle className="size-12 text-emerald-500" />
            <div className="flex flex-col gap-1">
              <h3 className="text-md font-bold text-white">Album Created!</h3>
              <p className="text-sm text-zinc-400">
                Created album <span className="font-semibold text-indigo-400">"{createdAlbumData.albumName}"</span>
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                Scanned library and automatically added <span className="font-semibold text-zinc-300">{createdAlbumData.addedCount}</span> matching photo(s).
              </p>
            </div>
            <Button
              onClick={handleClose}
              className="mt-2 w-full h-10 border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-white font-medium rounded-lg cursor-pointer"
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="command" className="text-xs text-zinc-400 font-medium">
                Describe the album you want to create:
              </label>
              <div className="relative">
                <Input
                  id="command"
                  placeholder="e.g. Create album for Goa Trip"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-white rounded-lg focus-visible:ring-indigo-500"
                  disabled={isCreating}
                  required
                />
              </div>
            </div>

            {/* Suggestions list */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Suggestions:</span>
              <div className="flex flex-col gap-1">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCommand(s)}
                    disabled={isCreating}
                    className="text-left text-xs bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/40 rounded-lg p-2 text-zinc-300 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {createError && (
              <div className="flex items-start gap-2 text-xs text-rose-400 border border-rose-500/20 bg-rose-500/5 p-3 rounded-lg mt-2">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{(createError as Error).message || "Failed to create album. Verify your Immich and Gemini API Keys."}</span>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <Button
                type="button"
                onClick={handleClose}
                className="flex-1 h-10 border border-zinc-800 bg-transparent hover:bg-zinc-900 text-zinc-300 font-medium rounded-lg cursor-pointer"
                disabled={isCreating}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow shadow-indigo-600/20"
                disabled={isCreating || !command.trim()}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" />
                    <span>Generate</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
