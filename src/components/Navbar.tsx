import React, { useState } from 'react';
import { ScreenType } from '../types';
import { KairosLogo } from './KairosLogo';

interface NavbarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType, anchor?: string) => void;
  onOpenBooking: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  onOpenBooking,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, screen: ScreenType, anchor?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(screen, anchor);
  };

  return (
    <nav className="w-full top-0 sticky z-50 bg-[#fafaf4]/90 backdrop-blur-sm border-b border-[#c5c8be] transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 py-6 flex justify-between items-center">
        {/* Brand */}
        <div 
          onClick={(e) => handleLinkClick(e, 'inicio')}
          className="cursor-pointer select-none text-[#384532] hover:opacity-80 transition-opacity"
        >
          <KairosLogo className="h-10 md:h-12 text-[#384532]" />
        </div>

        {/* Desktop Navigation Links matching exact XPath spec */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'inicio')}
            className={`font-label text-[14px] uppercase tracking-widest transition-colors duration-300 ${
              currentScreen === 'inicio'
                ? 'text-[#384532] font-bold border-b-2 border-[#384532] pb-1'
                : 'text-[#444841] hover:text-[#384532]'
            }`}
          >
            Inicio
          </a>

          <a
            href="#servicios"
            onClick={(e) => handleLinkClick(e, 'inicio', '#servicios')}
            className="font-label text-[14px] uppercase tracking-widest text-[#444841] hover:text-[#384532] transition-colors duration-300"
          >
            Servicios
          </a>

          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'catalogo')}
            className={`font-label text-[14px] uppercase tracking-widest transition-colors duration-300 ${
              currentScreen === 'catalogo'
                ? 'text-[#384532] font-bold border-b-2 border-[#384532] pb-1'
                : 'text-[#444841] hover:text-[#384532]'
            }`}
          >
            Catálogo
          </a>

          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'admin')}
            className={`font-label text-[14px] uppercase tracking-widest transition-colors duration-300 ${
              currentScreen === 'admin'
                ? 'text-[#645e52] font-bold border-b-2 border-[#645e52] pb-1'
                : 'text-[#444841] hover:text-[#384532]'
            }`}
          >
            Administración
          </a>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Cart trigger on catalog or anywhere */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-[#384532] hover:bg-[#384532]/10 rounded-full transition-colors"
            title="Ver carrito"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#384532] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenBooking}
            className="bg-[#384532] text-white px-8 py-3 rounded-full font-label text-[14px] uppercase tracking-widest hover:bg-[#3b4433] transition-all active:scale-95 duration-200 shadow-sm"
          >
            Reservar
          </button>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#384532]"
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fafaf4] border-t border-[#c5c8be] px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'inicio')}
            className={`block font-label text-[16px] uppercase tracking-widest py-2 ${
              currentScreen === 'inicio' ? 'text-[#384532] font-bold' : 'text-[#444841]'
            }`}
          >
            Inicio
          </a>
          <a
            href="#servicios"
            onClick={(e) => handleLinkClick(e, 'inicio', '#servicios')}
            className="block font-label text-[16px] uppercase tracking-widest text-[#444841] py-2"
          >
            Servicios
          </a>
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'catalogo')}
            className={`block font-label text-[16px] uppercase tracking-widest py-2 ${
              currentScreen === 'catalogo' ? 'text-[#384532] font-bold' : 'text-[#444841]'
            }`}
          >
            Catálogo
          </a>
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'admin')}
            className={`block font-label text-[16px] uppercase tracking-widest py-2 ${
              currentScreen === 'admin' ? 'text-[#645e52] font-bold' : 'text-[#444841]'
            }`}
          >
            Administración
          </a>
        </div>
      )}
    </nav>
  );
};
