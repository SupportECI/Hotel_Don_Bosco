import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import futbolito from "../assets/futbolito.webp";
import desayuno from "../assets/desayuno.webp";
import restaurante from "../assets/restaurant.webp";
import sala from "../assets/sala.webp";
import estacionamiento from "../assets/estacionamiento.webp";

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const images = [
    { src: restaurante, title: "Restaurante Colonial" },
    { src: desayuno, title: "Desayuno Tradicional" },
    { src: estacionamiento, title: "Estacionamiento Privado" },
    { src: sala, title: "Sala de Estar & Patios" },
    { src: futbolito, title: "Área de Juegos & Futbolito" },
  ];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Autoplay continuo y suave cada 4.5 segundos
  useEffect(() => {
    if (isLightboxOpen) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isLightboxOpen, handleNext]);

  // Navegación por teclado (flechas y escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape' && isLightboxOpen) setIsLightboxOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, isLightboxOpen]);

  // Soporte de gestos táctiles en móviles
  const minSwipeDistance = 45;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  return (
    <section className="w-full bg-colonial-crema/60 py-20 px-4 sm:px-6" id="galeria">
      <div className="max-w-5xl mx-auto">
        
        {/* Encabezado minimalista */}
        <div className="text-center mb-10">
          <span className="text-colonial-terracota font-sans font-semibold text-xs uppercase tracking-widest block mb-2">
            Galería de Fotos
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-colonial-madera mb-3">
            Nuestros Espacios
          </h2>
          <div className="w-16 h-0.5 bg-colonial-terracota mx-auto rounded-full"></div>
        </div>

        {/* Carrusel Minimalista */}
        <div 
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-colonial-madera cursor-pointer select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onClick={() => setIsLightboxOpen(true)}
        >
          {/* Diapositivas */}
          <div className="relative h-[360px] sm:h-[460px] md:h-[520px] w-full overflow-hidden">
            {images.map((img, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradiente sutil inferior */}
                  <div className="absolute inset-0 bg-gradient-to-t from-colonial-madera/85 via-colonial-madera/20 to-transparent"></div>

                  {/* Título e indicador de foto en la parte inferior */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between">
                    <div>
                      <h3 className="text-xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                        {img.title}
                      </h3>
                    </div>
                    <span className="text-xs sm:text-sm font-sans text-colonial-crema/80 font-medium tracking-widest">
                      {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flechas de navegación elegantes y discretas */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Foto anterior"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 hover:bg-colonial-terracota text-white backdrop-blur-sm flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Foto siguiente"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 hover:bg-colonial-terracota text-white backdrop-blur-sm flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Indicadores / Puntos minimalistas */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir a foto ${index + 1}`}
              className={`transition-all duration-300 rounded-full h-1.5 cursor-pointer ${
                index === currentIndex 
                  ? "w-8 bg-colonial-terracota" 
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

      </div>

      {/* Visor en pantalla completa minimalista */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-colonial-terracota text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>

          <div 
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={images[currentIndex].src} 
              alt={images[currentIndex].title} 
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h4 className="text-white font-serif font-bold text-lg">
                {images[currentIndex].title}
              </h4>
              <p className="text-gray-400 text-xs mt-1">
                {currentIndex + 1} de {images.length}
              </p>
            </div>

            <button 
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-colonial-terracota text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button 
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-colonial-terracota text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
