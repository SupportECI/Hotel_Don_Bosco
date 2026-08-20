import hero from '../assets/hero.webp';
import { Calendar, BedDouble, Wifi, Coffee, MapPin, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] pt-24 pb-12 flex flex-col justify-between overflow-hidden" id="inicio">
      {/* Imagen de Fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transform scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url(${hero})` }}
      ></div>

      {/* Overlays Graduados */}
      <div className="absolute inset-0 bg-gradient-to-t from-colonial-madera via-colonial-madera/75 to-colonial-madera/50 z-10"></div>

      {/* Contenido Principal */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 my-auto pt-12 text-center flex flex-col items-center">
        
        {/* Badge Insignia */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-colonial-terracota/20 border border-colonial-terracota/40 backdrop-blur-md text-colonial-crema text-xs md:text-sm font-sans font-medium mb-6 animate-pulse">
          <MapPin className="w-4 h-4 text-colonial-terracota" />
          <span>San Cristóbal de las Casas, Chiapas</span>
        </div>

        {/* Título Principal */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-colonial-crema mb-6 tracking-tight max-w-4xl leading-tight drop-shadow-lg">
          BIENVENIDO A <span className="text-colonial-terracota">HOTEL DON BOSCO</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-colonial-crema/90 text-base md:text-xl font-sans max-w-2xl mb-10 leading-relaxed drop-shadow">
          Tradición colonial, calidez y confort en el corazón de Chiapas. Vive una experiencia inolvidable de descanso e historia.
        </p>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href={`https://wa.me/529671505457?text=${encodeURIComponent(
              "¡Hola! Me gustaría realizar una reservación en Hotel Don Bosco, San Cristóbal de las Casas. ¿Me podrían dar información de disponibilidad?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-colonial-terracota hover:bg-colonial-terracota/90 text-white flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-sans font-semibold text-base shadow-xl hover:shadow-colonial-terracota/30 transition-all hover:-translate-y-0.5"
          >
            <Calendar className="w-5 h-5" />
            <span>Reservar por WhatsApp</span>
          </a>
          <a
            href="#habitaciones"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-sans font-semibold text-base transition-all hover:-translate-y-0.5"
          >
            <BedDouble className="w-5 h-5" />
            <span>Ver Habitaciones</span>
          </a>
        </div>

      </div>

      {/* Barra de Destacados Inferior (Inspirada en Palmeyras Inn) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-colonial-crema font-sans text-xs md:text-sm">
          <div className="flex items-center justify-center gap-3 p-2 text-center md:text-left">
            <Wifi className="w-5 h-5 text-colonial-terracota shrink-0" />
            <span>Wi-Fi de Alta Velocidad</span>
          </div>
          <div className="flex items-center justify-center gap-3 p-2 text-center md:text-left">
            <Coffee className="w-5 h-5 text-colonial-terracota shrink-0" />
            <span>Desayuno Tradicional</span>
          </div>
          <div className="flex items-center justify-center gap-3 p-2 text-center md:text-left">
            <Clock className="w-5 h-5 text-colonial-terracota shrink-0" />
            <span>Recepción 24 Horas</span>
          </div>
        </div>
      </div>

    </section>
  );
}
