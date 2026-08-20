import { Utensils, Car, Gamepad2, Trees, HeartHandshake, Coffee, Check } from 'lucide-react';

export default function Amenities() {
  const services = [
    {
      id: 1,
      icon: <Utensils className="w-6 h-6" />,
      title: "Desayuno de Cortesía",
      description: "Delicioso desayuno sencillo incluido sin costo extra en nuestro acogedor restaurante."
    },
    {
      id: 2,
      icon: <Car className="w-6 h-6" />,
      title: "Estacionamiento 24 hrs",
      description: "Espacio seguro y gratuito dentro de las instalaciones durante toda tu estancia."
    },
    {
      id: 3,
      icon: <Gamepad2 className="w-6 h-6" />,
      title: "Billar y Futbolito",
      description: "Salón de juegos para el entretenimiento familiar y de grupo (con costo adicional)."
    },
    {
      id: 4,
      icon: <Trees className="w-6 h-6" />,
      title: "Jardín de Estar y Juegos",
      description: "Amplios espacios al aire libre rodeados de plantas y áreas infantiles para relajarse."
    },
    {
      id: 5,
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Atención Personalizada",
      description: "Trato cálido y atento por parte de nuestro personal receptivo durante las 24 horas."
    },
    {
      id: 6,
      icon: <Coffee className="w-6 h-6" />,
      title: "Restaurante del Hotel",
      description: "Pequeño área de restaurante acogedora para disfrutar tus desayunos frescos."
    }
  ];

  const breakfastItems = [
    "Huevos combinados al gusto",
    "Frijoles refritos tradicionales",
    "Chilaquiles",
    "Salsa casera",
    "Tortillas de maíz recién hechas",
    "Café caliente o té"
  ];

  return (
    <section className="w-full bg-white py-20 px-6" id="servicios">
      <div className="max-w-7xl mx-auto">
        
        {/* Título de la sección */}
        <div className="text-center mb-16">
          <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-2">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-colonial-madera mb-4">
            Todo para tu Confort
          </h2>
          <div className="w-20 h-1 bg-colonial-terracota mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
            Disfruta de nuestras instalaciones y servicios diseñados para hacer de tu viaje a San Cristóbal una experiencia inolvidable.
          </p>
        </div>

        {/* Cuadrícula de Servicios Principales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="flex items-start gap-4 p-6 bg-colonial-crema/40 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-white border border-gray-100/80 group"
            >
              {/* Contenedor del ícono */}
              <div className="w-12 h-12 bg-colonial-terracota/10 border border-colonial-terracota/20 text-colonial-terracota rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-colonial-terracota group-hover:text-white group-hover:scale-105 shadow-sm">
                {service.icon}
              </div>
              
              <div>
                <h3 className="font-serif font-bold text-lg text-colonial-madera mb-1.5 group-hover:text-colonial-terracota transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-sm font-sans leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bloque Destacado: Menú de Desayuno Incluido */}
        <div className="bg-gradient-to-r from-colonial-crema/80 via-white to-colonial-crema/80 rounded-3xl p-8 border border-colonial-terracota/20 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-colonial-terracota/10 text-colonial-terracota text-xs font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border border-colonial-terracota/20">
                <Coffee className="w-3.5 h-3.5" />
                <span>Incluido en tu hospedaje</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-colonial-madera mb-2">
                Menú de Desayuno Sencillo de Cortesía
              </h3>
              <p className="text-gray-600 text-sm font-sans leading-relaxed">
                Todas nuestras reservaciones incluyen sin costo adicional un desayuno casero preparado al momento en nuestro pequeño restaurante.
              </p>
            </div>

            <div className="w-full md:w-auto bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm">
              <span className="text-xs font-serif font-bold text-colonial-madera block mb-3 uppercase tracking-wider border-b border-gray-100 pb-1.5">
                El Desayuno Incluye:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-gray-700">
                {breakfastItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-colonial-terracota shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
