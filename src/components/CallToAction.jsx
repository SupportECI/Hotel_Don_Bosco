import { Calendar, PhoneCall } from 'lucide-react';

export default function CallToAction() {
  return (
    <div className="bg-white py-16 sm:py-20" id="reservar">
      <div className="mx-auto max-w-7xl px-6">
        <div className="bg-gradient-to-r from-colonial-madera via-colonial-madera/95 to-colonial-madera rounded-3xl p-8 sm:p-14 lg:p-16 shadow-2xl relative overflow-hidden border border-colonial-crema/10 text-colonial-crema">
          
          {/* Círculos decorativos de fondo */}
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-colonial-terracota/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-colonial-terracota/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex justify-between items-center gap-8 max-md:flex-col max-sm:items-center max-sm:text-center">
            
            {/* Texto del Call to Action */}
            <div className="max-w-xl">
              <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-2">
                Reserva Directa
              </span>
              <h2 className="text-colonial-crema mb-4 text-3xl md:text-4xl font-serif font-bold leading-tight">
                ¿Listo para vivir la experiencia en San Cristóbal?
              </h2>
              <p className="text-colonial-crema/80 text-base md:text-lg font-sans leading-relaxed">
                Relájate y disfruta de nuestras instalaciones tradicionales. Asegura tu descanso hoy mismo y reserva tu habitación al mejor precio garantizado.
              </p>
            </div>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row items-center gap-4 max-md:w-full shrink-0">
              <a 
                href={`https://wa.me/529671505457?text=${encodeURIComponent(
                  "¡Hola! Deseo consultar disponibilidad para reservar una habitación en Hotel Don Bosco, San Cristóbal de las Casas."
                )}`} 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-colonial-terracota hover:bg-colonial-terracota/90 text-white flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-sans font-semibold text-base shadow-lg hover:shadow-colonial-terracota/30 transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservar por WhatsApp</span>
              </a>
              
              <a 
                href="tel:+529671505457" 
                className="w-full sm:w-auto border-2 border-colonial-crema/30 text-colonial-crema hover:border-colonial-terracota hover:bg-colonial-terracota text-white flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-sans font-semibold text-base transition-all hover:-translate-y-0.5"
              >
                <PhoneCall className="w-5 h-5 text-colonial-terracota" />
                <span>Llamar Ahora</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}