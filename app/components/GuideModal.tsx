"use client";

interface GuideModalProps {
  accentColor: string;
  onClose: () => void;
}

const GUIDE_CARDS = [
  {
    emoji: "🌅",
    title: "Ritual diario",
    text: "Te recomiendo imprimir y pegar tus calendarios en un lugar visible, especialmente con niños menores de 8 años. Elige un momento del día como ritual para revisar el calendario juntos y ver qué tienen planeado para la semana o el día. Agrega un sticker que represente el ánimo de la mañana.",
    bg: "#fff8e8",
  },
  {
    emoji: "📅",
    title: "Calendario mensual",
    text: "Coloca un sticker en cada día que termina para que tu hijo empiece a tomar noción del tiempo. También puedes planificar juntos actividades, viajes, paseos y momentos que sean especialmente desafiantes para ellos. Anticiparse les ayuda mucho.",
    bg: "#fff0e0",
  },
  {
    emoji: "📋",
    title: "Calendario semanal",
    text: "Ideal para rutinas como clases de natación o música. Planifiquen juntos la semana eligiendo stickers de actividades.",
    bg: "#eef0ff",
  },
  {
    emoji: "🎨",
    title: "Materiales sugeridos",
    text: "Decora tu calendario con stickers, lápices de color y hazlo una actividad de ustedes. Otras ideas: crayolas, sellos y marcadores lavables para que los niños completen a mano.",
    bg: "#f0fff4",
  },
  {
    emoji: "👨‍👩‍👧",
    title: "Ideas en familia",
    text: "Usa la vista anual para anotar cumpleaños del mes y fechas especiales como Navidad, fiestas patrias o el inicio de las estaciones. La vista mensual ayuda a anticipar planes como viajes, paseos, consultas médicas y evaluaciones que salen de la rutina.",
    bg: "#fdf0f8",
  },
  {
    emoji: "🖨️",
    title: "Para imprimir bien",
    text: "Usa papel de 90g o más. Activa el modo Blanco y Negro para ahorrar tinta y que los niños coloreen a mano. Imprime en A4 horizontal. ¡También puedes usar papel A4 de colores!",
    bg: "#f5f5f5",
  },
];

export default function GuideModal({ accentColor, onClose }: GuideModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#ede8e0" }}>
          <h2 className="font-baloo font-extrabold text-xl" style={{ color: accentColor }}>
            💡 Guía de uso
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400 text-lg"
          >
            ✕
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3 p-6">
          {GUIDE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl p-4"
              style={{ background: card.bg }}
            >
              <p className="text-2xl mb-1">{card.emoji}</p>
              <p className="font-baloo font-extrabold text-sm mb-1 text-gray-700">
                {card.title}
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 pb-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-white"
            style={{ background: accentColor }}
          >
            ¡Entendido!
          </button>
        </div>
      </div>
    </div>
  );
}
