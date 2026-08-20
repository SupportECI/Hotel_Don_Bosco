import { useState } from 'react';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import PrivacyModal from './PrivacyModal';
import TermsModal from './TermsModal';
import logo from '../assets/logo_hotel_don_bosco.png';

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  return (
    <footer className="w-full bg-colonial-madera text-colonial-crema pt-16 pb-12 px-6 border-t border-colonial-crema/10 font-sans">
      
      {/* Parte superior del Footer */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-colonial-crema/10 pb-12 mb-8">
        
        {/* Marca y Descripción */}
        <div>
          <div className="flex items-center gap-4 mb-4">
            <img 
              src={logo} 
              alt="Hotel Don Bosco" 
              className="h-24 md:h-32 w-auto object-contain" 
            />
            <span className="hidden md:inline font-serif font-bold text-2xl md:text-3xl tracking-wide">
              Hotel Don Bosco
            </span>
          </div>
          <p className="text-sm text-colonial-crema/70 leading-relaxed max-w-sm">
            Tradición, confort y descanso en el corazón colonial de San Cristóbal de las Casas, Chiapas.
          </p>
        </div>
        
        {/* Enlaces de navegación rápidos */}
        <div>
          <h4 className="font-serif font-bold text-lg text-colonial-crema mb-4 border-b border-colonial-terracota/30 pb-2 inline-block">
            Navegación Rápida
          </h4>
          <ul className="space-y-2.5 text-sm text-colonial-crema/80">
            <li>
              <a href="#inicio" className="hover:text-colonial-terracota transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-colonial-terracota" /> Inicio
              </a>
            </li>
            <li>
              <a href="#servicios" className="hover:text-colonial-terracota transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-colonial-terracota" /> Servicios
              </a>
            </li>
            <li>
              <a href="#habitaciones" className="hover:text-colonial-terracota transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-colonial-terracota" /> Habitaciones
              </a>
            </li>
            <li>
              <a href="#contacto" className="hover:text-colonial-terracota transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-colonial-terracota" /> Ubicación & Contacto
              </a>
            </li>
            <li>
              <a href="#galeria" className="hover:text-colonial-terracota transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-colonial-terracota" /> Galería
              </a>
            </li>
          </ul>
        </div>

        {/* Contacto Directo */}
        <div>
          <h4 className="font-serif font-bold text-lg text-colonial-crema mb-4 border-b border-colonial-terracota/30 pb-2 inline-block">
            Contacto
          </h4>
          <div className="space-y-3 text-sm text-colonial-crema/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-colonial-terracota shrink-0 mt-1" />
              <span>Av. Don Bosco #200 Barrio de María Auxiliadora, San Cristóbal de las Casas, Chiapas</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-colonial-terracota shrink-0" />
              <a 
                href={`https://wa.me/529671505457?text=${encodeURIComponent(
                  "¡Hola! Quisiera ponerme en contacto con Hotel Don Bosco."
                )}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-colonial-terracota transition-colors"
              >
                +52 967 150 5457
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-colonial-terracota shrink-0" />
              <a href="mailto:Hotel.Don.Bosco@gmail.com" className="hover:text-colonial-terracota transition-colors">
                Hotel.Don.Bosco@gmail.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Parte inferior del Footer (Derechos de Autor) */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-colonial-crema/50">
        <p>© 2026 Hotel Don Bosco. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <button 
            onClick={() => setIsPrivacyOpen(true)}
            className="hover:text-colonial-crema transition-colors cursor-pointer text-xs underline-offset-4 hover:underline"
          >
            Aviso de Privacidad
          </button>
          <button 
            onClick={() => setIsTermsOpen(true)}
            className="hover:text-colonial-crema transition-colors cursor-pointer text-xs underline-offset-4 hover:underline"
          >
            Términos y Condiciones
          </button>
        </div>
      </div>

      {/* Modales de Información Legal */}
      <PrivacyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
      />
      <TermsModal 
        isOpen={isTermsOpen} 
        onClose={() => setIsTermsOpen(false)} 
      />

    </footer>
  );
}