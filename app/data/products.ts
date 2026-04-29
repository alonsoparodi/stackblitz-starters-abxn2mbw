export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
  features?: string[];
}

export const categories = [
  "Todos",
  "Electrónica",
  "Ropa",
  "Accesorios",
  "Hogar",
  "Deportes",
];

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    description: "Smartphone Apple de última generación con chip A17 Pro",
    price: 1199,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80",
    category: "Electrónica",
    inStock: true,
    features: ["Pantalla 6.7 pulgadas", "Cámara 48MP", "Titanio", "USB-C"],
  },
  {
    id: "2",
    name: "Nike Air Max 270",
    description: "Zapatillas deportivas con tecnología Air visible",
    price: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    category: "Deportes",
    inStock: true,
    features: ["Suela Air Max", "Material transpirable", "Varios colores"],
  },
  {
    id: "3",
    name: "Apple Watch Series 9",
    description: "Smartwatch con pantalla siempre activa y GPS",
    price: 429,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80",
    category: "Electrónica",
    inStock: true,
    features: ["GPS integrado", "Resistente al agua", "Monitoreo de salud"],
  },
  {
    id: "4",
    name: "Levi's 501 Original",
    description: "Jeans clásicos de mezclilla 100% algodón",
    price: 89,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    category: "Ropa",
    inStock: true,
    features: ["Corte clásico", "100% algodón", "Varios tamaños"],
  },
  {
    id: "5",
    name: "AirPods Pro 2",
    description: "Auriculares inalámbricos con cancelación de ruido activa",
    price: 249,
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500&q=80",
    category: "Electrónica",
    inStock: false,
    features: ["Cancelación de ruido", "Chip H2", "Estuche MagSafe"],
  },
  {
    id: "6",
    name: "Ray-Ban Wayfarer",
    description: "Lentes de sol clásicos con protección UV",
    price: 154,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
    category: "Accesorios",
    inStock: true,
    features: ["Protección UV400", "Diseño clásico", "Múltiples colores"],
  },
  {
    id: "7",
    name: "MacBook Pro 14",
    description: "Laptop profesional con chip M3 Pro",
    price: 1999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    category: "Electrónica",
    inStock: true,
    features: ["Chip M3 Pro", "16GB RAM", "Pantalla Retina", "14 pulgadas"],
  },
  {
    id: "8",
    name: "Adidas Ultraboost",
    description: "Zapatillas running con tecnología Boost",
    price: 180,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80",
    category: "Deportes",
    inStock: true,
    features: ["Tecnología Boost", "Primeknit", "Suela Continental"],
  },
  {
    id: "9",
    name: "Sony WH-1000XM5",
    description: "Audífonos premium con cancelación de ruido líder",
    price: 399,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80",
    category: "Electrónica",
    inStock: true,
    features: ["30h batería", "Cancelación de ruido", "Hi-Res Audio"],
  },
  {
    id: "10",
    name: "The North Face Jacket",
    description: "Chaqueta impermeable para montañismo",
    price: 299,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    category: "Ropa",
    inStock: true,
    features: ["Impermeable", "Respirable", "Capucha ajustable"],
  },
  {
    id: "11",
    name: "Samsung Galaxy S24 Ultra",
    description: "Smartphone Android premium con S Pen",
    price: 1299,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80",
    category: "Electrónica",
    inStock: true,
    features: ["200MP cámara", "S Pen incluido", "5000mAh batería"],
  },
  {
    id: "12",
    name: "Yeti Rambler",
    description: "Botella térmica de acero inoxidable",
    price: 45,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    category: "Hogar",
    inStock: true,
    features: ["Mantiene temp 24h", "Acero inoxidable", "A prueba de fugas"],
  },
];

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "Todos") return products;
  return products.filter((p) => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};
