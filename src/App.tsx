import { useState, useEffect } from 'react';
import { ScreenType, ServiceItem, ProductItem, StatItem, BookingDetails } from './types';
import { initialServices, initialProducts, initialStats } from './data';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import { InicioScreen } from './screens/InicioScreen';
import { AdminScreen } from './screens/AdminScreen';
import { CatalogoScreen } from './screens/CatalogoScreen';

interface CartItem {
  product: ProductItem;
  quantity: number;
}

function screenFromHash(hash: string): ScreenType {
  if (hash === '#/admin') return 'admin';
  if (hash === '#/catalogo') return 'catalogo';
  return 'inicio';
}

function hashFromScreen(screen: ScreenType): string {
  if (screen === 'admin') return '#/admin';
  if (screen === 'catalogo') return '#/catalogo';
  return '#/';
}

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(
    () => screenFromHash(window.location.hash)
  );
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [stats, setStats] = useState<StatItem[]>(initialStats);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSvcId, setBookingSvcId] = useState<string | undefined>(undefined);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  // Sync screen state when browser back/forward is used
  useEffect(() => {
    const onHashChange = () => setCurrentScreen(screenFromHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (screen: ScreenType, anchor?: string) => {
    window.location.hash = hashFromScreen(screen);
    setCurrentScreen(screen);
    if (anchor) {
      setTimeout(() => {
        const el = document.querySelector(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const handleOpenBooking = (serviceId?: string) => {
    setBookingSvcId(serviceId);
    setIsBookingOpen(true);
  };

  const handleBookSuccess = (details: BookingDetails) => {
    const svc = services.find((s) => s.id === details.serviceId);
    setNoticeMsg(`¡Reserva confirmada para ${details.clientName}! Te esperamos el ${details.date} a las ${details.time} hs con ${details.barber}.`);
    
    // Update admin stats automatically
    setStats((prev) => prev.map((st, idx) => {
      if (idx === 1) {
        const currentCount = parseInt(String(st.value).replace(/\D/g, '')) || 12;
        return { ...st, value: String(currentCount + 1) };
      }
      return st;
    }));

    setTimeout(() => setNoticeMsg(null), 8000);
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);
    setCart([]);
    setNoticeMsg(`¡Compra realizada con éxito! (${totalItems} productos en camino o listos para retirar en estudio)`);
    setTimeout(() => setNoticeMsg(null), 6000);
  };

  // Admin handlers
  const handleAddService = (newSvc: ServiceItem) => {
    setServices((prev) => [...prev, newSvc]);
    setNoticeMsg(`Servicio '${newSvc.name}' creado con éxito`);
    setTimeout(() => setNoticeMsg(null), 4000);
  };

  const handleEditService = (updatedSvc: ServiceItem) => {
    setServices((prev) => prev.map((s) => s.id === updatedSvc.id ? updatedSvc : s));
    setNoticeMsg(`Servicio '${updatedSvc.name}' actualizado`);
    setTimeout(() => setNoticeMsg(null), 4000);
  };

  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) => prev.map((p) => p.id === productId ? { ...p, stock: newStock } : p));
    setNoticeMsg(`Stock actualizado (${newStock} unidades)`);
    setTimeout(() => setNoticeMsg(null), 3000);
  };

  const handleAddProduct = (newProd: ProductItem) => {
    setProducts((prev) => [newProd, ...prev]);
    setNoticeMsg(`Producto '${newProd.name}' añadido al catálogo`);
    setTimeout(() => setNoticeMsg(null), 4000);
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf4] text-[#1a1c19] relative">
      {/* Global Notification Toast */}
      {noticeMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#384532] text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-[#d8e7cc]/40 animate-slideDown max-w-xl text-center">
          <span className="material-symbols-outlined text-[#d8e7cc]">verified</span>
          <p className="font-label text-sm leading-tight">{noticeMsg}</p>
          <button onClick={() => setNoticeMsg(null)} className="ml-2 text-white/70 hover:text-white">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Screen Router - zero transition delay as per spec */}
      <div className="flex-grow flex flex-col">
        {currentScreen === 'inicio' && (
          <InicioScreen
            services={services}
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'admin' && (
          <AdminScreen
            stats={stats}
            services={services}
            products={products}
            onAddService={handleAddService}
            onEditService={handleEditService}
            onUpdateProductStock={handleUpdateProductStock}
            onAddProduct={handleAddProduct}
          />
        )}

        {currentScreen === 'catalogo' && (
          <CatalogoScreen
            products={products}
            onAddToCart={handleAddToCart}
          />
        )}
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Dialogs */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        services={services}
        onBookSuccess={handleBookSuccess}
        initialServiceId={bookingSvcId}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
export default App;
