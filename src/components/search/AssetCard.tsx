"use client";

import { useState } from "react";
import Image from "next/image";
import { ImmichAsset } from "@/types/asset";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Calendar, 
  MapPin, 
  Heart, 
  Download, 
  Maximize2, 
  Info, 
  X, 
  Camera, 
  Globe, 
  ArrowLeft, 
  ExternalLink 
} from "lucide-react";
import { format } from "date-fns";

interface AssetCardProps {
  asset: ImmichAsset;
}

export default function AssetCard({ asset }: AssetCardProps) {
  const [open, setOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const initialAspectRatio = asset.width && asset.height ? asset.width / asset.height : 1;
  const [aspectRatio, setAspectRatio] = useState<number>(initialAspectRatio);

  const thumbnailUrl = `/api/assets?id=${asset.id}&size=thumbnail`;
  const previewUrl = `/api/assets?id=${asset.id}&size=preview`;
  const originalUrl = `/api/assets?id=${asset.id}&original=true`;

  const date = new Date(asset.localDateTime);
  const formattedDate = !isNaN(date.getTime()) ? format(date, "MMM dd, yyyy") : "Unknown Date";
  const formattedTime = !isNaN(date.getTime()) ? format(date, "h:mm a") : "";
  const formattedFullDate = !isNaN(date.getTime()) ? format(date, "EEEE, MMMM d, yyyy") : "Unknown Date";

  const location = [asset.exifInfo?.city, asset.exifInfo?.country]
    .filter(Boolean)
    .join(", ");

  const hasExif = !!(asset.exifInfo?.make || asset.exifInfo?.model || asset.width || asset.height);

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val);
      if (!val) setInfoOpen(false); // reset info panel when closing lightbox
    }}>
      <DialogTrigger render={
        <button 
          type="button" 
          style={{
            flexGrow: aspectRatio,
            flexBasis: `${aspectRatio * 180}px`,
            aspectRatio: aspectRatio,
          }}
          className="group relative h-[140px] sm:h-[180px] md:h-[200px] overflow-hidden bg-zinc-900 rounded-[4px] cursor-pointer text-left transition-all duration-300 ease-out select-none active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {/* Image */}
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={thumbnailUrl}
              alt={asset.originalFileName}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              unoptimized
              onLoad={(e) => {
                const img = e.target as HTMLImageElement;
                if (img.naturalWidth && img.naturalHeight) {
                  setAspectRatio(img.naturalWidth / img.naturalHeight);
                }
              }}
            />
            {/* Hover overlay with minimal Google Photos style styling */}
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-2">
              {/* Favorite badge in top right */}
              <div className="flex justify-end">
                {asset.isFavorite && (
                  <span className="p-1 rounded bg-black/40 text-rose-500 border border-white/10 backdrop-blur-sm">
                    <Heart className="size-3.5 fill-rose-500 text-rose-500" />
                  </span>
                )}
              </div>
              
              {/* Info on hover at bottom */}
              <div className="flex flex-col gap-0.5 min-w-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 rounded-b-[4px]">
                <span className="text-[10px] text-white font-medium truncate">
                  {asset.originalFileName}
                </span>
                {location && (
                  <span className="text-[9px] text-zinc-300 flex items-center gap-1">
                    <MapPin className="size-2.5 shrink-0 text-zinc-400" />
                    <span className="truncate">{location}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </button>
      } />

      {/* Lightbox / Modal */}
      <DialogContent 
        showCloseButton={false} 
        className="max-w-none w-screen h-screen max-h-screen rounded-none border-none bg-black p-0 overflow-hidden flex flex-col z-50"
      >
        <DialogTitle className="sr-only">Photo Lightbox - {asset.originalFileName}</DialogTitle>
        
        {/* Google Photos inspired Top Action Bar */}
        <div className="h-14 bg-gradient-to-b from-black/80 via-black/40 to-transparent absolute top-0 left-0 right-0 flex items-center justify-between px-4 z-40 select-none">
          {/* Left Side: Back action */}
          <button
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-white/95 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            title="Back to library"
          >
            <ArrowLeft className="size-5" />
            <span className="hidden sm:inline text-xs font-semibold tracking-wide">Back</span>
          </button>

          {/* Center Title */}
          <div className="hidden md:flex flex-col items-center min-w-0 max-w-[40%]">
            <span className="text-xs font-semibold text-zinc-200 truncate w-full text-center">
              {asset.originalFileName}
            </span>
            <span className="text-[10px] text-zinc-400">
              {formattedDate} • {formattedTime}
            </span>
          </div>

          {/* Right Side: Photo actions */}
          <div className="flex items-center gap-1.5">
            {asset.isFavorite && (
              <span className="p-2 text-rose-500" title="Favorite photo">
                <Heart className="size-5 fill-rose-500" />
              </span>
            )}
            
            <a
              href={originalUrl}
              download={asset.originalFileName}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              title="Download Original"
            >
              <Download className="size-5" />
            </a>

            <button
              onClick={() => setInfoOpen(!infoOpen)}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                infoOpen ? "bg-indigo-600/30 text-indigo-400 hover:bg-indigo-600/40" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
              title="Toggle Info"
            >
              <Info className="size-5" />
            </button>

            <button
              onClick={() => setOpen(false)}
              className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Main content body: flex row of image + sliding info sidebar */}
        <div className="flex-1 w-full h-full flex flex-row overflow-hidden pt-14 relative bg-black">
          {/* Left Side: Photo Area */}
          <div className="flex-1 relative h-full w-full flex items-center justify-center p-4 select-none">
            <Image
              src={previewUrl}
              alt={asset.originalFileName}
              fill
              className="object-contain p-2 sm:p-4 md:p-6 transition-all duration-300"
              unoptimized
            />
          </div>

          {/* Right Side: Sliding Exif Info Panel */}
          {infoOpen && (
            <div className="w-full sm:w-[360px] border-t sm:border-t-0 sm:border-l border-zinc-800/80 bg-zinc-950/98 backdrop-blur p-6 overflow-y-auto text-zinc-200 flex flex-col gap-6 animate-in slide-in-from-right duration-350 z-30 h-full absolute inset-y-0 right-0 sm:relative shadow-2xl">
              {/* Info Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <h3 className="text-md font-bold text-white tracking-tight">Info</h3>
                <button
                  onClick={() => setInfoOpen(false)}
                  className="p-1 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Date & Time block */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Date & Time</span>
                <div className="flex gap-3 mt-1 items-start">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                    <Calendar className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{formattedFullDate}</span>
                    <span className="text-xs text-zinc-400">{formattedTime}</span>
                  </div>
                </div>
              </div>

              {/* File details block */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">File Details</span>
                <div className="flex flex-col gap-3 mt-1">
                  {/* Filename */}
                  <div className="flex gap-3 items-start">
                    <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                      <Globe className="size-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-white truncate max-w-[240px]" title={asset.originalFileName}>
                        {asset.originalFileName}
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        {asset.type} • {asset.width && asset.height ? `${asset.width} × ${asset.height}` : "Unknown dimensions"} {asset.width && asset.height ? `(${((asset.width * asset.height) / 1000000).toFixed(1)} MP)` : ""}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exif Info (Camera etc) */}
              {hasExif && (
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Camera Details</span>
                  <div className="flex gap-3 mt-1 items-start">
                    <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                      <Camera className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      {asset.exifInfo?.make || asset.exifInfo?.model ? (
                        <span className="text-xs font-semibold text-white">
                          {[asset.exifInfo?.make, asset.exifInfo?.model].filter(Boolean).join(" ")}
                        </span>
                      ) : (
                        <span className="text-xs text-zinc-400">No camera model details</span>
                      )}
                      {asset.exifInfo?.description && (
                        <p className="text-xs text-zinc-400 italic mt-1 bg-zinc-900/40 p-2 rounded border border-zinc-900/60 max-w-full break-words">
                          "{asset.exifInfo.description}"
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Location block */}
              {location && (
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Location</span>
                  <div className="flex flex-col gap-2 mt-1">
                    <div className="flex gap-3 items-start">
                      <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                        <MapPin className="size-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-white">{location}</span>
                        {asset.exifInfo?.latitude && asset.exifInfo?.longitude && (
                          <span className="text-[10px] text-zinc-500 font-mono">
                            {asset.exifInfo.latitude.toFixed(5)}, {asset.exifInfo.longitude.toFixed(5)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Map Button link */}
                    {asset.exifInfo?.latitude && asset.exifInfo?.longitude && (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${asset.exifInfo.latitude},${asset.exifInfo.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 flex items-center justify-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 py-2 px-3 rounded-lg transition-colors cursor-pointer"
                      >
                        <ExternalLink className="size-3.5" />
                        <span>Open in Google Maps</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
