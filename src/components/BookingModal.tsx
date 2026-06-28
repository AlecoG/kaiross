import React, { useState } from 'react';
import { ServiceItem, BookingDetails } from '../types';
import { barberList } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  onBookSuccess: (details: BookingDetails) => void;
  initialServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  services,
  onBookSuccess,
  initialServiceId,
}) => {
  const [selectedService, setSelectedService] = useState(initialServiceId || services[0]?.id || '');
  const [selectedBarber, setSelectedBarber] = useState(barberList[0].name);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('11:00');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    onBookSuccess({
      serviceId: selectedService,
      barber: selectedBarber,
      date,
      time,
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
    });
    onClose();
  };

  const currentSvc = services.find((s) => s.id === selectedService) || services[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#ffffff] rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#e3e3de] relative overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#757870] hover:text-[#1a1c19] transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="mb-6">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-[#645e52]">Reserva Exclusiva</span>
          <h2 className="font-headline text-[32px] text-[#384532] tracking-tight">Reservar Turno</h2>
          <p className="text-sm text-[#444841] mt-1">Selecciona tu ritual y profesional preferido.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Selector */}
          <div>
            <label className="block font-label text-xs uppercase tracking-wider text-[#384532] mb-2">
              Servicio
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3.5 text-[#1a1c19] font-body text-[15px] focus:outline-none focus:border-[#384532]"
            >
              {services.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {svc.name} — ${svc.price.toFixed(2)} ({svc.duration})
                </option>
              ))}
            </select>
          </div>

          {/* Barber Selector */}
          <div>
            <label className="block font-label text-xs uppercase tracking-wider text-[#384532] mb-2">
              Barbero / Especialista
            </label>
            <div className="grid grid-cols-3 gap-2">
              {barberList.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBarber(b.name)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedBarber === b.name
                      ? 'bg-[#384532] text-white border-[#384532] font-semibold shadow-md'
                      : 'bg-[#fafaf4] text-[#444841] border-[#c5c8be] hover:border-[#384532]'
                  }`}
                >
                  <p className="text-xs truncate">{b.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-xs uppercase tracking-wider text-[#384532] mb-2">
                Fecha
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-[#1a1c19] font-body text-[15px] focus:outline-none focus:border-[#384532]"
                required
              />
            </div>
            <div>
              <label className="block font-label text-xs uppercase tracking-wider text-[#384532] mb-2">
                Horario
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-[#1a1c19] font-body text-[15px] focus:outline-none focus:border-[#384532]"
              >
                {['09:00', '10:00', '11:00', '12:00', '14:00', '15:30', '17:00', '18:30', '19:30'].map((t) => (
                  <option key={t} value={t}>{t} HS</option>
                ))}
              </select>
            </div>
          </div>

          {/* Client Info */}
          <div className="space-y-3 pt-2 border-t border-[#e3e3de]">
            <div>
              <input
                type="text"
                placeholder="Nombre Completo *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-[#1a1c19] font-body placeholder:text-[#757870] focus:outline-none focus:border-[#384532]"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="tel"
                placeholder="Teléfono *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-[#1a1c19] font-body placeholder:text-[#757870] focus:outline-none focus:border-[#384532]"
                required
              />
              <input
                type="email"
                placeholder="Email (Opcional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-[#1a1c19] font-body placeholder:text-[#757870] focus:outline-none focus:border-[#384532]"
              />
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-[#d8e7cc]/40 p-4 rounded-xl flex items-center justify-between border border-[#bccbb1]/40">
            <div>
              <p className="text-xs text-[#384532] font-semibold uppercase tracking-wider">Total a abonar en el estudio</p>
              <p className="text-xs text-[#444841]">{currentSvc?.name}</p>
            </div>
            <p className="font-headline text-[24px] font-bold text-[#384532]">${currentSvc?.price.toFixed(2)}</p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#384532] text-white py-4 rounded-full font-label text-sm uppercase tracking-[0.2em] hover:bg-[#3b4433] transition-all shadow-lg shadow-black/10 active:scale-98"
          >
            Confirmar Turno
          </button>
        </form>
      </div>
    </div>
  );
};
