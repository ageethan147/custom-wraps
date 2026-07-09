"use client";

import type { RefObject } from "react";

interface LiveCameraProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  active: boolean;
  label?: string;
  mirrored?: boolean;
  className?: string;
  overlay?: React.ReactNode;
}

export function LiveCamera({
  videoRef,
  active,
  label,
  mirrored = false,
  className = "",
  overlay,
}: LiveCameraProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/20 bg-black ${className}`}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`h-full w-full object-cover ${mirrored ? "scale-x-[-1]" : ""}`}
      />
      {!active && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent" />
        </div>
      )}
      {label && (
        <div className="absolute left-3 top-3 rounded-lg bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
          LIVE · {label}
        </div>
      )}
      {overlay}
    </div>
  );
}
