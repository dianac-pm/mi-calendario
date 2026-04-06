"use client";

import { STICKER_SECTIONS } from "../types";

interface StickerBarProps {
  activeSticker: string | null;
  accentColor: string;
  onStickerClick: (sticker: string) => void;
}

export default function StickerBar({
  activeSticker,
  accentColor,
  onStickerClick,
}: StickerBarProps) {
  return (
    <div
      className="no-print flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2 bg-white border-b"
      style={{ borderColor: "#ede8e0" }}
    >
      {STICKER_SECTIONS.map((section) => (
        <div key={section.label} className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-400 whitespace-nowrap">
            {section.label}
          </span>
          <div className="flex flex-wrap gap-1">
            {section.stickers.map((sticker) => {
              const isActive = activeSticker === sticker;
              return (
                <button
                  key={sticker}
                  onClick={() => onStickerClick(sticker)}
                  title={sticker}
                  className="text-lg w-8 h-8 flex items-center justify-center rounded-xl border-2 transition-all hover:scale-110"
                  style={{
                    borderColor: isActive ? accentColor : "transparent",
                    background: isActive ? accentColor + "20" : "transparent",
                    transform: isActive ? "scale(1.15)" : "scale(1)",
                  }}
                >
                  {sticker}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
