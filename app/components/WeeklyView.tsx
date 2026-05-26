"use client";

import { useState } from "react";
import { useCalendarData } from "../hooks/useCalendarData";
import { DAY_NAMES, WeekInterval } from "../types";
import NotePopup from "./NotePopup";
import StickerChip from "./StickerChip";

interface WeeklyViewProps {
  year: number;
  month: number;
  character: string;
  accentColor: string;
  bwMode: boolean;
  weekInterval: WeekInterval;
  showWeekDates: boolean;
  activeSticker: string | null;
  onStickerUsed: () => void;
  onWeekIntervalChange: (interval: WeekInterval) => void;
  onShowWeekDatesChange: (show: boolean) => void;
}

interface PopupState {
  rect: DOMRect;
  year: number;
  month: number;
  day: number;
  time?: string;
}

function generateTimeSlots(interval: WeekInterval): string[] {
  if (interval === "free") return [];
  const step = interval === "60" ? 60 : interval === "30" ? 30 : 15;
  const slots: string[] = [];
  for (let min = 7 * 60; min <= 21 * 60; min += step) {
    const h = Math.floor(min / 60).toString().padStart(2, "0");
    const m = (min % 60).toString().padStart(2, "0");
    slots.push(`${h}:${m}`);
  }
  return slots;
}

function getISOWeek(date: Date): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  return (
    1 +
    Math.round(
      ((d.getTime() - week1.getTime()) / 86400000 -
        3 +
        ((week1.getDay() + 6) % 7)) /
        7
    )
  );
}

function getWeekStart(year: number, month: number, weekOffset: number): Date {
  const firstOfMonth = new Date(year, month, 1);
  const firstSunday = new Date(year, month, 1 - firstOfMonth.getDay());
  const result = new Date(firstSunday);
  result.setDate(result.getDate() + weekOffset * 7);
  return result;
}

function rowHeight(interval: WeekInterval): number {
  if (interval === "60") return 56;
  if (interval === "30") return 44;
  return 32;
}

