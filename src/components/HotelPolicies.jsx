import { Clock, Baby, Dog, ShieldCheck } from 'lucide-react';

export default function HotelPolicies() {
  const policies = [
    {
      icon: <Clock className="w-6 h-6 text-colonial-terracota" />,
      title: "Horarios de Entrada y Salida",
      badge: "Recepción 24 hrs",
      description: "Entrada libre a cualquier hora del día. La hora de salida (check-out) es a las 12:00 PM (medio día)."
    },
    {
      icon: <Baby className="w-6 h-6 text-colonial-terracota" />,
      title: "Estancia de Niños",
      badge: "Familiar",
      description: "Niños menores de 10 años se hospedan gratis. Si son más de 2 niños, aplica promoción de tarifa 2×1."
    },
    {
      icon: <Dog className="w-6 h-6 text-colonial-terracota" />,
      title: "Mascotas Bienvenidas",
      badge: "Pet Friendly",
      description: "Aceptamos mascotas pequeñas, bajo la completa responsabilidad y cuidado de su dueño."
    }
  ];

  return (
    <section className="w-full bg-colonial-madera text-colonial-crema py-14 px-6 border-y border-colonial-crema/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-colonial-crema/10 gap-4">
          <div>
            <span className="text-colonial-terracota font-sans font-semibold text-xs md:text-sm uppercase tracking-widest block mb-1">
              Información Importante
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">
              Políticas y Servicios Generales
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-sans text-colonial-crema/70 bg-white/5 px-3.5 py-2 rounded-full border border-white/10 self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-colonial-terracota" />
            <span>Transparencia y confort para tu estancia</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {policies.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white/5 hover:bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-colonial-terracota/20 border border-colonial-terracota/30 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-colonial-terracota bg-colonial-terracota/10 px-2.5 py-1 rounded-md border border-colonial-terracota/20">
                    {item.badge}
                  </span>
                </div>
                
                <h3 className="font-serif font-bold text-xl text-white mb-2">
                  {item.title}
                </h3>
                
                <p className="text-sm font-sans text-colonial-crema/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
