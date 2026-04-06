"use client";

interface StickerChipProps {
  emoji: string;
  onRemove: () => void;
}

export default function StickerChip({ emoji, onRemove }: StickerChipProps) {
  return (
    <span className="relative inline-flex group">
      <span className="text-base leading-none">{emoji}</span>
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(); }}
        className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[8px] font-bold leading-none items-center justify-center hidden group-hover:flex"
      >
        ✕
      </button>
    </span>
  );
}
