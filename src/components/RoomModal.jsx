import { useState } from 'react';
import { X, Check, Users, Calendar, Wifi, Coffee, Flame, Car, Moon, Tv, Bath, Plus, Minus, Baby } from 'lucide-react';

export default function RoomModal({ room, onClose }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  })();

  const [checkInDate, setCheckInDate] = useState(todayStr);
  const [checkOutDate, setCheckOutDate] = useState(tomorrowStr);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  if (!room) return null;

  const handleCheckInChange = (newIn) => {
    setCheckInDate(newIn);
    if (newIn >= checkOutDate) {
      const nextDay = new Date(newIn + 'T00:00:00');
      nextDay.setDate(nextDay.getDate() + 1);
      setCheckOutDate(nextDay.toISOString().split('T')[0]);
    }
  };

  const setPresetNights = (numNights) => {
    const start = checkInDate ? new Date(checkInDate + 'T00:00:00') : new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + numNights);
    setCheckOutDate(end.toISOString().split('T')[0]);
  };

  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 1;
    const start = new Date(checkInDate + 'T00:00:00');
    const end = new Date(checkOutDate + 'T00:00:00');
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();

  const formatDateFriendly = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    const dateObj = new Date(year, month - 1, day);
    return dateObj.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const numericPrice = parseInt(room.price?.replace(/[^0-9]/g, '') || '0', 10);
  const totalPrice = numericPrice * nights;

  // Promoción 2x1 en niños: cada 2 niños cuentan como 1 cobrado
  const paidChildren = Math.ceil(children / 2);
  const childrenPromoText = children >= 2 ? ` (Promo 2x1: ${paidChildren} ${paidChildren === 1 ? 'cobrado' : 'cobrados'})` : '';
  const guestsText = `${adults} ${adults === 1 ? 'Adulto' : 'Adultos'}${children > 0 ? `, ${children} ${children === 1 ? 'Niño' : 'Niños'}${childrenPromoText}` : ''}`;

  const whatsappMsg = `¡Hola Hotel Don Bosco! 🏨
Me gustaría consultar disponibilidad para reservar:

📌 *Habitación:* ${room.name || "Habitación Colonial"}
👥 *Huéspedes:* ${guestsText}
📅 *Llegada:* ${formatDateFriendly(checkInDate)}
📅 *Salida:* ${formatDateFriendly(checkOutDate)}
🌙 *Estancia:* ${nights} ${nights === 1 ? 'noche' : 'noches'}
💰 *Tarifa noche:* ${room.price}
${totalPrice > 0 ? `💵 *Total estimado:* $${totalPrice.toLocaleString('es-MX')} MXN\n` : ''}
¿Tienen disponibilidad para estas fechas?`;

  const features = [
    { icon: <Flame className="w-4 h-4 text-colonial-terracota" />, text: "Agua caliente 24 hrs" },
    { icon: <Bath className="w-4 h-4 text-colonial-terracota" />, text: "Baño privado" },
    { icon: <Tv className="w-4 h-4 text-colonial-terracota" />, text: "TV por cable" },
    { icon: <Wifi className="w-4 h-4 text-colonial-terracota" />, text: "Wi-Fi de alta velocidad" },
    { icon: <Coffee className="w-4 h-4 text-colonial-terracota" />, text: "Desayuno de cortesía" },
    { icon: <Car className="w-4 h-4 text-colonial-terracota" />, text: "Estacionamiento gratuito" },
  ];

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-colonial-madera/70 backdrop-blur-md animate-fadeIn cursor-pointer"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-gray-100 cursor-default"
      >
        
        {/* Botón de Cierre */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/90 hover:bg-white text-colonial-madera w-10 h-10 rounded-full flex items-center justify-center shadow-md z-10 transition-transform hover:scale-105 cursor-pointer border border-gray-200"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Imagen de Habitación */}
        <div 
          className="h-56 sm:h-72 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${room.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent"></div>
          <div className="absolute bottom-4 left-6 bg-colonial-madera/90 backdrop-blur-md text-colonial-crema text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20 shadow-md">
            <Users className="w-3.5 h-3.5 text-colonial-terracota" />
            <span className="font-sans font-medium">{room.capacity}</span>
          </div>
        </div>

        {/* Detalles */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-serif font-bold text-colonial-madera">
                {room.name || "Habitación Colonial"}
              </h3>
              <span className="text-xs text-colonial-terracota font-sans font-semibold uppercase tracking-wider">
                Hotel Don Bosco
              </span>
            </div>
            <div className="sm:text-right bg-colonial-crema/60 px-4 py-2 rounded-2xl border border-gray-100/80">
              <p className="text-2xl font-serif font-bold text-colonial-terracota">{room.price}</p>
              <p className="text-xs text-gray-500 font-sans">por noche</p>
            </div>
          </div>

          <p className="text-gray-600 font-sans leading-relaxed mb-6 text-sm md:text-base">
            {room.description}
          </p>

          {/* Panel Interactivo de Reserva */}
          <div className="mb-6 bg-gradient-to-br from-colonial-crema/60 to-colonial-crema/30 p-5 sm:p-6 rounded-3xl border border-colonial-terracota/20 shadow-sm">
            
            {/* Header del Panel */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-colonial-terracota/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-colonial-terracota" />
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-colonial-madera">
                    Planifica tu Estancia
                  </h4>
                  <p className="text-[11px] text-gray-500 font-sans">Selecciona fechas y número de huéspedes</p>
                </div>
              </div>

              {/* Botones de Presets de Noches */}
              <div className="hidden sm:flex items-center gap-1.5 bg-white/80 p-1 rounded-xl border border-gray-200/60 text-xs font-sans">
                <span className="text-[10px] font-semibold text-gray-400 px-1.5 uppercase">Rápido:</span>
                {[1, 2, 3, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPresetNights(n)}
                    className={`px-2 py-0.5 rounded-lg text-xs font-medium transition-all ${
                      nights === n 
                        ? 'bg-colonial-terracota text-white shadow-sm' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {n} {n === 1 ? 'noche' : 'noches'}
                  </button>
                ))}
              </div>
            </div>

            {/* Fechas: Check-in / Check-out */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-xs hover:border-colonial-terracota/50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-sans font-semibold text-colonial-madera flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                    Check-in (Entrada)
                  </label>
                  <span className="text-[10px] text-gray-400 font-sans">a partir de 15:00</span>
                </div>
                <input 
                  type="date"
                  min={todayStr}
                  value={checkInDate}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 focus:outline-none focus:bg-white focus:border-colonial-terracota font-sans cursor-pointer transition-all"
                />
                <p className="text-[11px] text-colonial-terracota font-medium mt-1.5 capitalize font-sans">
                  {formatDateFriendly(checkInDate)}
                </p>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-xs hover:border-colonial-terracota/50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-sans font-semibold text-colonial-madera flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-colonial-terracota inline-block"></span>
                    Check-out (Salida)
                  </label>
                  <span className="text-[10px] text-gray-400 font-sans">hasta 12:00</span>
                </div>
                <input 
                  type="date"
                  min={checkInDate || todayStr}
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 focus:outline-none focus:bg-white focus:border-colonial-terracota font-sans cursor-pointer transition-all"
                />
                <p className="text-[11px] text-colonial-terracota font-medium mt-1.5 capitalize font-sans">
                  {formatDateFriendly(checkOutDate)}
                </p>
              </div>
            </div>

            {/* Selección de Huéspedes (Adultos y Niños) */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200/80 mb-4 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-colonial-terracota" />
                <span className="text-xs font-serif font-bold text-colonial-madera uppercase tracking-wider">
                  Número de Huéspedes
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Contador Adultos */}
                <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-colonial-madera" />
                      <span className="text-xs font-semibold text-colonial-madera font-sans">Adultos</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-sans">Mayores de 12 años</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      disabled={adults <= 1}
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 flex items-center justify-center disabled:opacity-40 hover:bg-colonial-terracota hover:text-white hover:border-colonial-terracota transition-all cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-bold text-colonial-madera font-sans">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(8, adults + 1))}
                      disabled={adults >= 8}
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 flex items-center justify-center disabled:opacity-40 hover:bg-colonial-terracota hover:text-white hover:border-colonial-terracota transition-all cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Contador Niños */}
                <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Baby className="w-3.5 h-3.5 text-colonial-madera" />
                      <span className="text-xs font-semibold text-colonial-madera font-sans">Niños</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-sans">0 a 11 años</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      disabled={children <= 0}
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 flex items-center justify-center disabled:opacity-40 hover:bg-colonial-terracota hover:text-white hover:border-colonial-terracota transition-all cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-bold text-colonial-madera font-sans">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren(Math.min(6, children + 1))}
                      disabled={children >= 6}
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 flex items-center justify-center disabled:opacity-40 hover:bg-colonial-terracota hover:text-white hover:border-colonial-terracota transition-all cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Indicador Promoción 2x1 en Niños */}
              {children > 0 && (
                <div className="mt-3 p-2.5 bg-colonial-crema/70 border border-colonial-terracota/30 rounded-xl text-xs font-sans flex items-center justify-between text-colonial-madera animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="bg-colonial-terracota text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-md shadow-xs">
                      Promo 2×1
                    </span>
                    <span className="font-medium">
                      {children >= 2 
                        ? `¡Aplica 2x1! ${children} niños ➔ se ${paidChildren === 1 ? 'cobra 1 niño' : `cobran ${paidChildren} niños`}`
                        : `1 niño seleccionado. ¡Agrega otro gratis con la promo 2x1!`}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Resumen de la Estancia */}
            <div className="pt-3 border-t border-colonial-terracota/15 flex flex-wrap items-center justify-between text-xs sm:text-sm font-sans text-gray-700 gap-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-gray-200 shadow-2xs">
                  <Moon className="w-3.5 h-3.5 text-colonial-terracota" />
                  <span><strong className="text-colonial-madera">{nights}</strong> {nights === 1 ? 'noche' : 'noches'}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-gray-200 shadow-2xs">
                  <Users className="w-3.5 h-3.5 text-colonial-terracota" />
                  <span className="text-colonial-madera font-semibold">{guestsText}</span>
                </div>
              </div>

              {totalPrice > 0 && (
                <div className="bg-colonial-terracota/10 px-3 py-1 rounded-xl border border-colonial-terracota/30 flex items-center gap-1.5">
                  <span className="text-gray-600 text-xs">Total:</span>
                  <strong className="text-colonial-terracota font-serif text-base">${totalPrice.toLocaleString('es-MX')} MXN</strong>
                </div>
              )}
            </div>
          </div>

          {/* Características Incluidas */}
          <div className="mb-8">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-gray-400 mb-3 font-sans">
              Servicios Incluidos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feat, index) => (
                <div key={index} className="flex items-center gap-2.5 p-2.5 bg-colonial-crema/40 rounded-xl text-sm text-gray-700 font-sans border border-gray-100/60">
                  <div className="w-6 h-6 rounded-full bg-colonial-terracota/10 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-colonial-terracota" />
                  </div>
                  <span>{feat.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Botón Reservar */}
          <a
            href={`https://wa.me/529671505457?text=${encodeURIComponent(whatsappMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-colonial-terracota hover:bg-colonial-terracota/90 text-white py-4 rounded-2xl font-sans font-bold text-base transition-all shadow-lg hover:shadow-colonial-terracota/30 flex items-center justify-center gap-2 text-center group cursor-pointer"
          >
            <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Reservar Por WhatsApp ({nights} {nights === 1 ? 'noche' : 'noches'})</span>
          </a>
        </div>

      </div>
    </div>
  );
}

