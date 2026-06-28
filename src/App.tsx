import { useState, useEffect } from 'react';
import {
  collection, onSnapshot, doc, setDoc, updateDoc, addDoc, getDocs, orderBy, query,
} from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { ScreenType, ServiceItem, ProductItem, BookingDetails, Booking } from './types';
import { initialServices, initialProducts } from './data';
import { db, auth, isFirebaseConfigured } from './firebase';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import { InicioScreen } from './screens/InicioScreen';
import { AdminScreen } from './screens/AdminScreen';
import { CatalogoScreen } from './screens/CatalogoScreen';
import { LoginScreen } from './screens/LoginScreen';

interface CartItem {
  product: ProductItem;
  quantity: number;
}

function screenFromHash(hash: string): ScreenType {
  if (hash === '#/admin')    return 'admin';
  if (hash === '#/catalogo') return 'catalogo';
  return 'inicio';
}

function hashFromScreen(screen: ScreenType): string {
  if (screen === 'admin')    return '#/admin';
  if (screen === 'catalogo') return '#/catalogo';
  return '#/';
}

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(
    () => screenFromHash(window.location.hash)
  );

  // Core data — initialized with local defaults so the page renders instantly
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Auth
  const [adminUser, setAdminUser]     = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);

  // UI
  const [cart, setCart]               = useState<CartItem[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSvcId, setBookingSvcId]   = useState<string | undefined>(undefined);
  const [isCartOpen, setIsCartOpen]       = useState(false);
  const [noticeMsg, setNoticeMsg]         = useState<string | null>(null);

  // Hash-based routing
  useEffect(() => {
    const onHashChange = () => setCurrentScreen(screenFromHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Firebase subscriptions
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    // Auth state — seed Firestore on first admin login
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      setAdminUser(user);
      setAuthLoading(false);

      if (user) {
        const svcSnap = await getDocs(collection(db, 'servicios'));
        if (svcSnap.empty) {
          await Promise.all(initialServices.map(s => setDoc(doc(db, 'servicios', s.id), s)));
        }
        const prodSnap = await getDocs(collection(db, 'productos'));
        if (prodSnap.empty) {
          await Promise.all(initialProducts.map(p => setDoc(doc(db, 'productos', p.id), p)));
        }
      }
    });

    // Real-time services (public read)
    const unsubSvcs = onSnapshot(
      collection(db, 'servicios'),
      (snap) => { if (!snap.empty) setServices(snap.docs.map(d => ({ id: d.id, ...d.data() } as ServiceItem))); },
      console.error
    );

    // Real-time products (public read)
    const unsubProds = onSnapshot(
      collection(db, 'productos'),
      (snap) => { if (!snap.empty) setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as ProductItem))); },
      console.error
    );

    return () => { unsubAuth(); unsubSvcs(); unsubProds(); };
  }, []);

  // Bookings — only when admin is authenticated
  useEffect(() => {
    if (!isFirebaseConfigured || !adminUser) { setBookings([]); return; }
    const q = query(collection(db, 'reservas'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking)));
    }, console.error);
    return unsub;
  }, [adminUser]);

  // Navigation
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

  const notice = (msg: string, ms = 5000) => {
    setNoticeMsg(msg);
    setTimeout(() => setNoticeMsg(null), ms);
  };

  // Booking — persisted to Firestore
  const handleBookSuccess = async (details: BookingDetails) => {
    if (isFirebaseConfigured) {
      try {
        await addDoc(collection(db, 'reservas'), {
          ...details,
          createdAt: new Date().toISOString(),
          status: 'pendiente',
        });
      } catch (e) { console.error('Error al guardar reserva:', e); }
    }
    notice(`¡Reserva confirmada para ${details.clientName}! Te esperamos el ${details.date} a las ${details.time} hs con ${details.barber}.`, 8000);
  };

  // Admin — services
  const handleAddService = async (svc: ServiceItem) => {
    if (isFirebaseConfigured) await setDoc(doc(db, 'servicios', svc.id), svc);
    else setServices(prev => [...prev, svc]);
    notice(`Servicio '${svc.name}' creado.`);
  };

  const handleEditService = async (svc: ServiceItem) => {
    if (isFirebaseConfigured) await setDoc(doc(db, 'servicios', svc.id), svc);
    else setServices(prev => prev.map(s => s.id === svc.id ? svc : s));
    notice(`Servicio '${svc.name}' actualizado.`);
  };

  // Admin — products
  const handleUpdateProductStock = async (productId: string, newStock: number) => {
    if (isFirebaseConfigured) await updateDoc(doc(db, 'productos', productId), { stock: newStock });
    else setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: newStock } : p));
    notice(`Stock actualizado: ${newStock} unidades.`, 3000);
  };

  const handleAddProduct = async (prod: ProductItem) => {
    if (isFirebaseConfigured) await setDoc(doc(db, 'productos', prod.id), prod);
    else setProducts(prev => [prod, ...prev]);
    notice(`Producto '${prod.name}' añadido.`);
  };

  // Admin — bookings
  const handleUpdateBookingStatus = async (bookingId: string, status: Booking['status']) => {
    if (isFirebaseConfigured) await updateDoc(doc(db, 'reservas', bookingId), { status });
    const labels = { confirmada: 'Cita confirmada.', cancelada: 'Cita cancelada.', pendiente: 'Cita marcada como pendiente.' };
    notice(labels[status], 3000);
  };

  const handleSignOut = async () => {
    if (isFirebaseConfigured) await signOut(auth);
    handleNavigate('inicio');
  };

  // Cart
  const handleAddToCart = (product: ProductItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev =>
      prev.map(i => i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i)
          .filter(i => i.quantity > 0)
    );
  };

  const handleCheckout = () => {
    const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);
    setCart([]);
    setIsCartOpen(false);
    notice(`¡Compra realizada! (${totalItems} productos listos para retirar en el estudio)`, 6000);
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf4] text-[#1a1c19] relative">
      {/* Toast notification */}
      {noticeMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#384532] text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-[#d8e7cc]/40 animate-slideDown max-w-xl text-center">
          <span className="material-symbols-outlined text-[#d8e7cc]">verified</span>
          <p className="font-label text-sm leading-tight">{noticeMsg}</p>
          <button onClick={() => setNoticeMsg(null)} className="ml-2 text-white/70 hover:text-white">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <div className="flex-grow flex flex-col">
        {currentScreen === 'inicio' && (
          <InicioScreen
            services={services}
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'catalogo' && (
          <CatalogoScreen products={products} onAddToCart={handleAddToCart} />
        )}

        {currentScreen === 'admin' && (
          authLoading ? (
            <div className="flex-grow flex items-center justify-center">
              <div className="text-center space-y-4">
                <span className="material-symbols-outlined text-5xl text-[#384532] animate-pulse">hourglass_empty</span>
                <p className="font-label text-[#444841] uppercase tracking-widest text-sm">Cargando...</p>
              </div>
            </div>
          ) : adminUser ? (
            <AdminScreen
              bookings={bookings}
              services={services}
              products={products}
              onAddService={handleAddService}
              onEditService={handleEditService}
              onUpdateProductStock={handleUpdateProductStock}
              onAddProduct={handleAddProduct}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onSignOut={handleSignOut}
            />
          ) : (
            <LoginScreen />
          )
        )}
      </div>

      <Footer onNavigate={handleNavigate} />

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
