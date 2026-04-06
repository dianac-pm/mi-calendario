"use client";

import { ActiveView, MONTH_NAMES, WeekInterval, Hemisphere } from "../types";
import MonthlyView from "./MonthlyView";
import AnnualView from "./AnnualView";
import WeeklyView from "./WeeklyView";

interface PrintPreviewModalProps {
  activeView: ActiveView;
  year: number;
  month: number;
  character: string;
  accentColor: string;
  bwMode: boolean;
  weekInterval: WeekInterval;
  hemisphere: Hemisphere;
  showWeekDates: boolean;
  onClose: () => void;
}

// A4 landscape en px a 96dpi: 297mm × 210mm
const A4_W = 1123;
const A4_H = 794;
// Ancho del área de previsualización en el modal
const PREVIEW_W = 680;
const SCALE = PREVIEW_W / A4_W;
const PREVIEW_H = A4_H * SCALE;

export default function PrintPreviewModal({
  activeView,
  year,
  month,
  character,
  accentColor,
  bwMode,
  weekInterval,
  hemisphere,
  showWeekDates,
  onClose,
}: PrintPreviewModalProps) {
  const periodLabel =
    activeView === "year"
      ? `${year}`
      : activeView === "month"
      ? `${MONTH_NAMES[month]} ${year}`
      : `Semana · ${MONTH_NAMES[month]} ${year}`;

  const viewLabels: Record<ActiveView, string> = {
    month: "📅 Mes",
    year: "🗓️ Año",
    week: "📋 Semana",
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        style={{ maxWidth: PREVIEW_W + 48, width: "100%" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b flex-shrink-0"
          style={{ borderColor: "#ede8e0" }}
        >
          <div className="flex items-center gap-3">
            <span className="font-baloo font-extrabold text-base" style={{ color: accentColor }}>
              👁️ Vista previa · {viewLabels[activeView]}
            </span>
            <span className="text-sm text-gray-400">{periodLabel}</span>
            {bwMode && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                Blanco y negro
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 text-gray-400"
          >
            ✕
          </button>
        </div>

        {/* Previsualización escalada */}
        <div className="p-4 flex-shrink-0">
          {/* Sombra y borde estilo hoja de papel */}
          <div
            className="relative rounded-lg overflow-hidden mx-auto"
            style={{
              width: PREVIEW_W,
              height: PREVIEW_H,
              boxShadow: "0 4px 32px rgba(0,0,0,0.18)",
              border: "1px solid #ddd",
              background: "#fff",
            }}
          >
            {/* Contenedor a escala A4 */}
            <div
              style={{
                width: A4_W,
                height: A4_H,
                transform: `scale(${SCALE})`,
                transformOrigin: "top left",
                background: "#fff",
                overflow: "hidden",
                pointerEvents: "none", // solo visual, no interactivo
              }}
            >
              {/* Margen simulado de 10mm (~38px) */}
              <div style={{ padding: 38, height: "100%", boxSizing: "border-box", display: "flex" }}>
                {activeView === "month" && (
                  <MonthlyView
                    year={year}
                    month={month}
                    character={character}
                    accentColor={accentColor}
                    bwMode={bwMode}
                    activeSticker={null}
                    onStickerUsed={() => {}}
                  />
                )}
                {activeView === "year" && (
                  <AnnualView
                    year={year}
                    character={character}
                    accentColor={accentColor}
                    bwMode={bwMode}
                    hemisphere={hemisphere}
                    onHemisphereChange={() => {}}
                    activeSticker={null}
                    onStickerUsed={() => {}}
                  />
                )}
                {activeView === "week" && (
                  <WeeklyView
                    year={year}
                    month={month}
                    character={character}
                    accentColor={accentColor}
                    bwMode={bwMode}
                    weekInterval={weekInterval}
                    showWeekDates={showWeekDates}
                    activeSticker={null}
                    onStickerUsed={() => {}}
                    onWeekIntervalChange={() => {}}
                    onShowWeekDatesChange={() => {}}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Consejo */}
          <p className="text-center text-xs text-gray-400 mt-3">
            💡 Papel 90g · A4 horizontal · Activar "Gráficos de fondo" en el diálogo de impresión
          </p>
        </div>

        {/* Footer */}
        <div
          className="flex gap-2 px-5 pb-4 flex-shrink-0"
        >
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-xl text-sm font-semibold border hover:bg-gray-50 transition-colors"
            style={{ borderColor: "#ede8e0" }}
          >
            Cancelar
          </button>
          <button
            onClick={() => { window.print(); onClose(); }}
            className="flex-1 py-2 rounded-xl text-sm font-semibold text-white transition-colors"
            style={{ background: accentColor }}
          >
            🖨️ Imprimir ahora
          </button>
        </div>
      </div>
    </div>
  );
}
