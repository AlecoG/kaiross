import React, { useState } from 'react';
import { ProductItem } from '../types';

interface CatalogoScreenProps {
  products: ProductItem[];
  onAddToCart: (product: ProductItem) => void;
}

export const CatalogoScreen: React.FC<CatalogoScreenProps> = ({
  products,
  onAddToCart,
}) => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filtered = selectedCat === 'all'
    ? products
    : products.filter((p) => p.category === selectedCat);

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setToastMsg(`'${product.name}' añadido al carrito`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <main className="min-h-screen animate-fadeIn pb-16">
      {/* Toast alert */}
      {toastMsg && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#384532] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#d8e7cc]/40 animate-slideUp">
          <span className="material-symbols-outlined text-[#d8e7cc]">check_circle</span>
          <p className="font-label text-sm">{toastMsg}</p>
        </div>
      )}

      {/* Hero Header */}
      <section className="px-5 md:px-16 py-16 md:py-24 max-w-[1280px] mx-auto flex flex-col items-center text-center">
        <span className="font-body text-sm font-bold text-[#645e52] mb-4 uppercase tracking-[0.2em]">
          EXCELLENCE IN GROOMING
        </span>
        <h1 className="font-headline text-[40px] md:text-[64px] font-bold text-[#1a1c19] mb-6 tracking-tight">
          Nuestra Selección de Productos
        </h1>
        <p className="font-body text-[18px] text-[#444841] max-w-2xl mx-auto leading-relaxed">
          Descubre nuestra curaduría de fórmulas premium diseñadas para el hombre moderno que no acepta compromisos en su cuidado personal.
        </p>
      </section>

      {/* Filters & Catalog Grid */}
      <section className="px-5 md:px-16 pb-24 max-w-[1280px] mx-auto">
        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 border-b border-[#e3e3de] pb-8">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-8 py-2.5 font-body text-sm rounded font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
              selectedCat === 'all'
                ? 'border border-[#384532] bg-[#384532] text-white shadow-sm'
                : 'border border-[#c5c8be] text-[#1a1c19] hover:border-[#384532]'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setSelectedCat('barba')}
            className={`px-8 py-2.5 font-body text-sm rounded font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
              selectedCat === 'barba'
                ? 'border border-[#384532] bg-[#384532] text-white shadow-sm'
                : 'border border-[#c5c8be] text-[#1a1c19] hover:border-[#384532]'
            }`}
          >
            Cuidado de Barba
          </button>
          <button
            onClick={() => setSelectedCat('cabello')}
            className={`px-8 py-2.5 font-body text-sm rounded font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
              selectedCat === 'cabello'
                ? 'border border-[#384532] bg-[#384532] text-white shadow-sm'
                : 'border border-[#c5c8be] text-[#1a1c19] hover:border-[#384532]'
            }`}
          >
            Cabello
          </button>
          <button
            onClick={() => setSelectedCat('accesorios')}
            className={`px-8 py-2.5 font-body text-sm rounded font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
              selectedCat === 'accesorios'
                ? 'border border-[#384532] bg-[#384532] text-white shadow-sm'
                : 'border border-[#c5c8be] text-[#1a1c19] hover:border-[#384532]'
            }`}
          >
            Accesorios
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {filtered.map((prod) => (
            <div key={prod.id} className="group cursor-pointer flex flex-col justify-between">
              <div>
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 bg-[#eeeee9] shadow-sm border border-[#e3e3de]">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-slow"
                    src={prod.image}
                    alt={prod.name}
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all"></div>
                  {prod.badge && (
                    <div className="absolute bottom-4 left-4">
                      <span
                        className={`rounded text-[11px] px-3.5 py-1.5 font-bold uppercase tracking-widest shadow-md ${
                          prod.badge === 'Best Seller'
                            ? 'bg-[#384532] text-white'
                            : 'bg-[#645e52] text-white'
                        }`}
                      >
                        {prod.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-start mb-2 gap-4">
                  <h3 className="font-headline text-[24px] font-semibold text-[#1a1c19] group-hover:text-[#384532] transition-colors leading-tight">
                    {prod.name}
                  </h3>
                  <span className="font-body text-lg font-bold text-[#384532] whitespace-nowrap">
                    ${prod.price.toFixed(2)}
                  </span>
                </div>
                <p className="font-body text-base text-[#444841] mb-6 line-clamp-2 leading-relaxed">
                  {prod.description}
                </p>
              </div>

              <button
                onClick={() => handleAdd(prod)}
                className="w-full border border-[#384532] rounded-xl py-4 font-body text-sm font-bold uppercase tracking-widest text-[#384532] hover:bg-[#384532] hover:text-white transition-all duration-300 active:scale-98 shadow-sm"
              >
                Añadir al Carrito
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Subscription (Editorial Block) */}
      <section className="bg-[#4f5d48] py-16 md:py-24 text-white">
        <div className="px-5 md:px-16 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-[#c5d5bb]">
            <h2 className="font-headline text-[40px] md:text-[56px] text-white mb-6 font-bold leading-tight">
              Únete al Círculo Kairos
            </h2>
            <p className="font-body text-[18px] text-white/80 leading-relaxed mb-0">
              Suscríbete para recibir lanzamientos exclusivos, consejos de expertos barberos y acceso prioritario a eventos en nuestro estudio.
            </p>
          </div>
          <div className="flex-1 w-full">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('¡Bienvenido al Círculo Kairos! Tu registro fue procesado.');
              }}
              className="flex flex-col gap-4"
            >
              <input
                className="bg-transparent border-b border-[#c5d5bb] text-white placeholder:text-white/70 py-4 focus:outline-none focus:border-[#d8e7cc] transition-all font-body text-sm uppercase tracking-widest"
                placeholder="TU CORREO ELECTRÓNICO"
                type="email"
                required
              />
              <button
                type="submit"
                className="bg-[#384532] text-white rounded-xl py-4 font-body text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#3b4433] transition-all duration-300 shadow-lg"
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
