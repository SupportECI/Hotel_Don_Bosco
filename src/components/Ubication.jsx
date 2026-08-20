import { MapPin, Phone, Mail, Church, ShoppingBag, Fuel, Pill, Navigation } from 'lucide-react';

export default function Ubication() {
  const landmarks = [
    { icon: <Church className="w-4 h-4 text-colonial-terracota" />, name: "Iglesia María Auxiliadora" },
    { icon: <ShoppingBag className="w-4 h-4 text-colonial-terracota" />, name: "Bodega Aurrera" },
    { icon: <Fuel className="w-4 h-4 text-colonial-terracota" />, name: "Gasolinera" },
    { icon: <Pill className="w-4 h-4 text-colonial-terracota" />, name: "Farmacia Guadalajara" },
  ];

  return (
    <section className="w-full bg-white py-20 px-6" id="contacto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Columna Izquierda: Datos de contacto */}
        <div>
          <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-2">
            Encuéntranos
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-colonial-madera mb-4">
            Ubicación y Contacto
          </h2>
          <div className="w-20 h-1 bg-colonial-terracota mb-6 rounded-full"></div>
          <p className="text-gray-600 mb-8 font-sans leading-relaxed text-sm md:text-base">
            Estamos ubicados estratégicamente cerca de los principales puntos de servicio y atractivos de la zona.
          </p>
          
          <div className="space-y-6 font-sans">
            
            {/* Dirección */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-colonial-crema/50 border border-gray-100 hover:border-colonial-terracota/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-colonial-terracota/10 text-colonial-terracota flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-colonial-madera text-lg mb-1">Dirección</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Av. Don Bosco #200 Barrio de María Auxiliadora, San Cristóbal de las Casas, Chiapas
                </p>
              </div>
            </div>
            
            {/* Teléfono */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-colonial-crema/50 border border-gray-100 hover:border-colonial-terracota/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-colonial-terracota/10 text-colonial-terracota flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-colonial-madera text-lg mb-1">Teléfono / WhatsApp</h3>
                <a 
                  href={`https://wa.me/529671505457?text=${encodeURIComponent(
                    "¡Hola! Quisiera ponerme en contacto con Hotel Don Bosco para obtener información sobre reservaciones."
                  )}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-colonial-terracota font-medium hover:underline text-sm"
                >
                  +52 967 150 5457
                </a>
              </div>
            </div>
            
            {/* Email */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-colonial-crema/50 border border-gray-100 hover:border-colonial-terracota/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-colonial-terracota/10 text-colonial-terracota flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-colonial-madera text-lg mb-1">Correo Electrónico</h3>
                <a href="mailto:Hotel.Don.Bosco@gmail.com" className="text-colonial-terracota font-medium hover:underline text-sm">
                  Hotel.Don.Bosco@gmail.com
                </a>
              </div>
            </div>

            {/* Puntos de Referencia Cercanos */}
            <div className="p-4 rounded-2xl bg-colonial-madera/5 border border-colonial-madera/10">
              <div className="flex items-center gap-2 mb-3">
                <Navigation className="w-4 h-4 text-colonial-terracota" />
                <h4 className="font-serif font-bold text-colonial-madera text-sm uppercase tracking-wider">
                  Lugares de Referencia Cercanos
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-sans text-gray-700">
                {landmarks.map((lm, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white/80 p-2 rounded-xl border border-gray-100">
                    {lm.icon}
                    <span className="font-medium text-gray-800">{lm.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Columna Derecha: Mapa Embed */}
        <div className="w-full h-[520px] bg-colonial-crema rounded-3xl overflow-hidden shadow-xl border border-gray-200 relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.3862884749524!2d-92.63314032538722!3d16.70756682203438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ed455871b08ec7%3A0xea0c6cf31accf69d!2sHotel%20Don%20Bosco!5e0!3m2!1ses!2smx!4v1780941895850!5m2!1ses!2smx" 
            className="w-full h-full border-0" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Hotel Don Bosco"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
