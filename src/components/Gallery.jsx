import { Camera } from 'lucide-react';
import futbolito from "../assets/futbolito.webp";
import desayuno from "../assets/desayuno.webp";
import restaurante from "../assets/restaurant.webp";
import sala from "../assets/sala.webp";

export default function Gallery() {
  const images = [
    { src: futbolito, title: "Área de Juegos / Futbolito" },
    { src: restaurante, title: "Restaurante Colonial" },
    { src: desayuno, title: "Desayuno Tradicional" },
    { src: sala, title: "Sala de Estar & Patios" },
  ];

  return (
    <section className="w-full bg-colonial-crema/60 py-20 px-6" id="galeria">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-2">
            Galería de Fotos
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-colonial-madera mb-4">
            Nuestros Espacios
          </h2>
          <div className="w-20 h-1 bg-colonial-terracota mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 font-sans text-sm md:text-base leading-relaxed">
            Un vistazo a la calidez, ambiente y tradición que te esperan en Hotel Don Bosco.
          </p>
        </div>

        {/* Grid adaptable */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div 
              key={index} 
              className="h-72 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 relative group cursor-pointer border border-gray-100"
            >
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              ></div>

              {/* Overlay en Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-colonial-madera/90 via-colonial-madera/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="w-10 h-10 bg-colonial-terracota text-white rounded-full flex items-center justify-center mb-3 shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Camera className="w-5 h-5" />
                </div>
                <h3 className="text-white font-serif font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}