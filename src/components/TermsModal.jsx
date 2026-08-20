import { X, FileText, Clock, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-colonial-madera/70 backdrop-blur-md animate-fadeIn cursor-pointer"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border border-gray-100 cursor-default flex flex-col"
      >
        {/* Header del Modal */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm p-6 pb-4 border-b border-gray-100 z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-colonial-terracota/10 border border-colonial-terracota/20 flex items-center justify-center text-colonial-terracota shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-colonial-madera">
                Términos y Condiciones
              </h3>
              <p className="text-xs text-colonial-terracota font-sans font-medium">
                Hotel Don Bosco • San Cristóbal de las Casas
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="bg-gray-100 hover:bg-colonial-terracota hover:text-white text-gray-600 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer border border-gray-200/80"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido de Términos */}
        <div className="p-6 sm:p-8 space-y-6 text-gray-700 text-sm font-sans leading-relaxed">
          
          <div className="bg-colonial-crema/40 p-4 rounded-2xl border border-colonial-terracota/15 text-xs text-colonial-madera flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-colonial-terracota shrink-0 mt-0.5" />
            <p>
              Bienvenido a <strong>Hotel Don Bosco</strong>. Al realizar una reservación o utilizar nuestras instalaciones y servicios, el huésped acepta los presentes Términos y Condiciones.
            </p>
          </div>

          {/* Sección 1 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">1</span>
              Horarios de Check-in y Check-out
            </h4>
            <div className="pl-8 space-y-2 text-gray-600">
              <div className="flex items-center gap-2 text-xs bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                <Clock className="w-4 h-4 text-colonial-terracota shrink-0" />
                <span><strong>Check-in (Entrada):</strong> A partir de las <strong>15:00 hrs</strong>.</span>
              </div>
              <div className="flex items-center gap-2 text-xs bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                <Clock className="w-4 h-4 text-colonial-terracota shrink-0" />
                <span><strong>Check-out (Salida):</strong> Hasta las <strong>12:00 hrs</strong>.</span>
              </div>
              <p className="text-xs text-gray-500">
                * Las salidas posteriores a las 12:00 hrs están sujetas a disponibilidad y pueden generar un cargo adicional.
              </p>
            </div>
          </section>

          {/* Sección 2 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">2</span>
              Reservaciones y Tarifas
            </h4>
            <ul className="pl-12 list-disc space-y-1.5 text-gray-600">
              <li>Todas las tarifas están expresadas en <strong>pesos mexicanos (MXN)</strong>.</li>
              <li>Las reservaciones gestionadas vía WhatsApp se confirman mediante verificación directa de disponibilidad.</li>
              <li>La tarifa por noche incluye servicios básicos (Wi-Fi, agua caliente 24 hrs, televisión por cable y estacionamiento gratuito sujeto a espacio).</li>
            </ul>
          </section>

          {/* Sección 3 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">3</span>
              Promociones Especiales (Promoción 2x1 en Niños)
            </h4>
            <div className="pl-8 text-gray-600 bg-colonial-crema/30 p-3.5 rounded-xl border border-colonial-terracota/20 text-xs">
              <div className="flex items-center gap-1.5 mb-1 text-colonial-terracota font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Promo 2×1 Niños (0 a 11 años)
              </div>
              <p>
                Por cada 2 niños de entre 0 y 11 años seleccionados en su reserva, únicamente se cobrará el equivalente a 1 niño. Esta promoción aplica automáticamente en nuestro cotizador y durante el proceso de reservación directa.
              </p>
            </div>
          </section>

          {/* Sección 4 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">4</span>
              Políticas de Cancelación
            </h4>
            <ul className="pl-12 list-disc space-y-1.5 text-gray-600">
              <li><strong>Cancelación Gratuita:</strong> Puede cancelar o modificar su reserva con al menos 48 horas de anticipación a la fecha de entrada sin costo alguno.</li>
              <li><strong>Cancelación Tardía o No Presentación (No-Show):</strong> Cancelaciones realizadas dentro de las 24 horas previas o la no llegada del huésped podrán incurrir en el cobro del 100% de la primera noche.</li>
            </ul>
          </section>

          {/* Sección 5 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">5</span>
              Reglamento de Instalaciones y Convivencia
            </h4>
            <div className="pl-8 space-y-2 text-gray-600">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-colonial-terracota shrink-0 mt-0.5" />
                <p><strong>Horas de Silencio:</strong> Para garantizar el descanso de todos los huéspedes, se solicita mantener el silencio en pasillos y áreas comunes de 22:00 hrs a 08:00 hrs.</p>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-colonial-terracota shrink-0 mt-0.5" />
                <p><strong>Libre de Humo:</strong> Todas las habitaciones y áreas cerradas del hotel son 100% libres de humo de tabaco.</p>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-colonial-terracota shrink-0 mt-0.5" />
                <p><strong>Cuidado de las Instalaciones:</strong> Los huéspedes son responsables por daños materiales causados por mal uso a muebles, ropa de cama o equipo del hotel.</p>
              </div>
            </div>
          </section>

        </div>

        {/* Footer del Modal */}
        <div className="sticky bottom-0 bg-gray-50 p-4 border-t border-gray-100 text-right rounded-b-3xl">
          <button
            onClick={onClose}
            className="bg-colonial-terracota hover:bg-colonial-terracota/90 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
          >
            Aceptar Términos
          </button>
        </div>

      </div>
    </div>
  );
}
