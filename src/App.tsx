import React, { useState } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartModal from './components/CartModal';
import Dashboard from './components/Dashboard';
import ChatView from './components/ChatView';

import { Product, CartItem, Order, UserProfile, OrderStatus } from './types';
import { INITIAL_PRODUCTS, DEFAULT_USER, SHIPPING_SERVICES } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Send, RefreshCcw, ShieldCheck, HelpCircle, Store } from 'lucide-react';

export default function App() {
  // Global States
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Initialize with a preloaded sample order so user can immediately download an invoice in the dashboard!
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'INV-4820935',
      date: '10 Juni 2026',
      items: [
        {
          product: INITIAL_PRODUCTS[0], // Heavyweight Tee
          quantity: 2,
          selectedSize: 'L',
          selectedColor: 'Off White'
        },
        {
          product: INITIAL_PRODUCTS[1], // Linen Pants
          quantity: 1,
          selectedSize: 'XL',
          selectedColor: 'Cream'
        }
      ],
      totalAmount: 507000, // (139k*2) + 219k + 10k shipping cost
      shippingOption: 'Reguler (SiCepat/J&T)',
      shippingCost: 10000,
      status: 'Selesai',
      receiverName: 'Dimas Wijaya',
      receiverPhone: '0812-3456-7890',
      receiverAddress: 'Jl. Merpati No. 45, Kecamatan Coblong, Kota Bandung, Jawa Barat 40135',
      paymentMethod: 'PediaPay'
    }
  ]);

  const [currentTab, setCurrentTab] = useState<'home' | 'search' | 'cart' | 'dashboard' | 'chat' | 'seller'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // App settings
  const isSellerMode = currentTab === 'seller';
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProductChatContext, setActiveProductChatContext] = useState<Product | null>(null);

  // Cart Functions
  const handleAddToCart = (product: Product, quantity: number, size: string, color: string) => {
    const existingIndex = cart.findIndex(
      item => 
        item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      setCart([...cart, { product, quantity, selectedSize: size, selectedColor: color }]);
    }
    
    // Quick micro-reaction trigger
    setIsCartOpen(true);
  };

  const handleFastAddToCart = (product: Product) => {
    handleAddToCart(product, 1, product.sizes[0] || 'M', product.colors[0] || 'Off White');
  };

  const handleInstantBuy = (product: Product, quantity: number, size: string, color: string) => {
    // Add to cart first, then open Checkout langsung
    handleAddToCart(product, quantity, size, color);
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, quantity: number) => {
    const updated = [...cart];
    updated[index].quantity = quantity;
    setCart(updated);
  };

  const handleRemoveCartItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleDeductBalance = (amount: number) => {
    setUser({
      ...user,
      balance: Math.max(0, user.balance - amount)
    });
  };

  const handleTopUp = (amount: number) => {
    setUser({
      ...user,
      balance: user.balance + amount
    });
  };

  const handleAddNewOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
  };

  // Update order status (useful for Seller dashboard to update, User dashboard to reflect)
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Add Product (added via Seller dashboard)
  const handleAddNewProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
  };

  // Activate contextual chat on selector
  const handleInstantChat = (product: Product) => {
    setActiveProductChatContext(product);
    setCurrentTab('chat');
  };

  // Filter products based on search & category values
  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'Semua' || prod.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans">
      
      {/* Header Panel */}
      <Header
        user={user}
        cart={cart}
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          setSelectedProduct(null); // Clear selected product detail on tab shift
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        isSellerMode={isSellerMode}
        onToggleSellerMode={() => setCurrentTab(isSellerMode ? 'home' : 'seller')}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Screen Router layout body */}
      <main className="flex-1 pb-16">
        <AnimatePresence mode="wait">
          
          {/* CATALOG / HOME SCREEN */}
          {currentTab === 'home' && !selectedProduct && (
            <motion.div
              key="catalog-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 py-6 space-y-8"
            >
              {/* Home Hero Slider Banner (Tokopedia Style) */}
              <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 rounded-3xl p-6 md:p-10 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 min-h-[180px]">
                {/* Floating decor layers */}
                <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-white/10 rounded-full pointer-events-none blur-xl" />

                <div className="space-y-4 max-w-lg relative z-10 text-left">
                  <span className="bg-white/20 text-white font-bold text-[10px] uppercase font-mono px-3 py-1 rounded-full border border-white/25 inline-block">
                    TOKOPEDIA FASHION HUB
                  </span>
                  <h2 className="text-xl md:text-3xl font-extrabold tracking-tight leading-tight">
                    Gaya Minimalis Modern <br className="hidden md:block"/>
                    Diskon Hingga <span className="text-amber-300">50% Off</span>
                  </h2>
                  <p className="text-xs md:text-xs text-emerald-50 max-w-sm font-light">
                    Koleksi baju oversized heavyweight cotton, linen rami premium, dan outerwear stylish untuk menunjang padu padan elegan harianmu.
                  </p>
                </div>

                {/* Micro illustration banner visual cards stack */}
                <div className="flex gap-3 relative z-10 font-sans">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xs hidden sm:block">
                    <p className="text-[10px] text-emerald-100 font-bold">KODE PROMO</p>
                    <p className="text-xs font-black text-amber-300">GAYAMURNI</p>
                    <p className="text-[9px] text-white/80">Diskon Rp 20.000</p>
                  </div>

                  <div className="p-3 bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 shadow-xs hidden sm:block">
                    <p className="text-[10px] text-emerald-100 font-bold">MIN. BELANJA</p>
                    <p className="text-xs font-black text-white">Rp 100.000</p>
                    <p className="text-[9px] text-emerald-50">Free Ongkir Sameday</p>
                  </div>
                </div>
              </div>

              {/* Quick Flash Sale Banner collection list if search empty */}
              {!searchQuery && selectedCategory === 'Semua' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xs font-bold text-gray-800 flex items-center gap-1.5 font-sans">
                        <Sparkles size={14} className="text-emerald-500" /> Hot Deals & Rekomendasi Pilihan
                      </h3>
                      <p className="text-[10px] text-gray-400 mt-0.5">Produk pakaian terlaris dengan kepuasan pelanggan tertinggi.</p>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {products.slice(0, 4).map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onSelect={setSelectedProduct}
                        onFastAddToCart={handleFastAddToCart}
                        onInstantChat={handleInstantChat}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Main Catalog Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                  <div>
                    <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-mono">
                      {selectedCategory === 'Semua' ? 'Semua Koleksi Busana' : `Kategori: ${selectedCategory}`}
                    </h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Menunjukkan {filteredProducts.length} pakaian ready stock.</p>
                  </div>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-16 flex flex-col items-center justify-center gap-2 bg-white rounded-3xl border border-gray-100">
                    <span className="text-2xl">🔍</span>
                    <h4 className="font-bold text-xs text-gray-700">Pakaian Tidak Ditemukan</h4>
                    <p className="text-[10px] text-gray-400 px-8 max-w-sm leading-relaxed">
                      Kami tidak bisa menemukan pakaian yang cocok dengan pencarian kata "{searchQuery}". Ubah kata kunci atau pilih kategori lain.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                    {filteredProducts.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        onSelect={setSelectedProduct}
                        onFastAddToCart={handleFastAddToCart}
                        onInstantChat={handleInstantChat}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* SINGLE PRODUCT DETAIL SCREEN VIEW */}
          {selectedProduct && (
            <motion.div
              key="detail-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProductDetail
                product={selectedProduct}
                onBack={() => setSelectedProduct(null)}
                onAddToCart={handleAddToCart}
                onOpenChat={(prodId) => {
                  const prod = products.find(p => p.id === prodId);
                  if (prod) handleInstantChat(prod);
                }}
                onInstantBuy={handleInstantBuy}
              />
            </motion.div>
          )}

          {/* ACCOUNT & DASHBOARD VIEW SCREEN */}
          {currentTab === 'dashboard' && (
            <motion.div
              key="dashboard-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Dashboard
                user={user}
                orders={orders}
                products={products}
                onAddProduct={handleAddNewProduct}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onTopUp={handleTopUp}
                onUpdateUser={setUser}
                isSellerMode={false}
                onToggleSellerMode={() => setCurrentTab('seller')}
                onSelectProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentTab('home');
                }}
              />
            </motion.div>
          )}

          {/* ADMIN PORTAL / SELLER CENTER SCREEN */}
          {currentTab === 'seller' && (
            <motion.div
              key="seller-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Dashboard
                user={user}
                orders={orders}
                products={products}
                onAddProduct={handleAddNewProduct}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onTopUp={handleTopUp}
                onUpdateUser={setUser}
                isSellerMode={true}
                onToggleSellerMode={() => setCurrentTab('dashboard')}
                onSelectProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentTab('home');
                }}
              />
            </motion.div>
          )}

          {/* DYNAMIC CHAT SCREEN PANEL */}
          {currentTab === 'chat' && (
            <motion.div
              key="chat-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ChatView
                products={products}
                activeProductContext={activeProductChatContext}
                onClearProductContext={() => setActiveProductChatContext(null)}
                onSelectProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentTab('home');
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Slide-out checkout & cart sidebar drawer */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        user={user}
        onDeductBalance={handleDeductBalance}
        onAddNewOrder={handleAddNewOrder}
        onClearCart={handleClearCart}
      />

      {/* Footer / Bottom Info Bar */}
      <footer className="w-full bg-white/40 border-t border-white/60 backdrop-blur-md text-[11px] py-4 px-6 text-slate-500 mt-auto hidden md:block select-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6 items-center">
            <span className="flex items-center text-indigo-600 font-bold gap-1">
              <Store size={12} /> Toko Resmi Terpercaya
            </span>
            <span>Download App E-Commerce Pakaian</span>
            <span className="text-pink-500 font-semibold font-mono">Promo Hari Ini: Gratis Ongkir Rp20rb!</span>
          </div>
          <div className="flex gap-6 items-center font-medium">
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Tentang Kami</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Bantuan & Panduan</span>
            <span className="text-indigo-600 font-bold hover:underline cursor-pointer">Mitra E-Commerce</span>
          </div>
        </div>
      </footer>

      {/* Absolute Bottom floating utility indicators for better responsiveness */}
      <div className="fixed bottom-0 left-0 right-0 py-2.5 px-4 bg-white/80 backdrop-blur-md border-t border-gray-100 flex md:hidden items-center justify-around z-40 shadow-xl">
        <button 
          onClick={() => { setCurrentTab('home'); setSelectedProduct(null); }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${currentTab === 'home' ? 'text-emerald-600' : 'text-gray-400'}`}
        >
          <span className="text-sm">🏠</span>
          Beranda
        </button>

        <button 
          onClick={() => { setCurrentTab('chat'); }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${currentTab === 'chat' ? 'text-emerald-600' : 'text-gray-400'}`}
        >
          <span className="text-sm">💬</span>
          Chat
        </button>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1 text-[10px] font-bold text-gray-400 relative"
        >
          <span className="text-sm">🛒</span>
          Keranjang
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>

        <button 
          onClick={() => { setCurrentTab(isSellerMode ? 'seller' : 'dashboard'); }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${(currentTab === 'dashboard' || currentTab === 'seller') ? (isSellerMode ? 'text-amber-600' : 'text-emerald-600') : 'text-gray-400'}`}
        >
          <span className="text-sm">{isSellerMode ? '⚙️' : '👤'}</span>
          {isSellerMode ? 'Admin Toko' : 'Akun'}
        </button>
      </div>

    </div>
  );
}
