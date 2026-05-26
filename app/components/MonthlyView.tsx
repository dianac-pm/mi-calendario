"use client";

import { useState } from "react";
import { useCalendarData } from "../hooks/useCalendarData";
import { DAY_NAMES, MONTH_NAMES } from "../types";
import NotePopup from "./NotePopup";
import StickerChip from "./StickerChip";

interface MonthlyViewProps {
  year: number;
  month: number;
  character: string;
  accentColor: string;
  bwMode: boolean;
  activeSticker: string | null;
  onStickerUsed: () => void;
}

interface PopupState {
  rect: DOMRect;
  year: number;
  month: number;
  day: number;
}

export default function MonthlyView({
  year,
  month,
  character,
  accentColor,
  bwMode,
  activeSticker,
  onStickerUsed,
}: MonthlyViewProps) {
  const { getMonthCell, setMonthCell } = useCalendarData();
  const [popup, setPopup] = useState<PopupState | null>(null);
  const today = new Date();

  // Helpers de color según modo
  const fill = (color: string) => (bwMode ? "transparent" : color);
  const ink  = (color: string) => (bwMode ? "#000" : color);
  const border = bwMode ? "#999" : "#ede8e0";

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalWithPadding = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;

  function handleCellClick(day: number, e: React.MouseEvent<HTMLDivElement>) {
    if (activeSticker) {
      const cell = getMonthCell(year, month, day);
      const hasSticker = cell.stickers.includes(activeSticker);
      setMonthCell(year, month, day, {
        ...cell,
        stickers: hasSticker
          ? cell.stickers.filter((s) => s !== activeSticker)
          : [...cell.stickers, activeSticker],
      });
      onStickerUsed();
    } else {
      setPopup({ rect: e.currentTarget.getBoundingClientRect(), year, month, day });
    }
  }

  function handleSaveNote(note: string) {
    if (!popup) return;
    const cell = getMonthCell(popup.year, popup.month, popup.day);
    setMonthCell(popup.year, popup.month, popup.day, { ...cell, note });
  }

  const isToday = (day: number) =>
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day;

  return (
    <div className="flex-1 p-4 overflow-auto monthly-wrapper">
      {/* Encabezado del mes */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{character}</span>
        <h2 className="font-baloo font-extrabold text-2xl" style={{ color: ink(accentColor) }}>
          {MONTH_NAMES[month]} {year}
        </h2>
      </div>

      {/* Grid */}
      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: border }}>
        {/* Cabecera días */}
        <div className="grid grid-cols-7">
          {DAY_NAMES.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-[10px] sm:text-xs font-baloo font-extrabold uppercase tracking-wide border-b"
              style={{
                background: fill(accentColor + "20"),
                color: ink(accentColor),
                borderColor: border,
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Celdas */}
        <div className="grid grid-cols-7">
          {Array.from({ length: totalWithPadding }).map((_, idx) => {
            const day = idx - firstDayOfWeek + 1;
            const isValid = day >= 1 && day <= daysInMonth;
            const cell = isValid ? getMonthCell(year, month, day) : null;

            if (!isValid) {
              return (
                <div
                  key={idx}
                  className="min-h-[70px] sm:min-h-[120px] monthly-grid-cell border-b border-r no-break"
                  style={{ background: bwMode ? "transparent" : "#f5f3ef", borderColor: border }}
                />
              );
            }

            return (
              <div
                key={idx}
                onClick={(e) => handleCellClick(day, e)}
                className="min-h-[70px] sm:min-h-[120px] monthly-grid-cell border-b border-r p-1 sm:p-1.5 flex flex-col gap-1 cursor-pointer hover:bg-amber-50 transition-colors no-break"
                style={{ borderColor: border, background: "#fff" }}
              >
                {/* Número del día */}
                <span
                  className="w-6 h-6 flex items-center justify-center text-xs font-baloo font-extrabold rounded-full"
                  style={
                    isToday(day)
                      ? { background: fill(accentColor), color: bwMode ? "#000" : "#fff", border: bwMode ? "1.5px solid #000" : "none" }
                      : { color: "#444" }
                  }
                >
                  {day}
                </span>

                {/* Stickers */}
                {cell && cell.stickers.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {cell.stickers.map((s, i) => (
                      <StickerChip
                        key={i}
                        emoji={s}
                        onRemove={() => {
                          const updated = cell.stickers.filter((_, idx) => idx !== i);
                          setMonthCell(year, month, day, { ...cell, stickers: updated });
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Nota */}
                {cell && cell.note && (
                  <p className="text-xs text-gray-600 leading-snug line-clamp-2">{cell.note}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {popup && (
        <NotePopup
          initialNote={getMonthCell(popup.year, popup.month, popup.day).note}
          anchorRect={popup.rect}
          accentColor={accentColor}
          onSave={handleSaveNote}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
}
