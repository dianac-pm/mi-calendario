"use client";

import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { ActiveView, THEMES, CHARACTERS, MONTH_NAMES, STICKER_SECTIONS } from "./types";
import MonthlyView from "./components/MonthlyView";
import AnnualView from "./components/AnnualView";
import WeeklyView from "./components/WeeklyView";
import GuideModal from "./components/GuideModal";
import PrintPreviewModal from "./components/PrintPreviewModal";

const YEARS = [2025, 2026, 2027];

export default function Home() {
  const { config, mounted, setCharacter, setTheme, setBwMode, setWeekInterval, setHemisphere, setShowWeekDates } = useTheme();
  const [activeView, setActiveView] = useState<ActiveView>("month");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [showGuide, setShowGuide] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [activeSticker, setActiveSticker] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleStickerClick(sticker: string) {
    setActiveSticker((prev) => (prev === sticker ? null : sticker));
  }

  function handleViewChange(view: ActiveView) {
    setActiveView(view);
    setSidebarOpen(false);
  }

  const accentColor = THEMES.find((t) => t.name === config.theme)?.color ?? "#4caf7d";

  if (!mounted) return null;

  return (
    <div className={`flex flex-col h-screen ${config.bwMode ? "bw-mode" : ""}`}>

      {/* ── Topbar ── */}
      <header
        className="no-print flex items-center gap-2 px-4 py-2.5 bg-white border-b"
        style={{ borderColor: "var(--border)" }}
      >
        {/* Hamburger — solo móvil */}
        <button
          onClick={() => setSidebarOpen((o) => !o)}
          className="md:hidden flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Abrir menú"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="currentColor">
            <rect width="18" height="2" rx="1"/>
            <rect y="6" width="18" height="2" rx="1"/>
            <rect y="12" width="18" height="2" rx="1"/>
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xl sm:text-2xl">{config.character}</span>
          <span className="font-baloo font-extrabold text-base sm:text-lg" style={{ color: accentColor }}>
            Mi Calendario
          </span>
        </div>

        {/* Tabs de vista */}
        <nav className="flex gap-1 mx-auto sm:mx-0">
          {(["month", "year", "week"] as ActiveView[]).map((view) => {
            const fullLabels = { month: "📅 Mes", year: "🗓️ Año", week: "📋 Semana" };
            const shortLabels = { month: "📅", year: "🗓️", week: "📋" };
            const isActive = activeView === view;
            return (
              <button
                key={view}
                onClick={() => handleViewChange(view)}
                className="px-2.5 sm:px-4 py-1.5 rounded-xl text-sm font-semibold transition-colors"
                style={{
                  background: isActive ? accentColor : "transparent",
                  color: isActive ? "#fff" : "#666",
                }}
              >
                <span className="sm:hidden">{shortLabels[view]}</span>
                <span className="hidden sm:inline">{fullLabels[view]}</span>
              </button>
            );
          })}
        </nav>

        {/* Acciones — solo escritorio */}
        <div className="hidden md:flex gap-2 ml-auto">
          <button
            onClick={() => setShowPrintPreview(true)}
            className="px-3 py-1.5 rounded-xl text-sm font-semibold border transition-colors hover:bg-gray-50"
            style={{ borderColor: "var(--border)" }}
          >
            👁️ Vista previa
          </button>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl text-sm font-semibold text-white transition-colors"
            style={{ background: accentColor }}
          >
            🖨️ Imprimir
          </button>
        </div>
      </header>

      {/* ── Cuerpo ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Backdrop — cierra sidebar en móvil */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ── */}
        <aside
          className={`no-print fixed inset-y-0 left-0 z-30 md:relative md:inset-auto md:z-auto w-64 md:w-60 flex-shrink-0 bg-white border-r overflow-y-auto p-4 flex flex-col gap-4 transition-transform duration-300 shadow-xl md:shadow-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
          style={{ borderColor: "var(--border)" }}
        >
          {/* Cabecera del drawer — solo móvil */}
          <div className="flex items-center justify-between md:hidden">
            <span className="font-baloo font-extrabold text-sm" style={{ color: accentColor }}>
              Opciones
            </span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
            >
              ✕
            </button>
          </div>

          {/* ── GENERALES ─────────────────── */}

          {/* Personaje */}
          <section>
            <p className="font-baloo font-extrabold text-xs uppercase tracking-wide text-gray-400 mb-2">Personaje</p>
            <div className="grid grid-cols-4 gap-1.5">
              {CHARACTERS.map(({ emoji, label }) => (
                <button
                  key={emoji}
                  title={label}
                  onClick={() => setCharacter(emoji)}
                  className="text-xl p-1.5 rounded-xl border-2 transition-all"
                  style={{
                    borderColor: config.character === emoji ? accentColor : "transparent",
                    background: config.character === emoji ? accentColor + "15" : "#f5f5f5",
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </section>

          {/* Período */}
          <section>
            <p className="font-baloo font-extrabold text-xs uppercase tracking-wide text-gray-400 mb-2">Período</p>
            <div className="flex gap-2">
              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-20 border rounded-xl px-2 py-1.5 text-sm"
                style={{ borderColor: "var(--border)" }}
              >
                {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="flex-1 border rounded-xl px-2 py-1.5 text-sm"
                style={{ borderColor: "var(--border)" }}
              >
                {MONTH_NAMES.map((m, i) => <option key={i} value={i}>{m}</option>)}
              </select>
            </div>
          </section>

          {/* Color */}
          <section>
            <p className="font-baloo font-extrabold text-xs uppercase tracking-wide text-gray-400 mb-2">Color</p>
            <div className="flex flex-wrap gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.name}
                  title={t.label}
                  onClick={() => setTheme(t.name)}
                  className="w-7 h-7 rounded-full border-2 transition-all"
                  style={{
                    background: t.color,
                    borderColor: config.theme === t.name ? "#333" : "transparent",
                    transform: config.theme === t.name ? "scale(1.2)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </section>

          {/* Blanco y negro */}
          <section>
            <div className="flex items-center justify-between">
              <p className="font-baloo font-extrabold text-xs uppercase tracking-wide text-gray-400">Blanco y negro</p>
              <button
                onClick={() => setBwMode(!config.bwMode)}
                className="relative w-10 h-5 rounded-full transition-colors"
                style={{ background: config.bwMode ? "#555" : "#ddd" }}
              >
                <span
                  className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
                  style={{ transform: config.bwMode ? "translateX(20px)" : "translateX(0)" }}
                />
              </button>
            </div>
          </section>

          {/* Divisor */}
          <div className="border-t" style={{ borderColor: "var(--border)" }} />

          {/* ── STICKERS ──────────────────── */}
          <section>
            <p className="font-baloo font-extrabold text-xs uppercase tracking-wide text-gray-400 mb-2">Stickers</p>
            <div className="flex flex-col gap-2">
              {STICKER_SECTIONS.map((section) => (
                <div key={section.label}>
                  <p className="text-xs text-gray-400 mb-1">{section.label}</p>
                  <div className="flex flex-wrap gap-1">
                    {section.stickers.map((sticker) => {
                      const isActive = activeSticker === sticker;
                      return (
                        <button
                          key={sticker}
                          onClick={() => handleStickerClick(sticker)}
                          className="text-lg w-8 h-8 flex items-center justify-center rounded-xl border-2 transition-all hover:scale-110"
                          style={{
                            borderColor: isActive ? accentColor : "transparent",
                            background: isActive ? accentColor + "20" : "#f5f5f5",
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
          </section>

          {/* ── ACCIONES ──────────────────── */}
          <div className="mt-auto pt-2 flex flex-col gap-2">
            <button
              onClick={() => setShowGuide(true)}
              className="w-full py-2 rounded-xl text-sm font-semibold border transition-colors hover:bg-gray-50"
              style={{ borderColor: "var(--border)" }}
            >
              💡 Guía de uso
            </button>
            <button
              onClick={() => window.print()}
              className="w-full py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: accentColor }}
            >
              🖨️ Imprimir A4
            </button>
          </div>
        </aside>

        {/* ── Área de contenido ── */}
        <main className="flex-1 overflow-auto flex flex-col">
          <div className={activeView === "month" ? "flex flex-col flex-1 print-view" : "hidden"}>
            <MonthlyView
              year={year}
              month={month}
              character={config.character}
              accentColor={accentColor}
              bwMode={config.bwMode}
              activeSticker={activeSticker}
              onStickerUsed={() => setActiveSticker(null)}
            />
          </div>

          <div className={activeView === "year" ? "flex flex-col flex-1 print-view" : "hidden"}>
            <AnnualView
              year={year}
              character={config.character}
              accentColor={accentColor}
              bwMode={config.bwMode}
              hemisphere={config.hemisphere}
              onHemisphereChange={setHemisphere}
              activeSticker={activeSticker}
              onStickerUsed={() => setActiveSticker(null)}
            />
          </div>

          <div className={activeView === "week" ? "flex flex-col flex-1 print-view" : "hidden"}>
            <WeeklyView
              year={year}
              month={month}
              character={config.character}
              accentColor={accentColor}
              bwMode={config.bwMode}
              weekInterval={config.weekInterval}
              showWeekDates={config.showWeekDates}
              activeSticker={activeSticker}
              onStickerUsed={() => setActiveSticker(null)}
              onWeekIntervalChange={setWeekInterval}
              onShowWeekDatesChange={setShowWeekDates}
            />
          </div>
        </main>
      </div>

      {showGuide && (
        <GuideModal accentColor={accentColor} onClose={() => setShowGuide(false)} />
      )}

      {showPrintPreview && (
        <PrintPreviewModal
          activeView={activeView}
          year={year}
          month={month}
          character={config.character}
          accentColor={accentColor}
          bwMode={config.bwMode}
          weekInterval={config.weekInterval}
          hemisphere={config.hemisphere}
          showWeekDates={config.showWeekDates}
          onClose={() => setShowPrintPreview(false)}
        />
      )}
    </div>
  );
}
