import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';

interface Product {
  id: number;
  name: string;
  category: 'Tech' | 'Perfumes' | 'Accessories';
  price: number;
  oldPrice: number;
  badge: string;
  image: string;
  description: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const WHATSAPP_NUMBER = '923000000000'; // اپنا WhatsApp نمبر (بغیر + اور صفر کے، جیسے 923001234567) لکھیں

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'P9 Wireless Bluetooth Headphones',
    category: 'Tech',
    price: 1650,
    oldPrice: 2400,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Deep bass, TF/SD card support, AUX & wireless mode with soft ear cushions.',
  },
  {
    id: 2,
    name: 'T900 Ultra Smart Watch Series',
    category: 'Tech',
    price: 2150,
    oldPrice: 3200,
    badge: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'HD display, fitness tracking, call & message alerts, interchangeable strap.',
  },
  {
    id: 3,
    name: 'Royal Oud & Woody Men Perfume',
    category: 'Perfumes',
    price: 1350,
    oldPrice: 1950,
    badge: 'Long Lasting',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
    description: 'Rich evening fragrance with warm woody & spicy notes for daily wear.',
  },
  {
    id: 4,
    name: 'Executive Men Long Wallet',
    category: 'Accessories',
    price: 890,
    oldPrice: 1300,
    badge: 'Wholesale Rate',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    description: 'Slim bifold/long carry wallet with card slots, cash compartment & clean stitching.',
  },
  {
    id: 5,
    name: 'Pro Gaming Low-Latency Earbuds',
    category: 'Tech',
    price: 1490,
    oldPrice: 2200,
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    description: 'Clear audio, touch controls, and compact charging case for travel & gaming.',
  },
  {
    id: 6,
    name: 'Classic Everyday Eau De Parfum',
    category: 'Perfumes',
    price: 1150,
    oldPrice: 1650,
    badge: 'Value Pack',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
    description: 'Fresh citrus and amber blend suitable for office, university & casual outings.',
  },
];

const formatPKR = (amount: number) => `PKR ${amount.toLocaleString('en-PK')}`;

function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Product['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [cart]
  );

  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 3500 ? 0 : 200;
  const grandTotal = subtotal + deliveryFee;

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const lines = cart.map(
      (entry, index) =>
        `${index + 1}. ${entry.product.name} x${entry.quantity} = ${formatPKR(
          entry.product.price * entry.quantity
        )}`
    );

    const message = [
      '*New Order — Discount Store PK*',
      '',
      ...lines,
      '',
      `Subtotal: ${formatPKR(subtotal)}`,
      `Delivery: ${deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}`,
      `*Total: ${formatPKR(grandTotal)}*`,
      '',
      `Name: ${customerName || 'Not provided'}`,
      `City: ${customerCity || 'Not provided'}`,
      `Address: ${customerAddress || 'Not provided'}`,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#18181b]">
      {/* Announcement Bar */}
      <div className="bg-[#065f46] px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        Cash on Delivery Across Pakistan • Free Delivery on Orders Above PKR 3,500
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div>
            <span className="text-xl font-bold tracking-tight text-[#065f46]">
              Discount Store PK
            </span>
            <p className="text-xs text-zinc-500">Tech • Perfumes • Men Accessories</p>
          </div>

          <div className="flex flex-1 max-w-md items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search watches, perfumes, wallets..."
              className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#065f46] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#065f46] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#044734]"
          >
            <span>Cart</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {totalItems}
            </span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-6">
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] via-[#065f46] to-[#047857] p-6 text-white shadow-sm sm:p-10">
          <p className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wider">
            Direct Storefront Deals
          </p>
          <h1 className="max-w-2xl text-2xl font-bold leading-tight sm:text-4xl">
            Smart Watches, Fragrances &amp; Daily Essentials at Discounted Prices
          </h1>
          <p className="mt-3 max-w-xl text-sm text-emerald-50 sm:text-base">
            Order directly with Cash on Delivery nationwide. Pick your items, review your total, and send your order in one click.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {(['All', 'Tech', 'Perfumes', 'Accessories'] as const).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-white text-[#065f46] shadow'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory} ({filteredProducts.length})
          </h2>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#065f46] underline"
            >
              Clear search
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-zinc-700">
              No matching products found for &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="relative h-52 w-full overflow-hidden bg-zinc-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-zinc-900/85 px-2.5 py-1 text-xs font-medium text-white">
                    {product.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[#065f46]">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-zinc-900">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-zinc-100 pt-3">
                    <div className="mb-3 flex items-baseline gap-2">
                      <span className="text-base font-bold text-zinc-900">
                        {formatPKR(product.price)}
                      </span>
                      <span className="text-xs text-zinc-400 line-through">
                        {formatPKR(product.oldPrice)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="w-full rounded-lg bg-[#065f46] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#044734]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-8 text-center text-xs text-zinc-500">
        <p className="font-medium text-zinc-700">Discount Store PK</p>
        <p className="mt-1">Cash on Delivery Available Across Pakistan</p>
      </footer>

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/45">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <h2 className="text-base font-bold text-zinc-900">
                Your Cart ({totalItems})
              </h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-md px-2 py-1 text-sm font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              >
                Close ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-zinc-500">
                  Your cart is empty. Add products to place an order.
                </p>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-zinc-900">
                          {product.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {formatPKR(product.price)} each
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          className="h-7 w-7 rounded border border-zinc-300 text-sm font-bold text-zinc-700 hover:bg-zinc-100"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          className="h-7 w-7 rounded border border-zinc-300 text-sm font-bold text-zinc-700 hover:bg-zinc-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}

                  <form onSubmit={handleWhatsAppCheckout} className="mt-6 space-y-3 border-t border-zinc-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      Delivery Details
                    </p>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-[#065f46] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder="City (e.g. Sargodha, Lahore)"
                      className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-[#065f46] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Complete Delivery Address"
                      className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-[#065f46] focus:outline-none"
                    />

                    <div className="space-y-1 rounded-lg bg-zinc-50 p-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-600">Subtotal</span>
                        <span className="font-medium">{formatPKR(subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-600">Delivery</span>
                        <span className="font-medium">
                          {deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-zinc-200 pt-1.5 text-sm font-bold text-zinc-900">
                        <span>Total</span>
                        <span>{formatPKR(grandTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#065f46] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#044734]"
                    >
                      Order via WhatsApp
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
