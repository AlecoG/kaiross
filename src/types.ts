export type ScreenType = 'inicio' | 'admin' | 'catalogo';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'barba' | 'cabello' | 'accesorios';
  image: string;
  badge?: string;
  stock: number;
  isLowStock?: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  icon: string;
  colorClass: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export interface BookingDetails {
  serviceId: string;
  barber: string;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

export interface Booking extends BookingDetails {
  id: string;
  createdAt: string;
  status: 'pendiente' | 'confirmada' | 'cancelada';
}
