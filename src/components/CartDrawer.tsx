import React from 'react';
import { ProductItem } from '../types';

interface CartItem {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#ffffff] w-full max-w-md h-full shadow-2xl flex flex-col border-l border-[#e3e3de]">
        {/* Header */}
        <div className="p-6 border-b border-[#e3e3de] flex justify-between items-center bg-[#fafaf4]">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#384532]">shopping_bag</span>
            <h3 className="font-headline text-2xl font-bold text-[#384532]">Tu Selección</h3>
          </div>
          <button onClick={onClose} className="p-2 text-[#757870] hover:text-[#1a1c19] rounded-full">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-[#757870]">
              <span className="material-symbols-outlined text-6xl mb-3 opacity-30">production_quantity_limits</span>
              <p className="font-body text-base">El carrito de compras está vacío.</p>
              <p className="text-xs mt-1">Explora nuestro catálogo de productos.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex gap-4 p-4 bg-[#fafaf4] rounded-2xl border border-[#e3e3de]">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-xl border border-[#c5c8be]"
                />
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline font-semibold text-[#1a1c19] text-base leading-tight">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-[#645e52] uppercase mt-1 tracking-wider">{item.product.category}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-semibold text-[#384532] text-base">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-2 bg-[#ffffff] border border-[#c5c8be] rounded-lg px-2 py-1">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="text-[#757870] hover:text-[#384532] text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="text-xs font-bold min-w-[16px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="text-[#757870] hover:text-[#384532] text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#e3e3de] bg-[#fafaf4] space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#645e52] font-label uppercase tracking-wider">Subtotal</span>
              <span className="font-headline text-2xl font-bold text-[#384532]">${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-[#757870]">Envío calculado en el siguiente paso o retiro gratuito en estudio.</p>
            <button
              onClick={onCheckout}
              className="w-full bg-[#384532] text-white py-4 rounded-full font-label uppercase tracking-[0.2em] text-sm hover:bg-[#3b4433] transition-all shadow-md"
            >
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
