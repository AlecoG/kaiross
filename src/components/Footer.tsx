import React from 'react';
import { ScreenType } from '../types';
import { KairosLogo } from './KairosLogo';

interface FooterProps {
  onNavigate: (screen: ScreenType, anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, screen: ScreenType, anchor?: string) => {
    e.preventDefault();
    onNavigate(screen, anchor);
  };

  return (
    <footer className="w-full py-16 bg-[#2f312e] text-[#f1f1ec] mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-5 md:px-16 max-w-[1280px] mx-auto">
        <div className="md:col-span-1">
          <div className="mb-6 text-[#f1f1ec]">
            <KairosLogo className="h-12 text-[#f1f1ec]" />
          </div>
          <p className="text-[#f1f1ec]/70 text-[16px] pr-8 leading-relaxed">
            La excelencia en grooming masculino. Un espacio donde la tradición se encuentra con el diseño minimalista moderno.
          </p>
        </div>

        <div>
          <h4 className="font-label text-[14px] uppercase tracking-widest text-[#d8e7cc] mb-6">Navegación</h4>
          <ul className="space-y-4">
            <li>
              <a href="#" onClick={(e) => handleNav(e, 'inicio')} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">
                Inicio
              </a>
            </li>
            <li>
              <a href="#servicios" onClick={(e) => handleNav(e, 'inicio', '#servicios')} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">
                Servicios
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => handleNav(e, 'catalogo')} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">
                Catálogo
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => handleNav(e, 'admin')} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">
                Administración
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-label text-[14px] uppercase tracking-widest text-[#d8e7cc] mb-6">Social</h4>
          <ul className="space-y-4">
            <li><a href="#" onClick={(e) => e.preventDefault()} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">Instagram</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">Facebook</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()} className="text-[#f1f1ec]/70 hover:text-[#d8e7cc] transition-all font-body text-[16px]">Twitter</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-label text-[14px] uppercase tracking-widest text-[#d8e7cc] mb-6">Newsletter</h4>
          <p className="text-[#f1f1ec]/70 text-[16px] mb-4">Suscríbete para recibir consejos de estilo y novedades exclusivas.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte al newsletter de Kairos!'); }} className="flex gap-2">
            <input
              className="bg-white/5 border border-white/10 text-white font-label text-[14px] p-3 w-full rounded-lg focus:ring-1 focus:ring-[#d8e7cc] outline-none"
              placeholder="Tu Email"
              type="email"
              required
            />
            <button type="submit" className="bg-[#d8e7cc] text-[#121f0e] p-3 rounded-lg hover:bg-[#bccbb1] transition-colors group flex items-center justify-center">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/10 px-5 md:px-16 max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[#f1f1ec]/40 text-xs tracking-widest font-label uppercase">
        <p>© 2024 Kairos Barber Studio. Timeless Grooming.</p>
        <div className="flex gap-8">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#d8e7cc] transition-colors">POLÍTICA DE PRIVACIDAD</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#d8e7cc] transition-colors">TÉRMINOS DE SERVICIO</a>
        </div>
      </div>
    </footer>
  );
};
