"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { createCardFromLiveCapture } from "@/lib/cardScan";
import { useLiveCamera } from "@/hooks/useLiveCamera";
import { LiveCamera } from "@/components/LiveCamera";

interface LiveCardScannerProps {
  onClose: () => void;
  onScanned?: () => void;
  mode?: "collection" | "deck";
  deckSelectedIds?: string[];
  onDeckToggle?: (cardId: string) => void;
}

export function LiveCardScanner({
  onClose,
  onScanned,
  mode = "collection",
}: LiveCardScannerProps) {
  const { trainer, cards, addCard, translate } = useApp();
  const { videoRef, active, error, start, captureFrame } = useLiveCamera({
    facingMode: "environment",
  });
  const [scanning, setScanning] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    start();
  }, [start]);

  const langCards = cards.filter((c) => c.language === trainer?.language);

  const handleCapture = () => {
    if (!trainer || scanning) return;
    const frame = captureFrame();
    if (!frame) return;

    setScanning(true);
    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    const newCard = createCardFromLiveCapture(
      frame,
      trainer.language,
      langCards.length,
    );
    addCard(newCard);
    setScanning(false);
    onScanned?.();

    if (mode === "collection") {
      // Keep scanner open for multiple scans
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black">
      <div className="relative flex-1">
        <LiveCamera
          videoRef={videoRef}
          active={active}
          label={translate("liveCamera")}
          className="h-full rounded-none border-0"
          overlay={
            <>
              {flash && (
                <div className="pointer-events-none absolute inset-0 bg-white/40" />
              )}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-8">
                <div className="aspect-[3/4] w-full max-w-xs rounded-2xl border-2 border-dashed border-yellow-400/70 shadow-[0_0_30px_rgba(255,203,5,0.2)]" />
              </div>
            </>
          }
        />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-sm"
        >
          {translate("cancel")}
        </button>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 pt-16">
          <p className="mb-4 text-center text-sm text-slate-300">
            {translate("pointAtCard")}
          </p>

          {error && (
            <p className="mb-4 text-center text-sm text-red-400">{error}</p>
          )}

          <button
            onClick={handleCapture}
            disabled={!active || scanning}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-yellow-400 text-2xl shadow-lg transition-transform active:scale-95 disabled:opacity-50"
          >
            📸
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            {translate("tapToScan")} · {langCards.length}{" "}
            {translate("cardsScanned")}
          </p>
        </div>
      </div>
    </div>
  );
}
