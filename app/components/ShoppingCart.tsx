"use client";

import { Product } from "../data/products";
import { FiX, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { config } from "../config";

interface CartItem extends Product {
  quantity: number;
}

interface ShoppingCartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onClearCart: () => void;
}

export default function ShoppingCart({
  items,
  isOpen,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
}: ShoppingCartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const sendWhatsAppOrder = () => {
    let message = `${config.whatsappMessage}\n\n`;
    message += "*Productos:*\n";

    items.forEach((item) => {
      message += `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Total: $${total.toFixed(2)}*\n`;
    message += `\n_Esperando confirmación y detalles de envío._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col">
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiShoppingCart size={24} />
            <h2 className="text-xl font-bold">Carrito ({itemCount})</h2>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-blue-700 rounded-full p-2 transition"
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <FiShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-gray-50 rounded-lg p-3 flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                    <p className="text-blue-600 font-bold">${item.price}</p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="bg-gray-200 hover:bg-gray-300 w-7 h-7 rounded flex items-center justify-center font-bold"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 hover:bg-gray-300 w-7 h-7 rounded flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total:</span>
              <span className="text-2xl text-blue-600">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={sendWhatsAppOrder}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition active:scale-95"
            >
              <FaWhatsapp size={24} />
              Enviar pedido por WhatsApp
            </button>

            <button
              onClick={onClearCart}
              className="w-full text-red-500 hover:text-red-700 text-sm py-2"
            >
              Vaciar carrito
            </button>

            <p className="text-xs text-gray-500 text-center">
              {config.shippingInfo}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
