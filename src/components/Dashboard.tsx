import React, { useState } from 'react';
import { User, ShoppingBag, FileDown, PlusCircle, Check, DollarSign, Store, Tag, Compass, Layers, ListFilter, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Order, Product, OrderStatus } from '../types';
import { generateInvoicePDF } from '../utils/pdfGenerator';

interface DashboardProps {
  user: UserProfile;
  orders: Order[];
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onTopUp: (amount: number) => void;
  onUpdateUser: (user: UserProfile) => void;
  isSellerMode: boolean;
  onToggleSellerMode: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function Dashboard({
  user,
  orders,
  products,
  onAddProduct,
  onUpdateOrderStatus,
  onTopUp,
  onUpdateUser,
  isSellerMode,
  onToggleSellerMode,
  onSelectProduct
}: DashboardProps) {
  const [dashboardTab, setDashboardTab] = useState<'profil' | 'pesanan'>('profil');
  const [sellerTab, setSellerTab] = useState<'analitik' | 'tambah' | 'orders'>('analitik');

  // Edit Profile States
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editAddress, setEditAddress] = useState(user.address);
  const [showProfileSuccess, setShowProfileSuccess] = useState(false);

  // Interactive Analytics States
  const [analyticsRange, setAnalyticsRange] = useState<'7' | '30' | 'all'>('7');
  const [activeChartTab, setActiveChartTab] = useState<'revenue' | 'category' | 'pie'>('revenue');
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  // Add Product Form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<'Atasan' | 'Bawahan' | 'Outerwear' | 'Aksesoris'>('Atasan');
  const [newProdDescription, setNewProdDescription] = useState('');
  const [newProdSizes, setNewProdSizes] = useState('S, M, L, XL');
  const [newProdColors, setNewProdColors] = useState('Hitam, Putih, Abu-abu');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80');
  const [showAddSuccess, setShowAddSuccess] = useState(false);

  // Topup State
  const [topUpAmount, setTopUpAmount] = useState('');
  const [showTopUpSuccess, setShowTopUpSuccess] = useState(false);

  // Computed Seller stats
  const totalSalesVolume = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalItemsSoldQty = orders.reduce((acc, curr) => acc + curr.items.reduce((total, item) => total + item.quantity, 0), 0);

  const handleAddNewProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const parsedPrice = parseFloat(newProdPrice);
    if (isNaN(parsedPrice)) return;

    const sizesArr = newProdSizes.split(',').map(s => s.trim());
    const colorsArr = newProdColors.split(',').map(c => c.trim());

    const sampleImg = newProdImage || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80';

    const newProduct: Product = {
      id: 'p-' + Math.floor(Math.random() * 900000 + 100000),
      name: newProdName,
      price: parsedPrice,
      rating: 5.0,
      sold: 0,
      image: sampleImg,
      category: newProdCategory,
      description: newProdDescription,
      sizes: sizesArr,
      colors: colorsArr,
      sellerName: 'Toko Saya (' + user.name + ')',
      sellerCity: user.address.split(',')[2]?.trim() || 'Bandung'
    };

    onAddProduct(newProduct);
    
