import { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import logo from '../assets/logo_hotel_don_bosco.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-colonial-madera/95 backdrop-blur-md border-b border-colonial-crema/10 shadow-lg text-colonial-crema transition-all">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex justify-between items-center">

        {/* Logo y Nombre */}
        <a href="#inicio" className="flex items-center gap-3 md:gap-4 group">
          <img 
            src={logo} 
            alt="Hotel Don Bosco" 
            className="h-24 md:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
          />
          <div className="hidden md:block">
            <span className="font-serif font-bold text-xl md:text-2xl tracking-wide block leading-none">
              Hotel Don Bosco
            </span>
            <span className="text-[10px] md:text-xs text-colonial-crema/60 uppercase tracking-[0.2em] font-sans">
              San Cristóbal de las Casas
            </span>
          </div>
        </a>

        {/* Menú de navegación Desktop */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
          <a href="#inicio" className="hover:text-colonial-terracota transition-colors">Inicio</a>
          <a href="#servicios" className="hover:text-colonial-terracota transition-colors">Servicios</a>
          <a href="#habitaciones" className="hover:text-colonial-terracota transition-colors">Habitaciones</a>
          <a href="#contacto" className="hover:text-colonial-terracota transition-colors">Contacto</a>
          <a href="#galeria" className="hover:text-colonial-terracota transition-colors">Galería</a>
        </nav>

        {/* Botón de Acción Desktop */}
        <div className="hidden md:flex items-center">
          <a 
            href={`https://wa.me/529671505457?text=${encodeURIComponent(
              "¡Hola! Me gustaría realizar una reservación en Hotel Don Bosco. ¿Podrían brindarme información y disponibilidad?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-colonial-terracota hover:bg-colonial-terracota/90 text-white px-5 py-2.5 rounded-xl font-sans font-semibold text-sm transition-all shadow-md hover:shadow-colonial-terracota/30 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Reservar Ahora
          </a>
        </div>

        {/* Botón Hamburguesa Móvil */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg bg-colonial-crema/10 hover:bg-colonial-crema/20 text-colonial-crema transition-colors cursor-pointer"
          aria-label="Abrir menú"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Menú Desplegable Móvil */}
      {isOpen && (
        <div className="md:hidden bg-colonial-madera border-t border-colonial-crema/10 px-6 py-6 space-y-4 font-sans text-base">
          <a 
            href="#inicio" 
            onClick={() => setIsOpen(false)} 
            className="block text-colonial-crema/90 hover:text-colonial-terracota transition-colors py-1"
          >
            Inicio
          </a>
          <a 
            href="#servicios" 
            onClick={() => setIsOpen(false)} 
            className="block text-colonial-crema/90 hover:text-colonial-terracota transition-colors py-1"
          >
            Servicios
          </a>
          <a 
            href="#habitaciones" 
            onClick={() => setIsOpen(false)} 
            className="block text-colonial-crema/90 hover:text-colonial-terracota transition-colors py-1"
          >
            Habitaciones
          </a>
          <a 
            href="#contacto" 
            onClick={() => setIsOpen(false)} 
            className="block text-colonial-crema/90 hover:text-colonial-terracota transition-colors py-1"
          >
            Contacto
          </a>
          <a 
            href="#galeria" 
            onClick={() => setIsOpen(false)} 
            className="block text-colonial-crema/90 hover:text-colonial-terracota transition-colors py-1"
          >
            Galería
          </a>
          <div className="pt-2">
            <a 
              href={`https://wa.me/529671505457?text=${encodeURIComponent(
                "¡Hola! Me gustaría realizar una reservación en Hotel Don Bosco. ¿Podrían brindarme información y disponibilidad?"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full bg-colonial-terracota hover:bg-colonial-terracota/90 text-white py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Reservar Ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}