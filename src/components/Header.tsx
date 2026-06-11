import React, { useState } from 'react';
import { ShoppingCart, MessageSquare, User, Search, Store, Wallet, Bell, ChevronDown, Menu, X, Heart } from 'lucide-react';
import { UserProfile, CartItem } from '../types';

interface HeaderProps {
  user: UserProfile;
  cart: CartItem[];
  currentTab: 'home' | 'search' | 'cart' | 'dashboard' | 'chat' | 'seller';
  onTabChange: (tab: 'home' | 'search' | 'cart' | 'dashboard' | 'chat' | 'seller') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  isSellerMode: boolean;
  onToggleSellerMode: () => void;
  onOpenCart: () => void;
}

export default function Header({
  user,
  cart,
  currentTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  isSellerMode,
  onToggleSellerMode,
  onOpenCart
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories = ['Semua', 'Atasan', 'Bawahan', 'Outerwear', 'Aksesoris'];

  const handleCategoryClick = (cat: string) => {
    onCategorySelect(cat);
    setIsCategoryDropdownOpen(false);
    onTabChange('home');
  };

  return (
    <header className={`sticky top-0 z-50 bg-white/60 backdrop-blur-md border-b transition-all duration-300 ${isSellerMode ? 'border-orange-500/10 shadow-orange-500/[0.02]' : 'border-white/40 shadow-xs'}`}>
      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Logo and Brand (Conditional colors for Seller vs Customer) */}
        <div 
          onClick={() => { onTabChange(isSellerMode ? 'seller' : 'home'); onCategorySelect('Semua'); }} 
          className="flex items-center gap-2 cursor-pointer shrink-0 animate-fade-in animate-once"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md transition-all duration-300 ${
            isSellerMode 
              ? 'bg-gradient-to-br from-amber-550 to-orange-600 shadow-orange-100'
              : 'bg-gradient-to-br from-indigo-500 to-pink-500 shadow-indigo-100'
          }`}>
            TB
          </div>
          <div className="text-left">
            <h1 className="font-extrabold text-lg flex items-center gap-1.5 leading-none tracking-tight">
              <span className={`bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 ${
                isSellerMode 
                  ? 'from-amber-600 to-orange-600'
                  : 'from-indigo-600 to-pink-500'
              }`}>
                TokoBaju
              </span>
              {isSellerMode && (
                <span className="text-[9px] bg-orange-600 text-white font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                  Admin
                </span>
              )}
            </h1>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wide font-mono uppercase">
              {isSellerMode ? 'Merchant Portal' : 'Premium Wear'}
            </span>
          </div>
        </div>

        {/* CUSTOMER MODE NAVIGATION vs SELLER MODE NAVIGATION */}
        {!isSellerMode ? (
          <>
            {/* Categories Selector */}
            <div className="relative hidden lg:block">
              <button 
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors"
              >
                Kategori
                <ChevronDown size={14} className={`transform transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCategoryDropdownOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-48 bg-white/80 backdrop-blur-md border border-white/60 rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryClick(cat)}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${
                        selectedCategory === cat ? 'text-indigo-600 font-semibold bg-indigo-50/50' : 'text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Global Search Bar (Tokopedia Style) */}
            <div className="flex-1 max-w-xl relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari kaos oversized, jaket trucker, kemeja workwear..."
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (currentTab !== 'search' && currentTab !== 'home') {
                      onTabChange('home');
                    }
                  }}
                  className="w-full text-xs pl-10 pr-4 py-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-100 transition-all focus:bg-white text-slate-800 placeholder-slate-400 shadow-xs"
                />
                <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
              </div>
            </div>
          </>
        ) : (
          /* SELLER MODE STATUS BANNER placeholder */
          <div className="flex-1 max-w-md hidden md:flex justify-center items-center">
            <div className="flex items-center gap-2 px-5 py-2 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs font-semibold text-slate-600 select-none shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="font-bold text-[10px] uppercase tracking-wider text-orange-600 font-mono">Mode Seller Aktif</span>
              <span className="text-gray-300">|</span>
              <span className="text-[10px] text-gray-500">Pusat Manajemen Produk & Order Transaksi</span>
            </div>
          </div>
        )}

        {/* Quick Utility Indicators */}
        <div className="flex items-center gap-4.5">
          {!isSellerMode ? (
            <>
              {/* Wallet Balance Widget */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/50 backdrop-blur-md rounded-xl border border-white/60 font-sans cursor-pointer hover:bg-white/80 transition-all duration-300">
                <Wallet className="text-indigo-600 shrink-0" size={16} />
                <div className="text-left leading-none">
                  <p className="text-[9px] text-slate-400 font-semibold">Saldo PediaPay</p>
                  <p className="text-xs font-extrabold text-slate-800">Rp {user.balance.toLocaleString('id-ID')}</p>
                </div>
              </div>

              {/* Cart Icon */}
              <div className="relative cursor-pointer" onClick={onOpenCart}>
                <button className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/40 rounded-xl transition-all">
                  <ShoppingCart size={20} />
                </button>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
            </>
          ) : null}

          {/* Chat Icon - Always accessible, active highlight depends on tab */}
          <div className="relative cursor-pointer" onClick={() => onTabChange('chat')}>
            <button className={`p-2 rounded-xl transition-all ${
              currentTab === 'chat' 
                ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' 
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/40'
            }`}>
              <MessageSquare size={20} />
            </button>
          </div>

          {/* Bell Notifications */}
          <button className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/40 rounded-xl transition-all hidden md:block">
            <Bell size={20} />
          </button>

          {/* Divider Custom */}
          <span className="w-px h-5 bg-white/40 hidden md:block"></span>

          {/* Dashboard/Profile Selector */}
          <button 
            type="button"
            onClick={() => onTabChange('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all ${
              currentTab === 'dashboard'
                ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white border-transparent shadow-xs font-extrabold'
                : 'border-white bg-white/40 backdrop-blur-md md:border-white/60 hover:border-indigo-400/50 hover:bg-white/80 text-slate-700 font-medium'
            }`}
          >
            <User size={18} className={currentTab === 'dashboard' ? 'text-white' : 'text-slate-500'} />
            <span className="text-xs hidden md:block">{user.name.split(' ')[0]}</span>
          </button>

          {/* Toggle Seller Mode Button */}
          <button
            type="button"
            onClick={onToggleSellerMode}
            className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-bold hidden xl:flex items-center gap-1.5 transition-all outline-hidden ${
              isSellerMode 
                ? 'bg-slate-900 text-white shadow-xs hover:bg-slate-800'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100'
            }`}
          >
            <Store size={14} />
            {isSellerMode ? 'Belanja (Mode Pembeli)' : 'Buka Toko / Seller'}
          </button>

          {/* Responsive Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:bg-white/40 rounded-xl border border-transparent hover:border-white/40"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Floating Category horizontal bar for better mobile browsing */}
      {!isSellerMode && (
        <div className="bg-white border-t border-gray-100 py-1.5 overflow-x-auto hide-scrollbar scroll-smooth flex gap-2 px-4 shadow-2xs md:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all font-sans font-medium border ${
                selectedCategory === cat 
                  ? 'bg-emerald-500 text-white border-emerald-500 font-semibold' 
                  : 'bg-gray-50 text-gray-600 border-gray-200/80 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
          {/* Quick Balance Mobile */}
          <div className="flex items-center gap-1 px-3.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full shrink-0 text-xs font-semibold">
            <Wallet size={12} className="text-amber-600" />
            <span>Rp {user.balance.toLocaleString('id-ID')}</span>
          </div>
        </div>
      )}

      {/* Mobile Backdrop & Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[102px] z-45 bg-black/40 backdrop-blur-xs md:hidden animate-fade-in" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="bg-white p-5 rounded-b-2xl shadow-xl flex flex-col gap-4 max-h-[80vh] overflow-y-auto animate-slide-down"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1 inline-block py-2">
              <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Navigasi Akun</h3>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button 
                  onClick={() => { onTabChange('dashboard'); setMobileMenuOpen(false); }}
                  className="p-3 border border-gray-100 hover:border-emerald-500 text-left rounded-xl hover:bg-emerald-50/20"
                >
                  <User size={16} className="text-emerald-500 inline mr-1.5" />
                  <span className="text-xs font-medium text-gray-700">Profil & Riwayat</span>
                </button>
                <button 
                  onClick={() => { onTabChange('chat'); setMobileMenuOpen(false); }}
                  className="p-3 border border-gray-100 hover:border-emerald-500 text-left rounded-xl hover:bg-emerald-50/20"
                >
                  <MessageSquare size={16} className="text-emerald-500 inline mr-1.5" />
                  <span className="text-xs font-medium text-gray-700">Chat Pelanggan</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1 pt-1.5 border-t border-gray-100">
              <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Akses Portal Seller</h3>
              <div className="mt-2">
                <button
                  onClick={() => { onToggleSellerMode(); setMobileMenuOpen(false); }}
                  className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs ${
                    isSellerMode 
                      ? 'bg-slate-900 border border-slate-750 text-white'
                      : 'bg-indigo-600 text-white'
                  }`}
                >
                  <Store size={16} />
                  {isSellerMode ? 'Belanja (Mode Pembeli)' : 'Kelola Toko (Admin)'}
                </button>
              </div>
            </div>

            {!isSellerMode && (
              <div className="bg-neutral-50 p-3 rounded-xl border border-gray-100 mt-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400">Total Belanjaan Kamu</p>
                    <p className="text-xs font-bold text-gray-800">{cartCount} Barang di Keranjang</p>
                  </div>
                  <button 
                    onClick={() => { onOpenCart(); setMobileMenuOpen(false); }}
                    className="text-xs text-emerald-600 font-bold bg-white border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50"
                  >
                    Lihat Keranjang
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
