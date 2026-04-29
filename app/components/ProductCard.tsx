"use client";

import { Product } from "../data/products";
import { FiShoppingCart, FiCheck } from "react-icons/fi";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {!product.inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Agotado
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-sm text-blue-600 font-semibold mb-1">
          {product.category}
        </p>
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {product.features && product.features.length > 0 && (
          <ul className="mb-3 space-y-1">
            {product.features.slice(0, 2).map((feature, index) => (
              <li key={index} className="text-xs text-gray-500 flex items-center">
                <FiCheck className="mr-1 text-green-500" size={14} />
                {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between mt-4">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              ${product.price}
            </p>
            <p className="text-xs text-gray-500">Precio en USA</p>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-semibold
              transition-all duration-200
              ${
                product.inStock
                  ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }
            `}
          >
            <FiShoppingCart size={18} />
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
