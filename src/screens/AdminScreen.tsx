import React, { useState } from 'react';
import { ServiceItem, ProductItem, StatItem } from '../types';

interface AdminScreenProps {
  stats: StatItem[];
  services: ServiceItem[];
  products: ProductItem[];
  onAddService: (service: ServiceItem) => void;
  onEditService: (service: ServiceItem) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onAddProduct: (product: ProductItem) => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({
  stats,
  services,
  products,
  onAddService,
  onEditService,
  onUpdateProductStock,
  onAddProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingSvc, setEditingSvc] = useState<ServiceItem | null>(null);
  const [isAddingSvc, setIsAddingSvc] = useState(false);
  const [isAddingProd, setIsAddingProd] = useState(false);

  // New Service form state
  const [newSvcName, setNewSvcName] = useState('');
  const [newSvcPrice, setNewSvcPrice] = useState(30);
  const [newSvcDuration, setNewSvcDuration] = useState('45 MIN');
  const [newSvcDesc, setNewSvcDesc] = useState('');

  // New Product form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(25);
  const [newProdCat, setNewProdCat] = useState<'barba' | 'cabello' | 'accesorios'>('barba');
  const [newProdStock, setNewProdStock] = useState(15);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveSvc = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSvc) {
      onEditService(editingSvc);
      setEditingSvc(null);
    }
  };

  const handleCreateSvc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSvcName) return;
    onAddService({
      id: `svc_${Date.now()}`,
      name: newSvcName,
      price: Number(newSvcPrice),
      duration: newSvcDuration,
      description: newSvcDesc || 'Ritual personalizado de cuidado masculino.',
      icon: 'content_cut',
    });
    setIsAddingSvc(false);
    setNewSvcName('');
    setNewSvcPrice(30);
  };

  const handleCreateProd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;
    onAddProduct({
      id: `prod_${Date.now()}`,
      name: newProdName,
      price: Number(newProdPrice),
      category: newProdCat,
      stock: Number(newProdStock),
      description: 'Producto curado por expertos barberos de Kairos.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMRjhaEeLuJx2d-RrRe06A7QCN_KzC5gzG-g0Jsfvj8YOvx_TPldBElBJDIaMODr1qRHKhii-GiVjThmF-qdp5UjRO1db61PAzBuv2OT4yQ7WgQhCpic_dUT6ChQ4-rgkggk99j4eDoKFMiFeNreRISUc5eOlxgjYoyI7q-ZqGmKSaHwBVW0HJgFcMOgXW98yluVYkogLRvg_DrblFOOqZ5VEiRbCE8gyawmCUfHy6YGMY5nab8rdDQY_7STRfNIMBOuz5Q9ArOe0z',
    });
    setIsAddingProd(false);
    setNewProdName('');
  };

  return (
    <main className="flex-grow pt-12 pb-24 w-full max-w-[1280px] mx-auto px-5 md:px-16 animate-fadeIn">
      {/* Header */}
      <header className="mb-12">
        <h1 className="font-headline text-[32px] md:text-[40px] text-[#384532] mb-2 font-bold tracking-tight">
          Panel de Control
        </h1>
        <p className="font-body text-base text-[#444841]">Resumen de operaciones y gestión de estudio.</p>
      </header>

      {/* Statistics Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {/* Card 1 */}
        <div className="bg-[#ffffff] rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#d8e7cc] p-3 rounded-xl text-[#384532]">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <span className="font-label text-sm text-[#645e52] font-semibold">{stats[0]?.label}</span>
          </div>
          <div>
            <p className="font-body text-sm text-[#444841] mb-1">Ventas del Día</p>
            <p className="font-headline text-[28px] font-bold text-[#1a1c19]">{stats[0]?.value}</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#ffffff] rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#e8dfcf] p-3 rounded-xl text-[#645e52]">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <span className="font-label text-sm text-[#444841] font-semibold">{stats[1]?.label}</span>
          </div>
          <div>
            <p className="font-body text-sm text-[#444841] mb-1">Citas Próximas</p>
            <p className="font-headline text-[28px] font-bold text-[#1a1c19]">{stats[1]?.value}</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#4f5d48] rounded-[24px] p-8 custom-shadow flex flex-col justify-between text-[#c5d5bb] min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#525c49] p-3 rounded-xl text-[#ffffff]">
              <span className="material-symbols-outlined">group</span>
            </div>
          </div>
          <div>
            <p className="font-body text-sm opacity-80 mb-1 text-white/80">Nuevos Clientes (Semana)</p>
            <p className="font-headline text-[28px] font-bold text-white">{stats[2]?.value}</p>
          </div>
        </div>
      </section>

      {/* Management Sections Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Servicios Management */}
        <section className="bg-[#ffffff] rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-[28px] font-bold text-[#384532]">Servicios</h2>
            <button
              onClick={() => setIsAddingSvc(true)}
              className="text-[#384532] hover:text-[#4f5d48] transition-colors p-2 flex items-center justify-center rounded-full bg-[#d8e7cc]/40 hover:bg-[#d8e7cc]"
              title="Añadir Servicio"
            >
              <span className="material-symbols-outlined">add_circle</span>
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {services.map((svc) => (
              <div
                key={svc.id}
                className="flex items-center justify-between p-4 bg-[#fafaf4] rounded-xl border border-[#c5c8be] hover:border-[#384532] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#e3e3de] p-2.5 rounded-lg text-[#384532]">
                    <span className="material-symbols-outlined">{svc.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-label text-base font-bold text-[#1a1c19]">{svc.name}</h3>
                    <p className="font-body text-sm text-[#444841]">{svc.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-headline text-lg font-bold text-[#645e52]">${svc.price.toFixed(2)}</span>
                  <button
                    onClick={() => setEditingSvc(svc)}
                    className="text-[#757870] hover:text-[#384532] transition-colors p-1.5 rounded hover:bg-black/5"
                    title="Editar Servicio"
                  >
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inventario Management */}
        <section className="bg-[#ffffff] rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-[28px] font-bold text-[#384532]">Inventario</h2>
            <button
              onClick={() => setIsAddingProd(true)}
              className="font-label text-xs font-bold text-[#384532] border border-[#384532] px-4 py-2.5 rounded-[16px] hover:bg-[#384532] hover:text-white transition-colors uppercase tracking-wider"
            >
              Añadir Producto
            </button>
          </div>

          {/* Search Well */}
          <div className="mb-6 relative">
            <span className="material-symbols-outlined absolute left-4 top-3.5 text-[#757870]">search</span>
            <input
              className="w-full bg-[#fafaf4] border border-[#c5c8be] rounded-xl py-3 pl-12 pr-4 font-body text-base text-[#1a1c19] placeholder:text-[#757870] focus:outline-none focus:border-[#384532] transition-all"
              placeholder="Buscar en inventario..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto max-h-[400px] pr-1">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-4 border-b border-[#e3e3de] last:border-0 hover:bg-[#fafaf4]/60 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#e8e8e3] rounded-lg flex items-center justify-center text-[#384532]">
                    <span className="material-symbols-outlined">
                      {p.category === 'barba' ? 'water_drop' : p.category === 'cabello' ? 'content_cut' : 'inventory_2'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-label text-base font-bold text-[#1a1c19]">{p.name}</h3>
                    <p className={`font-body text-sm ${p.stock <= 3 ? 'text-[#ba1a1a] font-semibold' : 'text-[#444841]'}`}>
                      Stock: {p.stock} u. {p.stock <= 3 ? '(Bajo)' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-body text-base font-semibold text-[#1a1c19]">${p.price.toFixed(2)}</span>
                  <button
                    onClick={() => onUpdateProductStock(p.id, p.stock + 10)}
                    className="font-label text-xs font-bold text-[#645e52] hover:text-[#384532] underline decoration-dotted"
                  >
                    Actualizar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Edit Service Modal */}
      {editingSvc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-[#e3e3de]">
            <h3 className="font-headline text-2xl font-bold text-[#384532] mb-4">Editar Servicio</h3>
            <form onSubmit={handleSaveSvc} className="space-y-4">
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Nombre</label>
                <input
                  type="text"
                  value={editingSvc.name}
                  onChange={(e) => setEditingSvc({ ...editingSvc, name: e.target.value })}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingSvc.price}
                    onChange={(e) => setEditingSvc({ ...editingSvc, price: Number(e.target.value) })}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                    required
                  />
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Duración</label>
                  <input
                    type="text"
                    value={editingSvc.duration}
                    onChange={(e) => setEditingSvc({ ...editingSvc, duration: e.target.value })}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button
                  type="button"
                  onClick={() => setEditingSvc(null)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Service Modal */}
      {isAddingSvc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-[#e3e3de]">
            <h3 className="font-headline text-2xl font-bold text-[#384532] mb-4">Nuevo Servicio</h3>
            <form onSubmit={handleCreateSvc} className="space-y-4">
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Nombre</label>
                <input
                  type="text"
                  placeholder="Ej: Afeitado Royal VIP"
                  value={newSvcName}
                  onChange={(e) => setNewSvcName(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input
                    type="number"
                    value={newSvcPrice}
                    onChange={(e) => setNewSvcPrice(Number(e.target.value))}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                    required
                  />
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Duración</label>
                  <input
                    type="text"
                    value={newSvcDuration}
                    onChange={(e) => setNewSvcDuration(e.target.value)}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Descripción</label>
                <input
                  type="text"
                  placeholder="Breve detalle del ritual..."
                  value={newSvcDesc}
                  onChange={(e) => setNewSvcDesc(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                />
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button
                  type="button"
                  onClick={() => setIsAddingSvc(false)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]"
                >
                  Crear Servicio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddingProd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-[#e3e3de]">
            <h3 className="font-headline text-2xl font-bold text-[#384532] mb-4">Añadir Producto al Inventario</h3>
            <form onSubmit={handleCreateProd} className="space-y-4">
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Nombre</label>
                <input
                  type="text"
                  placeholder="Ej: Cera Modeladora Matte"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Categoría</label>
                  <select
                    value={newProdCat}
                    onChange={(e: any) => setNewProdCat(e.target.value)}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                  >
                    <option value="barba">Cuidado de Barba</option>
                    <option value="cabello">Cabello</option>
                    <option value="accesorios">Accesorios</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Stock Inicial</label>
                <input
                  type="number"
                  value={newProdStock}
                  onChange={(e) => setNewProdStock(Number(e.target.value))}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base"
                  required
                />
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button
                  type="button"
                  onClick={() => setIsAddingProd(false)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]"
                >
                  Guardar Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