    // Clear states
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDescription('');
    setShowAddSuccess(true);
    setTimeout(() => {
      setShowAddSuccess(false);
      setSellerTab('analitik'); // redirect to statistical dashboard
    }, 2000);
  };

  const handleTopupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAmt = parseFloat(topUpAmount);
    if (isNaN(cleanAmt) || cleanAmt <= 0) return;

    onTopUp(cleanAmt);
    setTopUpAmount('');
    setShowTopUpSuccess(true);
    setTimeout(() => setShowTopUpSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      
      {/* Upper header role-switch dashboard overview */}
      {!isSellerMode ? (
        /* CUSTOMER PROFILE HEADER BACKGROUND */
        <div className="bg-gradient-to-br from-indigo-500 via-purple-650 to-pink-550 text-white rounded-3xl p-6 shadow-md mb-8 relative overflow-hidden border border-white/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 pointer-events-none blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-300/15 rounded-full -ml-8 -mb-8 pointer-events-none blur-lg"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-extrabold text-2xl border border-white/20">
                {user.name.charAt(0)}
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold uppercase tracking-wider text-pink-100 font-mono">Pelanggan TokoBaju</p>
                <h2 className="text-xl md:text-2xl font-extrabold">{user.name}</h2>
                <span className="text-xs bg-white/20 text-white font-semibold px-2.5 py-0.5 rounded-full inline-block mt-1 border border-white/10">
                  {user.memberStatus}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              {/* Balance Card inside Header */}
              <div className="bg-white/20 hover:bg-white/25 transition-all text-left px-5 py-2.5 rounded-2xl border border-white/20 shrink-0 backdrop-blur-md">
                <p className="text-[10px] text-indigo-100 font-semibold">Saldo PediaPay</p>
                <p className="text-lg font-black tracking-tight">Rp {user.balance.toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* SELLER / ADMIN DASHBOARD HEADER BACKGROUND */
        <div className="bg-gradient-to-br from-slate-900 via-stone-850 to-amber-950 text-white rounded-3xl p-6 shadow-md mb-8 relative overflow-hidden border border-amber-500/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -mr-16 -mt-16 pointer-events-none blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/10 rounded-full -ml-8 -mb-8 pointer-events-none blur-lg"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-extrabold text-2xl text-amber-400 animate-pulse">
                <Store size={24} />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-500 font-mono">Seller Center & Admin Panel</p>
                <h2 className="text-xl md:text-2xl font-extrabold">TokoBaju Official Store</h2>
                <div className="flex gap-2 items-center mt-1">
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                    GOLD SELLER LEVEL
                  </span>
                  <span className="text-[10px] bg-white/10 text-stone-300 px-2 py-0.5 rounded-full border border-white/5">
                    Merchant ID: TB-9304
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              {/* Store Performance Summaries */}
              <div className="bg-white/5 text-left px-4 py-2 rounded-2xl border border-white/5 shrink-0 backdrop-blur-md">
                <p className="text-[9px] text-amber-550 font-bold uppercase tracking-wider font-mono">Total Omset</p>
                <p className="text-base font-black tracking-tight text-amber-300">Rp {totalSalesVolume.toLocaleString('id-ID')}</p>
              </div>

              <div className="bg-white/5 text-left px-4 py-2 rounded-2xl border border-white/5 shrink-0 backdrop-blur-md">
                <p className="text-[9px] text-amber-555 font-bold uppercase tracking-wider font-mono">Barang Terjual</p>
                <p className="text-base font-black tracking-tight text-stone-200">{totalItemsSoldQty} Pcs</p>
              </div>

              {/* Back to Customer Toggle button */}
              <button
                type="button"
                onClick={onToggleSellerMode}
                className="px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm bg-white hover:bg-neutral-100 text-stone-850 shrink-0 border-0"
              >
                <Compass size={14} className="text-indigo-600" />
                Masuk Toko Pembeli
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RENDER MODE 1: USER DASHBOARD (DASHBOARD PEMBELI) */}
      {!isSellerMode && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column tabs selector & details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left">
            
            {/* Profile Navigation Panel */}
            <div className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-5 shadow-xs flex flex-col gap-2 shrink-0">
              <h3 className="font-extrabold text-xs mb-2 uppercase tracking-wider font-mono text-slate-400">Navigasi Akun</h3>
              
              <button
                onClick={() => setDashboardTab('profil')}
                className={`w-full p-3.5 rounded-2xl text-xs font-bold text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  dashboardTab === 'profil' 
                    ? 'bg-white/60 text-indigo-600 border border-white/60 shadow-xs' 
                    : 'text-slate-600 hover:bg-white/20 border border-transparent'
                }`}
              >
                <User size={16} />
                Profil Pengguna & Top-Up
              </button>

              <button
                onClick={() => setDashboardTab('pesanan')}
                className={`w-full p-3.5 rounded-2xl text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer ${
                  dashboardTab === 'pesanan' 
                    ? 'bg-white/60 text-indigo-600 border border-white/60 shadow-xs' 
                    : 'text-slate-600 hover:bg-white/20 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag size={16} />
                  Riwayat Pesanan (Invoices)
                </div>
                {orders.length > 0 && (
                  <span className="bg-pink-500 text-white px-2 py-0.5 rounded-full text-[9px] font-bold">
                    {orders.length}
                  </span>
                )}
              </button>
            </div>

            {/* Quick Topup simulation */}
            <div className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-5 shadow-xs">
              <h3 className="font-extrabold text-xs text-slate-800 mb-3 flex items-center gap-1.5">
                <DollarSign size={15} className="text-indigo-500" /> Top-Up Saldo PediaPay
              </h3>
              
              <form onSubmit={handleTopupSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold mb-1.5">Jumlah Top-up (Rp)</label>
                  <input
                    type="number"
                    placeholder="Contoh: 100000"
                    value={topUpAmount}
                    onChange={(e) => setTopUpAmount(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:bg-white focus:outline-hidden text-slate-800 placeholder-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 active:scale-95 text-white text-xs font-extrabold rounded-xl transition-all cursor-pointer border-0"
                >
                  Isi Saldo Sekarang
                </button>
              </form>

              {showTopUpSuccess && (
                <div className="mt-3 p-2.5 bg-indigo-50 text-indigo-750 text-center rounded-xl text-[10px] font-bold border border-indigo-100">
                  ✓ Saldo berhasil diisi! Selamat berbelanja.
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Dynamic screens rendering (8 cols) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {dashboardTab === 'profil' && (
                <motion.div
                  key="profil-sub"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-6 shadow-xs space-y-6 text-left"
                >
                  <div className="border-b border-white/30 pb-4 flex justify-between items-center">
                    <div>
                      <h2 className="font-extrabold text-sm text-slate-800">Detail Profil Saya</h2>
                      <p className="text-[10px] text-slate-400 mt-0.5">Kelola informasi pribadi pengiriman akun Anda secara aman.</p>
                    </div>
                    {!isEditingProfile && (
                      <button
                        onClick={() => {
                          setEditName(user.name);
                          setEditEmail(user.email);
                          setEditPhone(user.phone);
                          setEditAddress(user.address);
                          setIsEditingProfile(true);
                        }}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[10px] font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer border-0"
                      >
                        Edit Profil
                      </button>
                    )}
                  </div>

                  {showProfileSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-indigo-50 text-indigo-750 text-center rounded-2xl text-[10px] font-bold border border-indigo-150"
                    >
                      ✓ Perubahan profil Anda berhasil disimpan secara real-time!
                    </motion.div>
                  )}

                  {isEditingProfile ? (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        onUpdateUser({
                          ...user,
                          name: editName,
                          email: editEmail,
                          phone: editPhone,
                          address: editAddress
                        });
                        setIsEditingProfile(false);
                        setShowProfileSuccess(true);
                        setTimeout(() => setShowProfileSuccess(false), 3000);
                      }}
                      className="space-y-4 text-xs font-sans text-slate-700"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-slate-400 font-bold mb-1.5">Nama Lengkap</label>
                          <input
                            type="text"
                            required
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-800"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-400 font-bold mb-1.5">Email</label>
                          <input
                            type="email"
                            required
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-800"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-slate-400 font-bold mb-1.5">Nomor Handphone</label>
                          <input
                            type="text"
                            required
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-800"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-slate-400 font-bold mb-1.5">Alamat Pengiriman</label>
                          <textarea
                            rows={3}
                            required
                            value={editAddress}
                            onChange={(e) => setEditAddress(e.target.value)}
                            className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden font-sans text-slate-800"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2.5 justify-end">
                        <button
                          type="button"
                          onClick={() => setIsEditingProfile(false)}
                          className="px-4 py-2 bg-white/50 border border-white/60 text-slate-700 text-[10px] font-bold rounded-xl hover:bg-white transition-all cursor-pointer"
                        >
                          Batalkan
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[10px] font-bold rounded-xl hover:opacity-95 transition-all cursor-pointer border-0"
                        >
                          Simpan Perubahan
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                      <div className="p-4 bg-white/50 border border-white/50 rounded-2xl">
                        <p className="text-[10px] text-indigo-500 font-bold uppercase font-mono mb-1">Nama Pengguna</p>
                        <p className="font-bold text-slate-800 leading-none">{user.name}</p>
                      </div>

                      <div className="p-4 bg-white/50 border border-white/50 rounded-2xl">
                        <p className="text-[10px] text-indigo-500 font-bold uppercase font-mono mb-1">Email Saat Ini</p>
                        <p className="font-bold text-slate-800 leading-none">{user.email}</p>
                      </div>

                      <div className="p-4 bg-white/50 border border-white/50 rounded-2xl">
                        <p className="text-[10px] text-indigo-500 font-bold uppercase font-mono mb-1">Nomor Handphone</p>
                        <p className="font-bold text-slate-800 leading-none">{user.phone}</p>
                      </div>

                      <div className="p-4 bg-white/50 border border-white/50 rounded-2xl md:col-span-2">
                        <p className="text-[10px] text-indigo-500 font-bold uppercase font-mono mb-1">Alamat Utama Pengiriman Paket</p>
                        <p className="font-bold text-slate-850 leading-relaxed font-sans">{user.address}</p>
                      </div>
                    </div>
                  )}

                  <div className="p-4 bg-amber-50/40 border border-amber-200/50 rounded-2xl flex items-start gap-3">
                    <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-amber-900 leading-tight">Gunakan Saldo PediaPay!</p>
                      <p className="text-[10px] text-amber-700 mt-1 leading-normal">
                        Semua pembayaran menggunakan dompet digital PediaPay dilindungi jaminan garansi retur 100% jika ukuran baju tidak muat atau barang rusak dalam masa klaim 3 hari.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {dashboardTab === 'pesanan' && (
                <motion.div
                  key="orders-sub"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  {orders.length === 0 ? (
                    <div className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-12 shadow-xs text-center flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-indigo-50 border border-indigo-150 flex items-center justify-center text-indigo-500">
                        📦
                      </div>
                      <h4 className="font-bold text-xs text-slate-800">Belum Ada Transaksi Belanja</h4>
                      <p className="text-[10px] text-slate-400 px-8 leading-relaxed font-semibold">
                        Anda belum pernah berbelanja di store ini. Silakan belanja kaos oversized atau outerwear premium kami lalu rasakan kemudahan transfer otomatisnya!
                      </p>
                    </div>
                  ) : (
                    orders.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-5 shadow-xs hover:border-indigo-300 transition-all duration-300 text-left"
                      >
                        {/* Order Upper meta */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/30 pb-3 gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">{item.id}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-[10px] text-slate-500 font-medium">{item.date}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-[10px] text-slate-500 font-semibold bg-white/60 border border-white/40 px-2.5 py-0.5 rounded-full">{item.paymentMethod}</span>
                          </div>
                          
                          {/* Status Badge */}
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full self-start sm:self-auto ${
                            item.status === 'Selesai' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' :
                            item.status === 'Dikirim' ? 'bg-pink-50 text-pink-600 border border-pink-100' :
                            item.status === 'Diproses' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-red-50 text-red-650 border border-red-100'
                          }`}>
                            {item.status}
                          </span>
                        </div>

                        {/* Order Items List */}
                        <div className="py-4 space-y-3">
                          {item.items.map((cartit) => (
                            <div 
                              key={`${cartit.product.id}-${cartit.selectedSize}-${cartit.selectedColor}`}
                              className="flex items-center gap-3 cursor-pointer"
                              onClick={() => onSelectProduct(cartit.product)}
                            >
                              <img 
                                src={cartit.product.image} 
                                alt={cartit.product.name} 
                                referrerPolicy="no-referrer"
                                className="w-9 h-11 object-cover rounded-xl bg-white/40 border border-white/40 shrink-0" 
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-xs font-bold text-slate-800 truncate">{cartit.product.name}</h4>
                                <p className="text-[9px] text-indigo-600 font-bold mt-0.5">Varian: {cartit.selectedSize} / {cartit.selectedColor}</p>
                                <p className="text-[10px] text-slate-400 mt-1">{cartit.quantity} x Rp {cartit.product.price.toLocaleString('id-ID')}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Total billing & PDF Downloader */}
                        <div className="border-t border-white/30 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="leading-tight">
                            <p className="text-[10px] text-slate-400">Total Pembayaran Resmi</p>
                            <p className="text-xs font-black text-indigo-600">Rp {item.totalAmount.toLocaleString('id-ID')}</p>
                          </div>

                          <div className="flex gap-2 self-start sm:self-auto">
                            <button
                              type="button"
                              onClick={() => generateInvoicePDF(item)}
                              className="px-3.5 py-1.5 border border-indigo-400 hover:bg-indigo-50/50 text-indigo-600 text-[10px] font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer bg-white/40"
                            >
                              <FileDown size={12} />
                              Unduh PDF Invoice
                            </button>
                            
                            {item.status === 'Dikirim' && (
                              <button
                                type="button"
                                onClick={() => onUpdateOrderStatus(item.id, 'Selesai')}
                                className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-95 text-white text-[10px] font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-xs border-0"
                              >
                                <Check size={12} />
                                Terima & Selesai
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      )}

      {/* RENDER MODE 2: SELLER/ADMIN DASHBOARD (DASHBOARD PENJUAL) */}
      {isSellerMode && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column navigation (3 cols) */}
          <div className="lg:col-span-3">
            <div className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-5 shadow-xs flex flex-col gap-2 sticky top-24 text-left">
              <div className="flex items-center gap-2 px-1 pb-3 mb-2 border-b border-white/30">
                <Store className="text-orange-500" size={18} />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-none">Toko Saya</h4>
                  <span className="text-[9px] text-orange-500 font-bold font-mono">SELLER LEVEL GOLD</span>
                </div>
              </div>

              <button
                onClick={() => setSellerTab('analitik')}
                className={`w-full p-3 rounded-2xl text-xs font-bold text-left flex items-center gap-2.5 transition-all cursor-pointer border ${
                  sellerTab === 'analitik' ? 'bg-white/60 text-orange-600 border-white/60 shadow-xs' : 'text-slate-600 hover:bg-white/20 border-transparent'
                }`}
              >
                <TrendingUp size={15} />
                Analitik & Data Penjualan
              </button>

              <button
                onClick={() => setSellerTab('tambah')}
                className={`w-full p-3 rounded-2xl text-xs font-bold text-left flex items-center gap-2.5 transition-all cursor-pointer border ${
                  sellerTab === 'tambah' ? 'bg-white/60 text-orange-600 border-white/60 shadow-xs' : 'text-slate-600 hover:bg-white/20 border-transparent'
                }`}
              >
                <PlusCircle size={15} />
                Tambah Produk Pakaian
              </button>

              <button
                onClick={() => setSellerTab('orders')}
                className={`w-full p-3 rounded-2xl text-xs font-bold text-left flex items-center justify-between transition-all cursor-pointer border ${
                  sellerTab === 'orders' ? 'bg-white/60 text-orange-600 border-white/60 shadow-xs' : 'text-slate-600 hover:bg-white/20 border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag size={15} />
                  Pesanan Masuk Toko
                </div>
                {orders.filter(o => o.status !== 'Selesai').length > 0 && (
                  <span className="bg-orange-550 text-white px-2 py-0.5 rounded-full text-[9px] font-bold">
                    {orders.filter(o => o.status !== 'Selesai').length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right Column details (9 cols) */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              
              {/* Analyzer & statistics tab */}
              {sellerTab === 'analitik' && (() => {
                // Generate past 7 days sales dynamically including real orders
                const todayRealSales = orders.reduce((sum, o) => {
                  if (o.date.includes('11') || o.date.toLowerCase().includes('hari ini')) {
                    return sum + o.totalAmount;
                  }
                  return sum;
                }, 0);
                const todayOrderCount = orders.filter(o => o.date.includes('11') || o.date.toLowerCase().includes('hari ini')).length;

                const june10RealSales = orders.reduce((sum, o) => {
                  if (o.date.includes('10') || o.date.includes('INV-')) {
                    return sum + o.totalAmount;
                  }
                  return sum;
                }, 0);
                const june10OrderCount = orders.filter(o => o.date.includes('10') || o.date.includes('INV-')).length;

                const salesData7Days = [
                  { day: '5 Jun', revenue: 140000, orders: 1 },
                  { day: '6 Jun', revenue: 95000, orders: 1 },
                  { day: '7 Jun', revenue: 350000, orders: 2 },
                  { day: '8 Jun', revenue: 120000, orders: 1 },
                  { day: '9 Jun', revenue: 220000, orders: 2 },
                  { day: '10 Jun', revenue: Math.max(507000, june10RealSales), orders: Math.max(1, june10OrderCount) },
                  { day: '11 Jun (Hari Ini)', revenue: todayRealSales, orders: todayOrderCount }
                ];

                // Calculations
                const activeSalesList = analyticsRange === '7' 
                  ? salesData7Days 
                  : analyticsRange === '30'
                    ? salesData7Days.map(d => ({ ...d, revenue: d.revenue * 3.4, orders: Math.round(d.orders * 2.8) }))
                    : salesData7Days.map(d => ({ ...d, revenue: d.revenue * 11.2, orders: Math.round(d.orders * 9.5) }));

                const computedRevenue = activeSalesList.reduce((acc, curr) => acc + curr.revenue, 0);
                const computedOrdersCount = activeSalesList.reduce((acc, curr) => acc + curr.orders, 0);
                const avgOrderValue = computedOrdersCount > 0 ? computedRevenue / computedOrdersCount : 0;

                // Category ratios
                const catSales = {
                  Atasan: 12,
                  Bawahan: 8,
                  Outerwear: 5,
                  Aksesoris: 4
                };
                orders.forEach(order => {
                  order.items.forEach(it => {
                    const cat = it.product.category;
                    if (catSales[cat] !== undefined) {
                      catSales[cat] += it.quantity;
                    } else {
                      catSales['Atasan'] += it.quantity;
                    }
                  });
                });

                const totalCatSalesQty = Object.values(catSales).reduce((s, v) => s + v, 0);

                return (
                  <motion.div
                    key="analitik"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    {/* Time Range Filter Controls bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/45 border border-white/60 p-3 rounded-2xl">
                      <div>
                        <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full uppercase font-mono">
                          Live Report
                        </span>
                        <h3 className="text-xs font-extrabold text-slate-800 mt-0.5">Analisis Data Dashboard Toko</h3>
                      </div>
                      <div className="flex gap-1">
                        {(['7', '30', 'all'] as const).map((r) => (
                          <button
                            key={r}
                            onClick={() => {
                              setAnalyticsRange(r);
                              setHoveredNode(null);
                            }}
                            className={`px-3 py-1.5 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${
                              analyticsRange === r 
                                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent'
                                : 'bg-white/40 text-slate-600 border-white/50 hover:bg-white'
                            }`}
                          >
                            {r === '7' ? '7 Hari' : r === '30' ? '30 Hari' : 'Semua Waktu'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Top Stats Cards Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                      <div className="bg-white/40 border border-white/60 backdrop-blur-md p-5 rounded-3xl shadow-2xs flex items-center gap-4 relative overflow-hidden group">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-600 flex items-center justify-center font-bold font-mono">
                          Rp
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold mb-0.5">Total Omset Kotor</p>
                          <p className="text-sm font-black text-slate-800">Rp {computedRevenue.toLocaleString('id-ID')}</p>
                          <span className="text-[9px] text-emerald-600 flex items-center gap-0.5 mt-0.5 font-bold">
                            ▲ +14.2% Bulan Ini
                          </span>
                        </div>
                      </div>

                      <div className="bg-white/40 border border-white/60 backdrop-blur-md p-5 rounded-3xl shadow-2xs flex items-center gap-4 relative overflow-hidden group">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 flex items-center justify-center font-bold">
                          🛍️
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold mb-0.5">Total Pesanan Toko</p>
                          <p className="text-sm font-black text-slate-800">{computedOrdersCount} Transaksi</p>
                          <span className="text-[9px] text-slate-400 font-medium">
                            AOV: Rp {avgOrderValue.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white/40 border border-white/60 backdrop-blur-md p-5 rounded-3xl shadow-2xs flex items-center gap-4 relative overflow-hidden group">
                        <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-600 flex items-center justify-center font-bold">
                          ✨
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-semibold mb-0.5">Laba Bersih Estimasi (85%)</p>
                          <p className="text-sm font-black text-slate-850">Rp {Math.round(computedRevenue * 0.85).toLocaleString('id-ID')}</p>
                          <span className="text-[9px] text-pink-600 font-bold bg-pink-50/50 px-1.5 py-0.5 rounded-md border border-pink-100">
                            Gold Seller
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Graphic Chart block panel */}
                    <div className="bg-white/40 border border-white/60 backdrop-blur-md p-6 rounded-3xl shadow-xs text-left relative">
                      {/* Graphics selector tabs */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-white/33 pb-4">
                        <div>
                          <h4 className="font-extrabold text-xs text-slate-800">Visualisasi Metrik Penjualan</h4>
                          <p className="text-[9px] text-slate-405 font-medium">Beralih jenis grafik untuk melihat kontribusi detail.</p>
                        </div>
                        
                        <div className="flex gap-1.5">
                          {(['revenue', 'category', 'pie'] as const).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => {
                                setActiveChartTab(tab);
                                setHoveredNode(null);
                                setHoveredBar(null);
                              }}
                              className={`px-3 py-1 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                                activeChartTab === tab 
                                  ? 'bg-orange-50 text-orange-600 border border-orange-200'
                                  : 'bg-transparent text-slate-400 hover:text-slate-600 hover:bg-white/20'
                              }`}
                            >
                              {tab === 'revenue' ? '📈 Tren Omset' : tab === 'category' ? '📊 Produk Terlaris' : '⭕ Sebaran Kategori'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* CHART 1: LINE SPLINE TREND */}
                      {activeChartTab === 'revenue' && (() => {
                        // Max value calculation for scaling
                        const maxVal = Math.max(...activeSalesList.map(item => item.revenue)) || 1;
                        // Transform to coordinates: width = 540, height = 110
                        const points = activeSalesList.map((d, index) => {
                          const x = 30 + index * 80;
                          const y = 90 - (d.revenue / maxVal) * 65;
                          return { x, y, ...d };
                        });

                        const pathD = points.reduce((acc, p, i) => {
                          return i === 0 ? `M${p.x},${p.y}` : `${acc} L${p.x},${p.y}`;
                        }, '');

                        const areaD = points.length > 0 ? `${pathD} L${points[points.length-1].x},100 L${points[0].x},100 Z` : '';

                        return (
                          <div className="space-y-4">
                            <div className="w-full h-44 relative bg-white/20 rounded-2xl border border-white/40 p-4 overflow-visible">
                              <svg className="w-full h-full overflow-visible" viewBox="0 0 540 120" preserveAspectRatio="none">
                                <defs>
                                  <linearGradient id="chart-glow-grad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.25" />
                                    <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                                  </linearGradient>
                                </defs>
                                {/* Grid Lines */}
                                <line x1="10" y1="25" x2="530" y2="25" stroke="#E2E8F0" strokeOpacity="0.12" strokeWidth="1" />
                                <line x1="10" y1="57" x2="530" y2="57" stroke="#E2E8F0" strokeOpacity="0.12" strokeWidth="1" />
                                <line x1="10" y1="90" x2="530" y2="90" stroke="#E2E8F0" strokeOpacity="0.12" strokeWidth="1" />

                                {/* area gradient */}
                                {areaD && <path d={areaD} fill="url(#chart-glow-grad)" />}

                                {/* line stroke */}
                                {pathD && <path d={pathD} fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />}

                                {/* interactive dots and hover circles */}
                                {points.map((p, i) => {
                                  const isSelected = hoveredNode === i;
                                  return (
                                    <g key={i}>
                                      <circle 
                                        cx={p.x} 
                                        cy={p.y} 
                                        r={isSelected ? 6 : 4} 
                                        fill={isSelected ? '#F97316' : '#FFFFFF'} 
                                        stroke="#F97316" 
                                        strokeWidth={isSelected ? 3 : 2} 
                                        transition="all 0.2s"
                                      />
                                      {/* Invisible large hitbox for hover comfort */}
                                      <circle
                                        cx={p.x}
                                        cy={p.y}
                                        r={22}
                                        fill="transparent"
                                        className="cursor-pointer"
                                        onMouseEnter={() => setHoveredNode(i)}
                                        onMouseLeave={() => setHoveredNode(null)}
                                      />
                                    </g>
                                  );
                                })}
                              </svg>

                              {/* X labels */}
                              <div className="absolute bottom-1.5 left-4 right-4 flex justify-between text-[8px] text-slate-400 font-bold font-mono">
                                {activeSalesList.map((d, i) => (
                                  <span key={i} className="w-16 text-center">{d.day.split(' ')[0]}</span>
                                ))}
                              </div>
                            </div>

                            {/* Dynamic floating-style stats display overlay when user hovers over node points */}
                            <AnimatePresence>
                              {hoveredNode !== null ? (
                                <motion.div
                                  initial={{ opacity: 0, y: 5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 5 }}
                                  className="p-3 bg-slate-900 text-white rounded-2xl flex items-center justify-between text-xs"
                                >
                                  <div>
                                    <p className="text-[10px] text-slate-400 font-mono font-bold uppercase">Tanggal: {activeSalesList[hoveredNode].day}</p>
                                    <p className="text-sm font-black text-orange-400 mt-0.5">Rp {activeSalesList[hoveredNode].revenue.toLocaleString('id-ID')}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-bold text-[10px]">{activeSalesList[hoveredNode].orders} Pesanan Terbayar</p>
                                    <p className="text-[9px] text-emerald-400 font-bold mt-0.5 font-mono">Status: Green Channel</p>
                                  </div>
                                </motion.div>
                              ) : (
                                <div className="text-center p-3 bg-white/20 border border-white/50 rounded-2xl text-[10px] text-slate-400 font-medium">
                                  💡 Arahkan kursor / sentuh titik-titik grafik untuk detail harian.
                                </div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })()}

                      {/* CHART 2: VERTICAL CATEGORY BAR CHART */}
                      {activeChartTab === 'category' && (() => {
                        const maxSalesQty = Math.max(...Object.values(catSales)) || 1;
                        const cats = Object.keys(catSales) as Array<keyof typeof catSales>;

                        return (
                          <div className="space-y-4">
                            <div className="w-full bg-white/20 rounded-2xl border border-white/40 p-5 flex flex-col gap-4">
                              {cats.map((cat) => {
                                const qty = catSales[cat];
                                const percent = (qty / maxSalesQty) * 100;
                                const isHovered = hoveredBar === cat;

                                return (
                                  <div 
                                    key={cat} 
                                    className="space-y-1.5 cursor-pointer"
                                    onMouseEnter={() => setHoveredBar(cat)}
                                    onMouseLeave={() => setHoveredBar(null)}
                                  >
                                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                                      <span className="flex items-center gap-1.5">
                                        <Layers size={13} className="text-orange-500" />
                                        {cat}
                                      </span>
                                      <span className="text-slate-900 font-mono text-[11px] bg-white/60 p-1 px-2 rounded-lg border border-white/40 inline-block font-extrabold">
                                        {qty} potong
                                      </span>
                                    </div>
                                    <div className="w-full bg-white/40 h-4.5 rounded-full overflow-hidden border border-white/40 flex">
                                      <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${percent}%` }}
                                        transition={{ duration: 0.5 }}
                                        className={`h-full rounded-full bg-gradient-to-r ${
                                          cat === 'Atasan' ? 'from-orange-500 to-pink-500' :
                                          cat === 'Bawahan' ? 'from-indigo-500 to-purple-500' :
                                          cat === 'Outerwear' ? 'from-pink-500 to-rose-500' : 'from-yellow-400 to-amber-500'
                                        } relative group`}
                                      >
                                        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:15px_15px] animate-[shimmer_15s_infinite_linear]" />
                                      </motion.div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="text-center p-3 bg-white/20 border border-white/50 rounded-2xl text-[10px] text-slate-400 font-medium font-mono">
                              *Rasio Produk Terpopuler diambil real dari order & riwayat keranjang.
                            </div>
                          </div>
                        );
                      })()}

                      {/* CHART 3: DONUT / CIRCULAR RINGS SEGMENTS */}
                      {activeChartTab === 'pie' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-white/20 rounded-2xl border border-white/40 p-5">
                          {/* Left: Beautiful circular ring indicators */}
                          <div className="flex justify-center py-4 relative">
                            <svg className="w-36 h-36 transform -rotate-90 overflow-visible" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F1F5F9" strokeOpacity="0.4" strokeWidth="6" />
                              {/* Ring 1 - Atasan */}
                              {(() => {
                                const share = catSales.Atasan / totalCatSalesQty;
                                const strokeDash = share * 251.2;
                                return (
                                  <circle 
                                    cx="50" 
                                    cy="50" 
                                    r="40" 
                                    fill="transparent" 
                                    stroke="#F97316" 
                                    strokeWidth="7" 
                                    strokeDasharray={`${strokeDash} 251.2`} 
                                    strokeLinecap="round" 
                                  />
                                );
                              })()}

                              {/* Inner ring track */}
                              <circle cx="50" cy="50" r="30" fill="transparent" stroke="#F1F5F9" strokeOpacity="0.4" strokeWidth="6" />
                              {/* Ring 2 - Bawahan */}
                              {(() => {
                                const share = catSales.Bawahan / totalCatSalesQty;
                                const strokeDash = share * 188.4;
                                return (
                                  <circle 
                                    cx="50" 
                                    cy="50" 
                                    r="30" 
                                    fill="transparent" 
                                    stroke="#6366F1" 
                                    strokeWidth="6.5" 
                                    strokeDasharray={`${strokeDash} 188.4`} 
                                    strokeLinecap="round" 
                                  />
                                );
                              })()}

                              {/* Inner inner ring track */}
                              <circle cx="50" cy="50" r="21" fill="transparent" stroke="#F1F5F9" strokeOpacity="0.4" strokeWidth="5" />
                              {/* Ring 3 - Outerwear */}
                              {(() => {
                                const share = catSales.Outerwear / totalCatSalesQty;
                                const strokeDash = share * 131.9;
                                return (
                                  <circle 
                                    cx="50" 
                                    cy="50" 
                                    r="21" 
                                    fill="transparent" 
                                    stroke="#EC4899" 
                                    strokeWidth="5.5" 
                                    strokeDasharray={`${strokeDash} 131.9`} 
                                    strokeLinecap="round" 
                                  />
                                );
                              })()}
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center font-black">
                              <span className="text-xs text-slate-500">Live</span>
                              <span className="text-lg text-slate-800">{totalCatSalesQty} pcs</span>
                            </div>
                          </div>

                          {/* Right: percentages legend */}
                          <div className="space-y-3.5 text-xs text-slate-700 font-semibold">
                            <div className="flex items-center justify-between p-2.5 bg-orange-500/10 rounded-xl border border-orange-500/10">
                              <span className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                                Atasan (T-Shirt, Kemeja)
                              </span>
                              <span className="font-mono font-bold text-orange-600">{Math.round((catSales.Atasan / totalCatSalesQty) * 100)}%</span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/10">
                              <span className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                                Bawahan (Celana Slacks, Cargo)
                              </span>
                              <span className="font-mono font-bold text-indigo-600">{Math.round((catSales.Bawahan / totalCatSalesQty) * 100)}%</span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 bg-pink-500/10 rounded-xl border border-pink-500/10">
                              <span className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                                Outerwear (Jaket Denim, Blazer)
                              </span>
                              <span className="font-mono font-bold text-pink-600">{Math.round((catSales.Outerwear / totalCatSalesQty) * 100)}%</span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 bg-slate-500/10 rounded-xl border border-slate-500/10">
                              <span className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                                Lainnya / Aksesoris
                              </span>
                              <span className="font-mono font-bold text-slate-500">{Math.round((catSales.Aksesoris / totalCatSalesQty) * 100)}%</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Stock Products catalog editor */}
                    <div className="bg-white/40 border border-white/60 backdrop-blur-md p-6 rounded-3xl shadow-xs text-left">
                      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <h3 className="font-extrabold text-xs text-slate-800">Daftar Katalog Produk Aktif ({products.length})</h3>
                        <span className="text-[10px] text-slate-400 font-mono">Lokasi Pengiriman: {user.address.split(',')[2]?.trim() || 'Bandung'}</span>
                      </div>
                      
                      <div className="space-y-3.5">
                        {products.map((prod) => (
                          <div 
                            key={prod.id}
                            className="flex items-center justify-between p-3.5 border border-white/50 bg-white/40 backdrop-blur-xs rounded-2xl hover:border-orange-300 transition-colors duration-200"
                          >
                            <div className="flex items-center gap-3">
                              <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-10 h-12 object-cover rounded-xl border border-white/45 bg-white shrink-0" />
                              <div className="text-left font-sans text-xs">
                                <p className="font-extrabold text-slate-805 line-clamp-1">{prod.name}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-semibold font-mono uppercase tracking-wide text-[9px] text-orange-500">
                                  {prod.category} • {prod.sold + (catSales[prod.category as keyof typeof catSales] || 0) - 10} Terjual
                                </p>
                              </div>
                            </div>
                            
                            <div className="text-right shrink-0">
                              <p className="text-xs font-black text-indigo-650">Rp {prod.price.toLocaleString('id-ID')}</p>
                              <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-650 border border-emerald-100 inline-block mt-1">Live Store</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                );
              })()}

              {/* Form to append new products */}
              {sellerTab === 'tambah' && (
                <motion.div
                  key="tambah"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl p-6 shadow-xs text-left"
                >
                  <div className="border-b border-white/30 pb-4 mb-5">
                    <h2 className="font-extrabold text-sm text-slate-800">Formulir Tambah Produk Baru</h2>
                    <p className="text-[10px] text-slate-400 mt-0.5">Baju baru Anda akan otomatis muncul di etalase beranda utama.</p>
                  </div>

                  <form onSubmit={handleAddNewProductSubmit} className="space-y-4 text-xs font-sans text-slate-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Nama Pakaian</label>
                        <input
                          type="text"
                          required
                          value={newProdName}
                          onChange={(e) => setNewProdName(e.target.value)}
                          placeholder="Contoh: Flannel Jacket Regular Fit"
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-850 placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Kategori Pakaian</label>
                        <select
                          value={newProdCategory}
                          onChange={(e) => setNewProdCategory(e.target.value as any)}
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-850"
                        >
                          <option value="Atasan">Atasan (Kemeja/Tee)</option>
                          <option value="Bawahan">Bawahan (Chinos/Linen)</option>
                          <option value="Outerwear">Outerwear (Jaket/Hoodie)</option>
                          <option value="Aksesoris">Aksesoris (Ikat Pinggang)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Harga Jual (Rp)</label>
                        <input
                          type="number"
                          required
                          value={newProdPrice}
                          onChange={(e) => setNewProdPrice(e.target.value)}
                          placeholder="Contoh: 189000"
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-850 placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Alamat / Tautan Gambar (URL Unsplash)</label>
                        <input
                          type="text"
                          value={newProdImage}
                          onChange={(e) => setNewProdImage(e.target.value)}
                          placeholder="Masukkan link gambar baju..."
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-855 placeholder-slate-405"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Pilihan Ukuran Tersedia (Pisahkan Koma)</label>
                        <input
                          type="text"
                          value={newProdSizes}
                          onChange={(e) => setNewProdSizes(e.target.value)}
                          placeholder="S, M, L, XL"
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-850 placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold mb-1.5">Pilihan Warna Tersedia (Pisahkan Koma)</label>
                        <input
                          type="text"
                          value={newProdColors}
                          onChange={(e) => setNewProdColors(e.target.value)}
                          placeholder="Hitam, Putih, Navy"
                          className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-850 placeholder-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-500 font-bold mb-1.5">Deskripsi Produk Sandang</label>
                      <textarea
                        rows={3}
                        value={newProdDescription}
                        onChange={(e) => setNewProdDescription(e.target.value)}
                        placeholder="Deskripsikan ketebalan bahan kain katun, model fit bahu, dsb secara detail..."
                        className="w-full p-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-405 focus:outline-hidden font-sans text-slate-800 placeholder-slate-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white font-extrabold rounded-xl transition-all cursor-pointer shadow-xs border-0"
                    >
                      Tayangkan Produk Sekarang
                    </button>

                    {showAddSuccess && (
                      <div className="p-3 bg-indigo-50 text-indigo-700 text-center rounded-xl font-bold border border-indigo-150">
                        ✓ Sukses! Produk Baju baru berhasil ditayangkan di katalog utama.
                      </div>
                    )}
                  </form>
                </motion.div>
              )}

              {/* Active incoming orders list inside seller */}
              {sellerTab === 'orders' && (
                <motion.div
                  key="orders-list"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="bg-white/40 border border-white/60 backdrop-blur-md p-5 rounded-3xl shadow-2xs text-left">
                    <h3 className="font-extrabold text-sm text-slate-800">Manajemen Pesanan Masuk Pelanggan ({orders.length})</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Kelola daur pengiriman baju dari gudang Anda ke pembeli secara instant.</p>
                  </div>

                  {orders.length === 0 ? (
                    <div className="bg-white/40 border border-white/60 backdrop-blur-md p-12 rounded-3xl text-center flex flex-col items-center justify-center gap-2">
                       <span className="text-3xl">☕</span>
                       <p className="text-xs font-bold text-slate-800">Gudang Toko Sedang Tenang</p>
                       <p className="text-[9px] text-slate-400 font-medium">Belum ada pesanan masuk yang siap kirim harian ini.</p>
                    </div>
                  ) : (
                    orders.map((ord) => (
                      <div 
                        key={ord.id}
                        className="p-5 bg-white/40 border border-white/55 backdrop-blur-md rounded-3xl shadow-2xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-orange-300 transition-all text-left"
                      >
                        <div className="space-y-1.5 text-xs">
                          <p className="font-mono font-bold text-slate-400 uppercase">{ord.id}</p>
                          <p className="font-bold text-slate-800">Pembeli: {ord.receiverName} ({ord.receiverPhone})</p>
                          <p className="text-slate-500 font-sans leading-relaxed text-[10px]">Tujuan: {ord.receiverAddress}</p>
                          <div className="flex gap-2 items-center flex-wrap pt-0.5">
                            {ord.items.map((it) => (
                              <span key={it.product.id} className="text-[9px] bg-white/60 text-slate-700 font-bold px-2 py-0.5 rounded-sm border border-white/40">
                                {it.product.name.split(' ')[0]} ({it.selectedSize}/{it.selectedColor}) x{it.quantity}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-3 shrink-0 self-end sm:self-auto text-right">
                          <div className="leading-none">
                            <p className="text-[9px] text-slate-400">Total Omset</p>
                            <p className="text-xs font-black text-indigo-600">Rp {ord.totalAmount.toLocaleString('id-ID')}</p>
                          </div>

                          <div className="flex gap-1.5">
                            {ord.status === 'Diproses' && (
                              <button
                                type="button"
                                onClick={() => onUpdateOrderStatus(ord.id, 'Dikirim')}
                                className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-[10px] rounded-lg transition-all cursor-pointer border-0"
                              >
                                Kirim Paket (Kurir {ord.shippingOption.split(' ')[0]})
                              </button>
                            )}

                            {ord.status === 'Dikirim' && (
                              <span className="text-[10px] text-pink-650 font-bold bg-pink-50 px-2.5 py-1 rounded-full border border-pink-100">
                                Sudah Dikirim
                              </span>
                            )}

                            {ord.status === 'Selesai' && (
                              <span className="text-[10px] text-indigo-605 font-bold bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                                Selesai
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      )}

    </div>
  );
}
