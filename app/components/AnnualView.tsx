"use client";

import { useCalendarData } from "../hooks/useCalendarData";
import { MONTH_NAMES, SEASONS_NORTH, SEASONS_SOUTH, Hemisphere } from "../types";
import StickerChip from "./StickerChip";

interface AnnualViewProps {
  year: number;
  character: string;
  accentColor: string;
  bwMode: boolean;
  hemisphere: Hemisphere;
  onHemisphereChange: (h: Hemisphere) => void;
  activeSticker: string | null;
  onStickerUsed: () => void;
}

export default function AnnualView({
  year,
  character,
  accentColor,
  bwMode,
  hemisphere,
  onHemisphereChange,
  activeSticker,
  onStickerUsed,
}: AnnualViewProps) {
  const { getAnnualNote, setAnnualNote, getAnnualStickers, setAnnualStickers } =
    useCalendarData();

  const ink    = (color: string) => (bwMode ? "#000" : color);
  const border = bwMode ? "#999" : "#ede8e0";
  const SEASONS = hemisphere === "south" ? SEASONS_SOUTH : SEASONS_NORTH;

  function handleMonthClick(monthIndex: number) {
    if (!activeSticker) return;
    const current = getAnnualStickers(year, monthIndex);
    const has = current.includes(activeSticker);
    setAnnualStickers(
      year,
      monthIndex,
      has ? current.filter((s) => s !== activeSticker) : [...current, activeSticker]
    );
    onStickerUsed();
  }

  return (
    // overflow-hidden para que el grid no crezca más allá del espacio disponible
    <div className="flex-1 p-3 flex flex-col overflow-hidden annual-wrapper">
      {/* Encabezado */}
      <div className="flex items-center gap-2 mb-2 flex-shrink-0">
        <span className="text-xl">{character}</span>
        <h2 className="font-baloo font-extrabold text-xl" style={{ color: ink(accentColor) }}>
          {year}
        </h2>
        <div className="ml-auto flex gap-1 no-print">
          {(["north", "south"] as const).map((h) => {
            const isActive = hemisphere === h;
            return (
              <button
                key={h}
                onClick={() => onHemisphereChange(h)}
                className="px-2.5 py-1 rounded-full text-xs font-semibold border transition-all"
                style={{
                  background: isActive ? accentColor : "transparent",
                  color: isActive ? "#fff" : "#666",
                  borderColor: isActive ? accentColor : "#ede8e0",
                }}
              >
                {h === "north" ? "🌍 Norte" : "🌎 Sur"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid 3×4 — ocupa todo el espacio restante con filas iguales */}
      <div
        className="flex-1 annual-print-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",   // ← reparte espacio en pantalla Y print
          gap: "8px",
          minHeight: 0,                          // ← permite que flex-1 funcione
        }}
      >
        {MONTH_NAMES.map((name, i) => {
          const note     = getAnnualNote(year, i);
          const stickers = getAnnualStickers(year, i);
          const season   = SEASONS[i];

          return (
            <div
              key={i}
              className="rounded-xl overflow-hidden border flex flex-col annual-card"
              style={{
                borderColor: border,
                boxShadow: bwMode ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
                minHeight: 0,                    // ← permite que la fila del grid controle la altura
              }}
            >
              {/* Header del mes */}
              <div
                onClick={() => handleMonthClick(i)}
                className={`flex items-center gap-1.5 px-2 py-1.5 border-b flex-shrink-0 ${activeSticker ? "cursor-pointer" : ""}`}
                style={{
                  background: bwMode ? "transparent" : season.color,
                  borderColor: border,
                }}
              >
                <span className="text-sm" title={season.name}>{season.emoji}</span>
                <span
                  className="font-baloo font-extrabold text-xs flex-1"
                  style={{ color: bwMode ? "#000" : "#444" }}
                >
                  {name}
                </span>
                <span className="text-sm opacity-60">{character}</span>
                {stickers.length > 0 && (
                  <div className="flex flex-wrap gap-0.5">
                    {stickers.map((s, si) => (
                      <StickerChip
                        key={si}
                        emoji={s}
                        onRemove={() => {
                          const updated = stickers.filter((_, idx) => idx !== si);
                          setAnnualStickers(year, i, updated);
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Área de escritura */}
              <textarea
                value={note}
                onChange={(e) => setAnnualNote(year, i, e.target.value)}
                className="flex-1 resize-none text-xs p-2 outline-none leading-relaxed annual-textarea"
                style={{
                  minHeight: 0,                  // ← sin mínimo fijo
                  fontFamily: "var(--font-nunito), sans-serif",
                  background: "#fff",
                  color: "#333",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
