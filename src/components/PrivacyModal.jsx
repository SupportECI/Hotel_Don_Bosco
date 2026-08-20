import { X, ShieldCheck, Lock, Eye, FileCheck, HelpCircle } from 'lucide-react';

export default function PrivacyModal({ isOpen, onClose }) {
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
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-colonial-madera">
                Aviso de Privacidad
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

        {/* Contenido del Aviso */}
        <div className="p-6 sm:p-8 space-y-6 text-gray-700 text-sm font-sans leading-relaxed">
          
          <div className="bg-colonial-crema/40 p-4 rounded-2xl border border-colonial-terracota/15 text-xs text-colonial-madera flex items-start gap-3">
            <Lock className="w-4 h-4 text-colonial-terracota shrink-0 mt-0.5" />
            <p>
              En <strong>Hotel Don Bosco</strong> estamos comprometidos con la protección de sus datos personales. Este aviso detalla cómo recabamos, utilizamos y salvaguardamos su información conforme a la legislación aplicable.
            </p>
          </div>

          {/* Sección 1 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">1</span>
              Responsable de la Protección de Datos
            </h4>
            <p className="pl-8 text-gray-600">
              <strong>Hotel Don Bosco</strong>, con domicilio en Av. Don Bosco #200, Barrio de María Auxiliadora, San Cristóbal de las Casas, Chiapas, México, es el responsable del tratamiento y protección de los datos personales que nos proporcione.
            </p>
          </section>

          {/* Sección 2 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">2</span>
              Datos Personales Recabados
            </h4>
            <p className="pl-8 text-gray-600 mb-2">
              Para brindarle nuestros servicios de hospedaje y gestión de reservaciones, solicitamos los siguientes datos:
            </p>
            <ul className="pl-12 list-disc space-y-1 text-gray-600">
              <li>Nombre completo del titular de la reserva.</li>
              <li>Número de teléfono móvil o WhatsApp de contacto.</li>
              <li>Correo electrónico.</li>
              <li>Fechas de entrada (check-in) y salida (check-out).</li>
              <li>Número de huéspedes (adultos y niños).</li>
              <li>Datos de facturación (en caso de requerir comprobante fiscal).</li>
            </ul>
          </section>

          {/* Sección 3 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">3</span>
              Finalidad del Tratamiento de Datos
            </h4>
            <div className="pl-8 space-y-2 text-gray-600">
              <p><strong>Finalidades Primarias:</strong></p>
              <ul className="pl-4 list-disc space-y-1">
                <li>Gestión, confirmación y procesamiento de reservaciones de habitaciones.</li>
                <li>Atención personalizada mediante nuestros canales de contacto oficiales.</li>
                <li>Emisión de facturas y registros de check-in / check-out.</li>
              </ul>
              <p className="pt-2"><strong>Finalidades Secundarias:</strong></p>
              <ul className="pl-4 list-disc space-y-1">
                <li>Evaluación de la calidad en el servicio.</li>
                <li>Envío de promociones exclusivas (por ejemplo, promociones 2x1 en hospedaje de niños).</li>
              </ul>
            </div>
          </section>

          {/* Sección 4 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">4</span>
              Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
            </h4>
            <p className="pl-8 text-gray-600">
              Usted tiene derecho a conocer qué datos personales tenemos, para qué los utilizamos y las condiciones de uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información (Rectificación), su eliminación (Cancelación) u oponerse al uso de sus datos para fines específicos (Oposición).
            </p>
            <p className="pl-8 text-gray-600 mt-2">
              Para ejercer cualquiera de sus derechos ARCO, envíe una solicitud a nuestro correo electrónico: <a href="mailto:Hotel.Don.Bosco@gmail.com" className="text-colonial-terracota font-semibold underline">Hotel.Don.Bosco@gmail.com</a> o contáctenos al <span className="font-semibold text-colonial-madera">+52 967 150 5457</span>.
            </p>
          </section>

          {/* Sección 5 */}
          <section>
            <h4 className="font-serif font-bold text-base text-colonial-madera mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-colonial-terracota/15 text-colonial-terracota flex items-center justify-center text-xs">5</span>
              Modificaciones al Aviso de Privacidad
            </h4>
            <p className="pl-8 text-gray-600">
              El presente aviso de privacidad puede sufrir modificaciones, cambios o actualizaciones derivadas de nuevos requerimientos legales o de nuestras propias necesidades operativas. Cualquier modificación estará disponible públicamente en este sitio web.
            </p>
          </section>

        </div>

        {/* Footer del Modal */}
        <div className="sticky bottom-0 bg-gray-50 p-4 border-t border-gray-100 text-right rounded-b-3xl">
          <button
            onClick={onClose}
            className="bg-colonial-terracota hover:bg-colonial-terracota/90 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}