export default function WeeklyView({
  year,
  month,
  character,
  accentColor,
  bwMode,
  weekInterval,
  showWeekDates,
  activeSticker,
  onStickerUsed,
  onWeekIntervalChange,
  onShowWeekDatesChange,
}: WeeklyViewProps) {
  const { getWeekFreeCell, setWeekFreeCell, getWeekTimeCell, setWeekTimeCell } =
    useCalendarData();
  const [weekOffset, setWeekOffset] = useState(0);
  const [popup, setPopup] = useState<PopupState | null>(null);

  const today = new Date();
  const weekStart = getWeekStart(year, month, weekOffset);
  const weekNumber = getISOWeek(weekStart);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const timeSlots = generateTimeSlots(weekInterval);
  const rh = rowHeight(weekInterval);

  // Helpers modo BN
  const fill  = (color: string) => (bwMode ? "transparent" : color);
  const ink   = (color: string) => (bwMode ? "#000" : color);
  const border = bwMode ? "#999" : "#ede8e0";

  function isToday(d: Date) {
    return (
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate()
    );
  }

  function handleFreeCell(d: Date, e: React.MouseEvent<HTMLDivElement>) {
    const y = d.getFullYear(), mo = d.getMonth(), day = d.getDate();
    if (activeSticker) {
      const cell = getWeekFreeCell(y, mo, day);
      const has = cell.stickers.includes(activeSticker);
      setWeekFreeCell(y, mo, day, {
        ...cell,
        stickers: has
          ? cell.stickers.filter((s) => s !== activeSticker)
          : [...cell.stickers, activeSticker],
      });
      onStickerUsed();
    } else {
      setPopup({ rect: e.currentTarget.getBoundingClientRect(), year: y, month: mo, day });
    }
  }

  function handleTimeCell(d: Date, time: string, e: React.MouseEvent<HTMLDivElement>) {
    const y = d.getFullYear(), mo = d.getMonth(), day = d.getDate();
    if (activeSticker) {
      const cell = getWeekTimeCell(y, mo, day, time);
      const has = cell.stickers.includes(activeSticker);
      setWeekTimeCell(y, mo, day, time, {
        ...cell,
        stickers: has
          ? cell.stickers.filter((s) => s !== activeSticker)
          : [...cell.stickers, activeSticker],
      });
      onStickerUsed();
    } else {
      setPopup({ rect: e.currentTarget.getBoundingClientRect(), year: y, month: mo, day, time });
    }
  }

  function handleSaveNote(note: string) {
    if (!popup) return;
    const { year: y, month: mo, day, time } = popup;
    if (time) {
      const cell = getWeekTimeCell(y, mo, day, time);
      setWeekTimeCell(y, mo, day, time, { ...cell, note });
    } else {
      const cell = getWeekFreeCell(y, mo, day);
      setWeekFreeCell(y, mo, day, { ...cell, note });
    }
  }

  function getPopupNote(): string {
    if (!popup) return "";
    const { year: y, month: mo, day, time } = popup;
    return time
      ? getWeekTimeCell(y, mo, day, time).note
      : getWeekFreeCell(y, mo, day).note;
  }

  // Header de día compartido entre modos
  function DayHeader({ d, i }: { d: Date; i: number }) {
    const td = isToday(d);
    return (
      <div
        className="py-2 text-center border-b"
        style={{
          background: td ? fill(accentColor) : fill(accentColor + "20"),
          borderColor: border,
          borderBottom: bwMode && td ? `2px solid #000` : undefined,
        }}
      >
        <p
          className="text-xs font-baloo font-extrabold uppercase"
          style={{ color: td ? ink("#fff") : ink(accentColor) }}
        >
          {DAY_NAMES[i]}
        </p>
        {showWeekDates && (
          <p
            className="text-lg font-baloo font-extrabold"
            style={{ color: td ? ink("#fff") : "#444" }}
          >
            {d.getDate()}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 overflow-auto flex flex-col weekly-wrapper">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl">{character}</span>
          <h2 className="font-baloo font-extrabold text-xl sm:text-2xl" style={{ color: ink(accentColor) }}>
            Semana {weekNumber}
          </h2>
          <span className="text-xs sm:text-sm text-gray-400">
            {days[0].getDate()}/{days[0].getMonth() + 1} –{" "}
            {days[6].getDate()}/{days[6].getMonth() + 1}/{days[6].getFullYear()}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 no-print">
          {/* Interval pills */}
          <div className="flex flex-wrap gap-1">
            {(["free", "60", "30", "15"] as const).map((iv) => {
              const labels = { free: "Libre", "60": "60 min", "30": "30 min", "15": "15 min" };
              const isActive = weekInterval === iv;
              return (
                <button
                  key={iv}
                  onClick={() => onWeekIntervalChange(iv)}
                  className="px-2.5 py-1 rounded-full text-xs font-semibold border transition-all"
                  style={{
                    background: isActive ? accentColor : "transparent",
                    color: isActive ? "#fff" : "#666",
                    borderColor: isActive ? accentColor : border,
                  }}
                >
                  {labels[iv]}
                </button>
              );
            })}
          </div>

          {/* Mostrar fechas — aplica a todos los modos */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-500">Fechas</span>
            <button
              onClick={() => onShowWeekDatesChange(!showWeekDates)}
              className="relative w-9 h-5 rounded-full transition-colors"
              style={{ background: showWeekDates ? accentColor : "#ddd" }}
            >
              <span
                className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
                style={{ transform: showWeekDates ? "translateX(16px)" : "translateX(0)" }}
              />
            </button>
          </div>

          {/* Week navigation */}
          <div className="flex gap-1">
            <button
              onClick={() => setWeekOffset((w) => w - 1)}
              className="w-8 h-8 rounded-xl border flex items-center justify-center hover:bg-gray-50 transition-colors font-bold"
              style={{ borderColor: border }}
            >
              ◀
            </button>
            <button
              onClick={() => setWeekOffset(0)}
              className="px-3 h-8 rounded-xl border text-xs font-semibold hover:bg-gray-50 transition-colors"
              style={{ borderColor: border }}
            >
              Hoy
            </button>
            <button
              onClick={() => setWeekOffset((w) => w + 1)}
              className="w-8 h-8 rounded-xl border flex items-center justify-center hover:bg-gray-50 transition-colors font-bold"
              style={{ borderColor: border }}
            >
              ▶
            </button>
          </div>
        </div>
      </div>

      {/* ── Modo libre ── */}
      {weekInterval === "free" && (
        <div className="grid grid-cols-7 rounded-2xl overflow-hidden border flex-1 weekly-free-grid min-w-[500px]" style={{ borderColor: border }}>
          {days.map((d, i) => {
            const y = d.getFullYear(), mo = d.getMonth(), day = d.getDate();
            const cell = getWeekFreeCell(y, mo, day);
            return (
              <div key={i} className="flex flex-col border-r last:border-r-0" style={{ borderColor: border }}>
                <DayHeader d={d} i={i} />
                <div
                  onClick={(e) => handleFreeCell(d, e)}
                  className="flex-1 p-2 cursor-pointer hover:bg-amber-50 transition-colors flex flex-col gap-1 weekly-free-col"
                  style={{ minHeight: "400px", background: "#fff" }}
                >
                  {cell.stickers.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {cell.stickers.map((s, si) => (
                        <StickerChip
                          key={si}
                          emoji={s}
                          onRemove={() => {
                            const updated = cell.stickers.filter((_, idx) => idx !== si);
                            setWeekFreeCell(y, mo, day, { ...cell, stickers: updated });
                          }}
                        />
                      ))}
                    </div>
                  )}
                  {cell.note && (
                    <p className="text-xs text-gray-600 leading-snug">{cell.note}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Modos con tiempo ── */}
      {weekInterval !== "free" && (
        <div className="rounded-2xl overflow-hidden border flex-1 weekly-time-grid min-w-[500px]" style={{ borderColor: border }}>
          {/* Header días */}
          <div className="flex">
            <div
              className="w-[72px] flex-shrink-0 border-r border-b py-2"
              style={{ borderColor: border, background: bwMode ? "transparent" : "#f9f9f9" }}
            />
            {days.map((d, i) => (
              <div key={i} className="flex-1 border-r last:border-r-0" style={{ borderColor: border }}>
                <DayHeader d={d} i={i} />
              </div>
            ))}
          </div>

          {/* Filas de tiempo */}
          {timeSlots.map((time) => (
            <div key={time} className="flex border-b last:border-b-0" style={{ borderColor: border, height: rh }}>
              <div
                className="w-[72px] flex-shrink-0 border-r flex items-center justify-center text-xs font-semibold"
                style={{
                  borderColor: border,
                  background: bwMode ? "transparent" : "#f9f9f9",
                  color: bwMode ? "#000" : "#aaa",
                }}
              >
                {time}
              </div>
              {days.map((d, i) => {
                const y = d.getFullYear(), mo = d.getMonth(), day = d.getDate();
                const cell = getWeekTimeCell(y, mo, day, time);
                return (
                  <div
                    key={i}
                    onClick={(e) => handleTimeCell(d, time, e)}
                    className="flex-1 border-r last:border-r-0 px-1 py-0.5 cursor-pointer hover:bg-amber-50 transition-colors flex items-start gap-0.5 overflow-hidden"
                    style={{ borderColor: border, background: "#fff" }}
                  >
                    {cell.stickers.map((s, si) => (
                      <StickerChip
                        key={si}
                        emoji={s}
                        onRemove={() => {
                          const updated = cell.stickers.filter((_, idx) => idx !== si);
                          setWeekTimeCell(y, mo, day, time, { ...cell, stickers: updated });
                        }}
                      />
                    ))}
                    {cell.note && (
                      <span className="text-xs text-gray-500 truncate leading-none">{cell.note}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {popup && (
        <NotePopup
          initialNote={getPopupNote()}
          anchorRect={popup.rect}
          accentColor={accentColor}
          onSave={handleSaveNote}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
}
