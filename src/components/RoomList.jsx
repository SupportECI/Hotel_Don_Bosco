import { useState } from 'react';
import { Users, Eye } from 'lucide-react';
import RoomModal from './RoomModal';

import room from '../assets/room.webp';
import room2 from '../assets/room2.webp';

export default function RoomList() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const rooms = [
    {
      id: 1,
      name: "Habitaciones Individuales",
      image: room,
      capacity: "1 Persona",
      description: "Nuestra habitación más amplia, con vista al patio central y detalles en madera tallada a mano.",
      price: "$275 MXN"
    },
    {
      id: 2,
      name: "Habitación Doble",
      image: room2,
      capacity: "2 Personas",
      description: "Ideal para parejas o viajes de negocios. Espacio acogedor con todas las comodidades modernas.",
      price: "$440 MXN"
    },
    {
      id: 3,
      name: "Habitación Triple",
      image: room,
      capacity: "3 Personas",
      description: "Perfecta para amigos o colegas de trabajo. Cuenta con escritorio y excelente iluminación natural.",
      price: "$600 MXN"
    }
  ];

  const habitaciones = [
    {
      id: 4,
      name: "Habitación Cuádruple",
      image: room,
      capacity: "4 Personas",
      description: "Espacio ideal para familias. Amplia y cómoda para un descanso grupal.",
      price: "$710 MXN"
    },
    {
      id: 5,
      name: "Habitación Familiar Quintúple",
      image: room2,
      capacity: "5 Personas",
      description: "La máxima experiencia de lujo y espacio para grupos grandes o familias numerosas.",
      price: "$820 MXN"
    }
  ];

  const RoomCard = ({ item, extraClass = "" }) => (
    <div 
      onClick={() => setSelectedRoom(item)}
      className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 group cursor-pointer ${extraClass}`}
    >
      {/* Contenedor de Imagen con Overlay y Badge */}
      <div className="relative h-60 overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${item.image})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
        
        {/* Badge de Capacidad */}
        <div className="absolute top-4 left-4 bg-colonial-madera/85 backdrop-blur-md text-colonial-crema text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20 shadow-md">
          <Users className="w-3.5 h-3.5 text-colonial-terracota" />
          <span className="font-sans font-medium">{item.capacity}</span>
        </div>
      </div>

      {/* Cuerpo de la Tarjeta */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif font-bold text-xl text-colonial-madera mb-2 group-hover:text-colonial-terracota transition-colors">
          {item.name}
        </h3>
        
        <p className="text-gray-600 font-sans text-sm mb-6 flex-grow leading-relaxed">
          {item.description}
        </p>

        {/* Footer de Tarjeta: Precio y Botón */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs text-gray-400 block font-sans uppercase tracking-wider">Tarifa</span>
            <span className="font-bold text-colonial-madera text-xl font-serif">
              {item.price} <span className="text-xs font-normal font-sans text-gray-500">/ noche</span>
            </span>
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              setSelectedRoom(item);
            }}
            className="bg-colonial-terracota hover:bg-colonial-terracota/90 text-white px-4 py-2.5 rounded-xl text-xs md:text-sm font-sans font-semibold transition-all shadow-md hover:shadow-colonial-terracota/30 flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Ver Detalles</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full bg-colonial-crema/70 py-20 px-6" id="habitaciones">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-2">
            Alojamiento de Primera
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-colonial-madera mb-4">
            Nuestras Habitaciones
          </h2>
          <div className="w-20 h-1 bg-colonial-terracota mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
            Encuentra el espacio perfecto para tu descanso en San Cristóbal de las Casas.
          </p>
        </div>

        {/* Primera Cuadrícula (3 Habitaciones) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((item) => (
            <RoomCard key={item.id} item={item} />
          ))}
        </div>

        {/* Segunda Cuadrícula (2 Habitaciones) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-8 max-w-5xl mx-auto">
          {habitaciones.map((item) => (
            <RoomCard key={item.id} item={item} />
          ))}
        </div>

        {/* Modal de Detalles */}
        <RoomModal 
          room={selectedRoom} 
          onClose={() => setSelectedRoom(null)}
        />

      </div>
    </section>
  );
}