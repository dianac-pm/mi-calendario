"use client";

import { useEffect, useRef, useState } from "react";

interface NotePopupProps {
  initialNote: string;
  anchorRect: DOMRect;
  accentColor: string;
  onSave: (note: string) => void;
  onClose: () => void;
}

export default function NotePopup({
  initialNote,
  anchorRect,
  accentColor,
  onSave,
  onClose,
}: NotePopupProps) {
  const [text, setText] = useState(initialNote);
  const popupRef = useRef<HTMLDivElement>(null);

  // Posicionar el popup cerca de la celda, clamped dentro de la pantalla
  const popupWidth = 224; // w-56
  const top = Math.min(anchorRect.bottom + 8, window.innerHeight - 200);
  const left = Math.min(
    Math.max(8, anchorRect.left),
    window.innerWidth - popupWidth - 8
  );

  // Cerrar al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={popupRef}
      className="fixed z-50 bg-white rounded-2xl shadow-xl border p-3 w-56"
      style={{ top, left, borderColor: "#ede8e0" }}
    >
      <textarea
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Escribe una nota..."
        className="w-full text-sm border rounded-xl px-3 py-2 resize-none outline-none focus:ring-2"
        style={{ borderColor: "#ede8e0", focusRingColor: accentColor } as React.CSSProperties}
      />
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => { onSave(text); onClose(); }}
          className="flex-1 py-1.5 rounded-xl text-sm font-semibold text-white transition-colors"
          style={{ background: accentColor }}
        >
          Guardar
        </button>
        <button
          onClick={onClose}
          className="flex-1 py-1.5 rounded-xl text-sm font-semibold border transition-colors hover:bg-gray-50"
          style={{ borderColor: "#ede8e0" }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
