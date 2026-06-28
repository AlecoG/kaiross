import React, { useState } from 'react';
import { ServiceItem, ScreenType } from '../types';
import { KairosLogo } from '../components/KairosLogo';

interface InicioScreenProps {
  services: ServiceItem[];
  onOpenBooking: (serviceId?: string) => void;
  onNavigate: (screen: ScreenType, anchor?: string) => void;
}

export const InicioScreen: React.FC<InicioScreenProps> = ({
  services,
  onOpenBooking,
  onNavigate,
}) => {
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;
    setContactSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#384532] text-white">
        <div className="absolute inset-0 z-0 pattern-bg opacity-30 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#4f5d48] to-transparent opacity-50 z-10 pointer-events-none"></div>
        
        <div className="relative z-20 text-center px-5 max-w-4xl flex flex-col items-center my-auto py-16">
          <KairosLogo className="h-28 md:h-44 text-[#ffffff] mb-8 drop-shadow-xl hover:scale-105 transition-transform duration-500" />
          <h1 className="font-headline text-[32px] md:text-[64px] text-white mb-8 tracking-tight font-bold leading-tight">
            Estilo Atemporal, <br />
            <span className="italic font-normal text-[#d8e7cc]">Cuidado Moderno</span>
          </h1>
          <p className="font-body text-[18px] text-white/80 max-w-2xl mx-auto mb-12 uppercase tracking-widest leading-relaxed">
            Redefiniendo el ritual del grooming masculino en el corazón de la ciudad.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center w-full max-w-md">
            <button
              onClick={() => onOpenBooking()}
              className="w-full md:w-auto bg-[#d8e7cc] text-[#121f0e] px-12 py-4 rounded-full font-label text-[14px] uppercase tracking-widest hover:bg-[#dce6ce] transition-all duration-300 shadow-lg shadow-black/10 font-bold active:scale-95"
            >
              Reservar Turno
            </button>
            <a
              href="#servicios"
              className="w-full md:w-auto border border-[#d8e7cc] text-[#d8e7cc] px-12 py-4 rounded-full font-label text-[14px] uppercase tracking-widest hover:bg-[#d8e7cc] hover:text-[#121f0e] transition-all duration-300 text-center font-bold"
            >
              Nuestros Servicios
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce pointer-events-none">
          <span className="material-symbols-outlined text-[#d8e7cc] text-3xl">expand_more</span>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-[120px] px-5 md:px-16 bg-[#fafaf4]" id="servicios">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="md:w-1/2">
              <span className="font-label text-[14px] text-[#645e52] uppercase tracking-[0.2em] mb-4 block font-bold">
                Excelencia
              </span>
              <h2 className="font-headline text-[32px] md:text-[64px] text-[#384532] font-bold tracking-tight">
                Nuestros Servicios
              </h2>
            </div>
            <p className="md:w-1/3 text-[#444841] font-body text-[18px] pb-2 leading-relaxed">
              Cada servicio es un ritual diseñado para el caballero moderno, combinando técnicas clásicas con precisión contemporánea.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.slice(0, 3).map((svc) => (
              <div
                key={svc.id}
                onClick={() => onOpenBooking(svc.id)}
                className="group bg-[#ffffff] p-10 rounded-2xl shadow-sm border border-[#c5c8be]/30 hover:border-[#384532] transition-all duration-500 hover-lift flex flex-col h-full cursor-pointer"
              >
                <div className="mb-8 p-4 bg-[#d8e7cc]/20 inline-block rounded-xl self-start">
                  <span className="material-symbols-outlined text-4xl text-[#384532] group-hover:scale-110 transition-transform">
                    {svc.icon}
                  </span>
                </div>
                <h3 className="font-headline text-[28px] mb-4 text-[#1a1c19] font-semibold">{svc.name}</h3>
                <p className="text-[#444841] mb-8 flex-grow text-base leading-relaxed">{svc.description}</p>
                <div className="flex justify-between items-center border-t border-dotted border-[#c5c8be] pt-6">
                  <span className="font-label text-sm tracking-widest text-[#645e52] font-semibold">{svc.duration}</span>
                  <span className="font-headline text-2xl text-[#384532] font-bold">${svc.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Philosophy Section */}
      <section className="py-[120px] px-5 md:px-16 bg-[#eeeee9] overflow-hidden" id="galeria">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="font-label text-[14px] text-[#645e52] uppercase tracking-[0.2em] block font-bold">
                Nuestra Filosofía
              </span>
              <h2 className="font-headline text-[40px] md:text-[64px] text-[#384532] mb-8 leading-tight font-bold">
                El arte del <br />
                <span className="italic text-[#384532]/80 font-normal">tiempo detenido.</span>
              </h2>
              <p className="text-[18px] text-[#444841] leading-relaxed">
                Kairos Barber Studio nació de la visión de fusionar la herencia de las antiguas barberías europeas con la sofisticación del diseño minimalista moderno.
              </p>
              <div className="bg-[#f4f4ee] p-8 rounded-2xl border-l-4 border-[#384532]">
                <p className="text-[18px] text-[#384532] italic font-medium leading-relaxed">
                  "No solo cortamos cabello; esculpimos identidades y brindamos un refugio de tranquilidad para el hombre que valora su tiempo."
                </p>
              </div>
              <button
                onClick={() => onOpenBooking()}
                className="font-label text-[14px] uppercase border-b-2 border-[#384532] pb-2 text-[#384532] hover:text-[#645e52] hover:border-[#645e52] transition-all mt-4 font-bold tracking-wider"
              >
                CONOCE A NUESTROS BARBEROS
              </button>
            </div>

            {/* Typographic Visual Anchor */}
            <div className="relative w-full aspect-square bg-[#384532] rounded-[3rem] p-12 flex flex-col items-center justify-center overflow-hidden shadow-xl">
              <div className="absolute inset-0 pattern-bg opacity-20"></div>
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#d8e7cc] opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#dce6ce] opacity-10 rounded-full blur-3xl"></div>
              <div className="relative z-10 text-center space-y-8">
                <span className="material-symbols-outlined text-[96px] text-[#d8e7cc] font-light">
                  hourglass_empty
                </span>
                <div className="space-y-4">
                  <h3 className="font-headline text-4xl text-white tracking-widest font-bold">K A I R O S</h3>
                  <p className="font-label text-[#d8e7cc] uppercase tracking-[0.3em] text-sm">El Momento Oportuno</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="py-[120px] px-5 md:px-16 bg-[#fafaf4]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div>
                <h2 className="font-headline text-[32px] md:text-[40px] text-[#384532] mb-6 font-bold">
                  Ubicación & Contacto
                </h2>
                <p className="text-[#444841] text-[18px] max-w-md leading-relaxed">
                  Visítanos en nuestro santuario de grooming. Atendemos exclusivamente con cita previa para garantizar tu experiencia.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-label text-[#645e52] uppercase tracking-widest text-sm font-bold">Dirección</h4>
                  <p className="text-base text-[#1a1c19]">Av. de la Elegancia 1234<br />Barrio de las Artes, CABA</p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-label text-[#645e52] uppercase tracking-widest text-sm font-bold">Horarios</h4>
                  <ul className="space-y-2 text-base text-[#444841]">
                    <li className="flex justify-between border-b border-[#c5c8be]/30 pb-2">
                      <span>Lun - Vie:</span> <span className="font-medium text-[#1a1c19]">09:00 - 20:00</span>
                    </li>
                    <li className="flex justify-between border-b border-[#c5c8be]/30 pb-2">
                      <span>Sábados:</span> <span className="font-medium text-[#1a1c19]">10:00 - 18:00</span>
                    </li>
                    <li className="flex justify-between text-[#ba1a1a] font-medium pt-1">
                      <span>Domingos:</span> <span>Cerrado</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-label text-[#645e52] uppercase tracking-widest text-sm font-bold">Teléfono</h4>
                  <p className="text-base text-[#1a1c19]">+54 11 5555-0192</p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-label text-[#645e52] uppercase tracking-widest text-sm font-bold">Email</h4>
                  <p className="text-base text-[#1a1c19]">hello@kairos.com</p>
                </div>
              </div>

              {/* Contact form well */}
              <div className="pt-8 bg-[#eeeee9] p-8 rounded-2xl border border-[#c5c8be]/40 relative">
                {contactSuccess && (
                  <div className="mb-4 p-4 bg-[#d8e7cc] text-[#121f0e] rounded-xl font-medium text-sm animate-fadeIn">
                    ¡Mensaje enviado con éxito! Nos comunicaremos contigo a la brevedad.
                  </div>
                )}
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#757870] py-3 gold-border-focus font-label placeholder:text-[#757870]/70 focus:ring-0 text-[#1a1c19] text-sm tracking-wider uppercase"
                        placeholder="NOMBRE"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="relative">
                      <input
                        className="w-full bg-transparent border-0 border-b border-[#757870] py-3 gold-border-focus font-label placeholder:text-[#757870]/70 focus:ring-0 text-[#1a1c19] text-sm tracking-wider uppercase"
                        placeholder="EMAIL"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <textarea
                    className="w-full bg-transparent border-0 border-b border-[#757870] py-3 gold-border-focus font-label placeholder:text-[#757870]/70 focus:ring-0 text-[#1a1c19] text-sm tracking-wider uppercase"
                    placeholder="MENSAJE"
                    rows={3}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    required
                  ></textarea>
                  <button
                    type="submit"
                    className="bg-[#384532] text-white w-full md:w-auto px-10 py-4 rounded-full font-label text-sm uppercase tracking-widest hover:bg-[#3b4433] transition-all font-bold shadow-md"
                  >
                    Enviar Mensaje
                  </button>
                </form>
              </div>
            </div>

            {/* Map Anchor Box */}
            <div className="h-full min-h-[500px] w-full bg-[#e8e8e3] rounded-3xl relative border border-[#c5c8be] overflow-hidden flex flex-col items-center justify-center shadow-inner">
              <div className="absolute inset-0 pattern-bg-dark opacity-30"></div>
              <div className="z-10 text-center space-y-6 p-8">
                <span className="material-symbols-outlined text-6xl text-[#384532]/60 block">
                  location_on
                </span>
                <div className="space-y-2">
                  <h4 className="font-headline text-[28px] text-[#384532] font-semibold">Kairos Studio</h4>
                  <p className="text-[#444841] text-base">Santuario de Grooming</p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#384532] bg-[#d8e7cc]/60 px-6 py-3 rounded-full font-label text-sm font-bold hover:bg-[#d8e7cc] transition-colors group mt-4"
                >
                  Ver en Mapa
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </a>
              </div>

              <div className="absolute bottom-8 left-8 right-8 bg-[#fafaf4] p-6 rounded-2xl shadow-lg border-l-4 border-[#384532] z-20">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#384532] text-3xl mt-1">
                    local_parking
                  </span>
                  <div>
                    <h5 className="font-label text-[#1a1c19] mb-1 uppercase tracking-wider text-sm font-bold">
                      Parking disponible
                    </h5>
                    <p className="text-sm text-[#444841] leading-normal">
                      Contamos con valet parking gratuito para todos nuestros clientes durante su sesión.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
