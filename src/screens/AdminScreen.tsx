import React, { useState } from 'react';
import { ServiceItem, ProductItem, Booking } from '../types';
import { initialServices } from '../data';

interface AdminScreenProps {
  bookings: Booking[];
  services: ServiceItem[];
  products: ProductItem[];
  onAddService: (service: ServiceItem) => void;
  onEditService: (service: ServiceItem) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onAddProduct: (product: ProductItem) => void;
  onUpdateBookingStatus: (id: string, status: Booking['status']) => void;
  onSignOut: () => void;
}

const STATUS_LABELS: Record<Booking['status'], string> = {
  pendiente:  'Pendiente',
  confirmada: 'Confirmada',
  cancelada:  'Cancelada',
};

const STATUS_CLASSES: Record<Booking['status'], string> = {
  pendiente:  'bg-amber-100 text-amber-800',
  confirmada: 'bg-[#d8e7cc] text-[#1a3a14]',
  cancelada:  'bg-red-100 text-red-700',
};

export const AdminScreen: React.FC<AdminScreenProps> = ({
  bookings,
  services,
  products,
  onAddService,
  onEditService,
  onUpdateProductStock,
  onAddProduct,
  onUpdateBookingStatus,
  onSignOut,
}) => {
  const [searchTerm, setSearchTerm]   = useState('');
  const [editingSvc, setEditingSvc]   = useState<ServiceItem | null>(null);
  const [isAddingSvc, setIsAddingSvc] = useState(false);
  const [isAddingProd, setIsAddingProd] = useState(false);

  // New Service form
  const [newSvcName, setNewSvcName]         = useState('');
  const [newSvcPrice, setNewSvcPrice]       = useState(30);
  const [newSvcDuration, setNewSvcDuration] = useState('45 MIN');
  const [newSvcDesc, setNewSvcDesc]         = useState('');

  // New Product form
  const [newProdName, setNewProdName]   = useState('');
  const [newProdPrice, setNewProdPrice] = useState(25);
  const [newProdCat, setNewProdCat]     = useState<'barba' | 'cabello' | 'accesorios'>('barba');
  const [newProdStock, setNewProdStock] = useState(15);

  // Booking filter
  const [bookingFilter, setBookingFilter] = useState<'todas' | 'pendiente' | 'confirmada' | 'cancelada'>('todas');

  const today   = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);

  const upcomingCount    = bookings.filter(b => b.date >= today && b.status !== 'cancelada').length;
  const pendingCount     = bookings.filter(b => b.status === 'pendiente').length;
  const newClientsCount  = bookings.filter(b => b.createdAt >= weekAgo.toISOString()).length;

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBookings = bookingFilter === 'todas'
    ? bookings
    : bookings.filter(b => b.status === bookingFilter);

  const handleSaveSvc = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSvc) { onEditService(editingSvc); setEditingSvc(null); }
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
    setIsAddingSvc(false); setNewSvcName(''); setNewSvcPrice(30);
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
      image: initialServices[0] ? '' : '',
    });
    setIsAddingProd(false); setNewProdName('');
  };

  return (
    <main className="flex-grow pt-12 pb-24 w-full max-w-[1280px] mx-auto px-5 md:px-16 animate-fadeIn">
      {/* Header */}
      <header className="mb-12 flex justify-between items-start">
        <div>
          <h1 className="font-headline text-[32px] md:text-[40px] text-[#384532] mb-2 font-bold tracking-tight">
            Panel de Control
          </h1>
          <p className="font-body text-base text-[#444841]">Gestión de reservas, servicios e inventario.</p>
        </div>
        <button
          onClick={onSignOut}
          className="flex items-center gap-2 text-[#645e52] hover:text-[#384532] font-label text-sm uppercase tracking-widest border border-[#c5c8be] px-5 py-2.5 rounded-full hover:border-[#384532] transition-all"
        >
          <span className="material-symbols-outlined text-base">logout</span>
          Salir
        </button>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#d8e7cc] p-3 rounded-xl text-[#384532]">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <span className="font-label text-sm text-amber-700 font-semibold bg-amber-100 px-3 py-1 rounded-full">
              {pendingCount} pendientes
            </span>
          </div>
          <div>
            <p className="font-body text-sm text-[#444841] mb-1">Citas Próximas</p>
            <p className="font-headline text-[28px] font-bold text-[#1a1c19]">{upcomingCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#e8dfcf] p-3 rounded-xl text-[#645e52]">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <span className="font-label text-sm text-[#444841] font-semibold">Total</span>
          </div>
          <div>
            <p className="font-body text-sm text-[#444841] mb-1">Reservas registradas</p>
            <p className="font-headline text-[28px] font-bold text-[#1a1c19]">{bookings.length}</p>
          </div>
        </div>

        <div className="bg-[#4f5d48] rounded-[24px] p-8 custom-shadow flex flex-col justify-between text-[#c5d5bb] min-h-[160px]">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-[#525c49] p-3 rounded-xl text-white">
              <span className="material-symbols-outlined">group</span>
            </div>
          </div>
          <div>
            <p className="font-body text-sm opacity-80 mb-1 text-white/80">Nuevos Clientes (7 días)</p>
            <p className="font-headline text-[28px] font-bold text-white">{newClientsCount}</p>
          </div>
        </div>
      </section>

      {/* Reservas */}
      <section className="bg-white rounded-[24px] p-8 custom-shadow border border-[#e3e3de] mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h2 className="font-headline text-[28px] font-bold text-[#384532]">Reservas</h2>
          <div className="flex gap-2 flex-wrap">
            {(['todas', 'pendiente', 'confirmada', 'cancelada'] as const).map(f => (
              <button
                key={f}
                onClick={() => setBookingFilter(f)}
                className={`font-label text-xs uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                  bookingFilter === f
                    ? 'bg-[#384532] text-white'
                    : 'border border-[#c5c8be] text-[#444841] hover:border-[#384532]'
                }`}
              >
                {f === 'todas' ? 'Todas' : STATUS_LABELS[f]}
              </button>
            ))}
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-[#c5c8be] block mb-3">calendar_today</span>
            <p className="text-[#757870] font-body">No hay reservas {bookingFilter !== 'todas' ? `con estado "${STATUS_LABELS[bookingFilter]}"` : 'aún'}.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e3e3de]">
                  {['Fecha', 'Hora', 'Cliente', 'Teléfono', 'Servicio', 'Barbero', 'Estado'].map(h => (
                    <th key={h} className="text-left font-label text-xs uppercase tracking-wider text-[#645e52] pb-4 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map(b => {
                  const svcName = services.find(s => s.id === b.serviceId)?.name ?? b.serviceId;
                  return (
                    <tr key={b.id} className="border-b border-[#f0f0eb] last:border-0 hover:bg-[#fafaf4]/60 transition-colors">
                      <td className="py-4 pr-4 font-medium text-[#1a1c19]">{b.date}</td>
                      <td className="py-4 pr-4 text-[#444841]">{b.time}</td>
                      <td className="py-4 pr-4 font-medium text-[#1a1c19]">{b.clientName}</td>
                      <td className="py-4 pr-4 text-[#444841]">{b.clientPhone}</td>
                      <td className="py-4 pr-4 text-[#444841]">{svcName}</td>
                      <td className="py-4 pr-4 text-[#444841]">{b.barber}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <span className={`font-label text-xs px-3 py-1 rounded-full font-semibold ${STATUS_CLASSES[b.status]}`}>
                            {STATUS_LABELS[b.status]}
                          </span>
                          {b.status === 'pendiente' && (
                            <>
                              <button
                                onClick={() => onUpdateBookingStatus(b.id, 'confirmada')}
                                className="p-1 text-[#384532] hover:bg-[#d8e7cc] rounded-lg transition-colors"
                                title="Confirmar"
                              >
                                <span className="material-symbols-outlined text-base">check_circle</span>
                              </button>
                              <button
                                onClick={() => onUpdateBookingStatus(b.id, 'cancelada')}
                                className="p-1 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                title="Cancelar"
                              >
                                <span className="material-symbols-outlined text-base">cancel</span>
                              </button>
                            </>
                          )}
                          {b.status === 'confirmada' && (
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, 'cancelada')}
                              className="p-1 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                              title="Cancelar"
                            >
                              <span className="material-symbols-outlined text-base">cancel</span>
                            </button>
                          )}
                          {b.status === 'cancelada' && (
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, 'pendiente')}
                              className="p-1 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                              title="Restaurar"
                            >
                              <span className="material-symbols-outlined text-base">restart_alt</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Services & Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Servicios */}
        <section className="bg-white rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-[28px] font-bold text-[#384532]">Servicios</h2>
            <button
              onClick={() => setIsAddingSvc(true)}
              className="text-[#384532] p-2 flex items-center justify-center rounded-full bg-[#d8e7cc]/40 hover:bg-[#d8e7cc] transition-colors"
            >
              <span className="material-symbols-outlined">add_circle</span>
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {services.map(svc => (
              <div key={svc.id} className="flex items-center justify-between p-4 bg-[#fafaf4] rounded-xl border border-[#c5c8be] hover:border-[#384532] transition-colors">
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
                    className="text-[#757870] hover:text-[#384532] p-1.5 rounded hover:bg-black/5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inventario */}
        <section className="bg-white rounded-[24px] p-8 custom-shadow border border-[#e3e3de] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-[28px] font-bold text-[#384532]">Inventario</h2>
            <button
              onClick={() => setIsAddingProd(true)}
              className="font-label text-xs font-bold text-[#384532] border border-[#384532] px-4 py-2.5 rounded-[16px] hover:bg-[#384532] hover:text-white transition-colors uppercase tracking-wider"
            >
              Añadir Producto
            </button>
          </div>
          <div className="mb-6 relative">
            <span className="material-symbols-outlined absolute left-4 top-3.5 text-[#757870]">search</span>
            <input
              className="w-full bg-[#fafaf4] border border-[#c5c8be] rounded-xl py-3 pl-12 pr-4 font-body text-base text-[#1a1c19] placeholder:text-[#757870] focus:outline-none focus:border-[#384532]"
              placeholder="Buscar en inventario..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[400px] pr-1">
            {filteredProducts.map(p => (
              <div key={p.id} className="flex items-center justify-between p-4 border-b border-[#e3e3de] last:border-0 hover:bg-[#fafaf4]/60 rounded-xl transition-colors">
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
                    +10 stock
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
                <input type="text" value={editingSvc.name}
                  onChange={e => setEditingSvc({ ...editingSvc, name: e.target.value })}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input type="number" step="0.01" value={editingSvc.price}
                    onChange={e => setEditingSvc({ ...editingSvc, price: Number(e.target.value) })}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Duración</label>
                  <input type="text" value={editingSvc.duration}
                    onChange={e => setEditingSvc({ ...editingSvc, duration: e.target.value })}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button type="button" onClick={() => setEditingSvc(null)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]">
                  Cancelar
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]">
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
                <input type="text" placeholder="Ej: Afeitado Royal VIP" value={newSvcName}
                  onChange={e => setNewSvcName(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input type="number" value={newSvcPrice} onChange={e => setNewSvcPrice(Number(e.target.value))}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Duración</label>
                  <input type="text" value={newSvcDuration} onChange={e => setNewSvcDuration(e.target.value)}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
                </div>
              </div>
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Descripción</label>
                <input type="text" placeholder="Breve detalle del ritual..." value={newSvcDesc}
                  onChange={e => setNewSvcDesc(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" />
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button type="button" onClick={() => setIsAddingSvc(false)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]">
                  Cancelar
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]">
                  Crear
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
            <h3 className="font-headline text-2xl font-bold text-[#384532] mb-4">Añadir Producto</h3>
            <form onSubmit={handleCreateProd} className="space-y-4">
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Nombre</label>
                <input type="text" placeholder="Ej: Cera Modeladora Matte" value={newProdName}
                  onChange={e => setNewProdName(e.target.value)}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Categoría</label>
                  <select value={newProdCat} onChange={(e: any) => setNewProdCat(e.target.value)}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base">
                    <option value="barba">Barba</option>
                    <option value="cabello">Cabello</option>
                    <option value="accesorios">Accesorios</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Precio ($)</label>
                  <input type="number" value={newProdPrice} onChange={e => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
                </div>
              </div>
              <div>
                <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-1">Stock Inicial</label>
                <input type="number" value={newProdStock} onChange={e => setNewProdStock(Number(e.target.value))}
                  className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3 text-base" required />
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-[#e3e3de]">
                <button type="button" onClick={() => setIsAddingProd(false)}
                  className="px-6 py-2.5 rounded-full border border-[#c5c8be] text-[#444841] font-label text-xs uppercase tracking-wider hover:bg-[#f4f4ee]">
                  Cancelar
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#384532] text-white font-label text-xs uppercase tracking-wider hover:bg-[#3b4433]">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
