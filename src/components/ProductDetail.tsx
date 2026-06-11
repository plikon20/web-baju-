import React, { useState } from 'react';
import { ArrowLeft, Star, ShoppingCart, MessageSquare, MapPin, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  onOpenChat: (productId?: string) => void;
  onInstantBuy: (product: Product, quantity: number, size: string, color: string) => void;
}

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
  onOpenChat,
  onInstantBuy
}: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Off White');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'detail' | 'ulasan' | 'info'>('detail');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const displayPrice = product.price;

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleInstantBuyClick = () => {
    onInstantBuy(product, quantity, selectedSize, selectedColor);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Back navigation button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 font-bold mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali ke Katalog/Beranda
      </button>

      {/* Grid Layout Detail: Left Photo, Center Info, Right Buy Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Exquisite Product Photo (4 cols) */}
        <div className="lg:col-span-5">
          <motion.div 
            className="sticky top-24 bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-shadow duration-300"
          >
            <img 
              src={product.image} 
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/5] object-cover rounded-3xl" 
            />
          </motion.div>
        </div>

        {/* Center Column: Product Description & Selectors (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50/70 border border-indigo-100/50 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
              OFFICIAL ATELIER
            </span>
            <h2 className="text-lg md:text-xl font-extrabold text-slate-900 mt-2.5 leading-relaxed">
              {product.name}
            </h2>
            
            {/* Seller & Sold Metadatas (Tokopedia style) */}
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 flex-wrap">
              <span className="flex items-center gap-1">
                <Star size={14} className="fill-yellow-400 stroke-yellow-400" />
                <strong className="text-slate-800">{product.rating}</strong> (48 ulasan)
              </span>
              <span>•</span>
              <span>Terjual <strong className="text-slate-800">{product.sold.toLocaleString('id-ID')}</strong> pcs</span>
            </div>
          </div>

          {/* Sizing Panel */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-700">Pilih Ukuran Varian:</h3>
              <span 
                onClick={() => setShowSizeGuide(true)}
                className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold cursor-pointer underline decoration-dotted"
              >
                Panduan Ukuran
              </span>
            </div>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[42px] h-[38px] text-xs font-bold rounded-xl border flex items-center justify-center transition-all ${
                    selectedSize === size
                      ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white border-transparent font-extrabold shadow-sm'
                      : 'bg-white/50 backdrop-blur-sm border-white/60 text-slate-700 hover:border-indigo-400 hover:bg-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector Panel */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 mb-2">Pilih Varian Warna Pakaian:</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all ${
                    selectedColor === color
                      ? 'bg-indigo-50/80 text-indigo-700 border-indigo-450 font-bold'
                      : 'bg-white/50 backdrop-blur-sm border-white/60 text-slate-600 hover:border-indigo-400 hover:bg-white'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Details Tabs */}
          <div className="border-t border-white/30 pt-5">
            <div className="flex gap-4 border-b border-white/35 pb-2">
              {(['detail', 'ulasan', 'info'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-bold pb-2 relative transition-all ${
                    activeTab === tab ? 'text-indigo-600 font-extrabold' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {tab === 'detail' ? 'Detail Produk' : tab === 'ulasan' ? 'Ulasan Pelanggan' : 'Info Pengiriman'}
                  {activeTab === tab && (
                    <motion.span 
                      layoutId="tabUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full" 
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="pt-3 text-xs text-slate-600 leading-relaxed font-sans">
              {activeTab === 'detail' && (
                <div className="flex flex-col gap-3">
                  <p>{product.description}</p>
                  <p className="font-semibold text-slate-700 mt-2">Spesifikasi Lainnya:</p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-500">
                    <li>Kategori Kain: {product.category} Premium</li>
                    <li>Asal Penjual: {product.sellerCity} ({product.sellerName})</li>
                    <li>Tingkat Kelenturan: Ramah Kulit (Soft Touch)</li>
                    <li>Instruksi Pencucian: Cuci dingin dengan warna serupa</li>
                  </ul>
                </div>
              )}

              {activeTab === 'ulasan' && (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-2 mb-3 bg-white/40 p-3 rounded-xl border border-white/60">
                    <span className="text-2xl font-extrabold text-slate-800">{product.rating}</span>
                    <div>
                      <div className="flex text-yellow-500">
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                        <Star size={12} className="fill-current" />
                      </div>
                      <span className="text-[10px] text-slate-400">Tingkat kepuasan 98%</span>
                    </div>
                  </div>
                  
                  <div className="p-3 border-b border-white/30">
                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                      <span className="font-bold text-slate-700">Rian H. (Pembeli Terverifikasi)</span>
                      <span>2 hari lalu</span>
                    </div>
                    <div className="flex text-yellow-500 my-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-current" />)}
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium">Bahannya tebal banget dan beneran berasa heavyweight 20s. Potongan jahitan bahunya juga dapet keren aslinya!</p>
                  </div>

                  <div className="p-3 border-b border-white/30">
                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                      <span className="font-bold text-slate-700">Sarah M.</span>
                      <span>Kemarin</span>
                    </div>
                    <div className="flex text-yellow-500 my-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-current" />)}
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium">Linen ramian celana yang saya beli juga beneran sejuk dipakai harian. Seller Bandung top fast response, langsung dikirim sorenya.</p>
                  </div>
                </div>
              )}

              {activeTab === 'info' && (
                <div className="space-y-3 pt-2">
                  <div className="flex gap-2.5">
                    <Truck size={16} className="text-indigo-500 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">Pengiriman Nasional</p>
                      <p className="text-slate-500 text-[11px]">Dikirim langsung dari toko di kota <strong className="text-slate-700">{product.sellerCity}</strong> menggunakan SiCepat, JNE YES, atau GoSend.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <RefreshCw size={16} className="text-indigo-500 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">Garansi Penukaran Ukuran</p>
                      <p className="text-slate-500 text-[11px]">Bebas tukar ukuran ukuran baju dalam 3 hari setelah barang diterima dengan syarat utuh tag kertas terpasang.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Transaction Sidebar Box (3 cols) */}
        <div className="lg:col-span-3">
          <div className="sticky top-24 bg-white/40 border border-white/60 shadow-lg backdrop-blur-md rounded-3xl p-5 flex flex-col gap-5">
            <h3 className="font-bold text-xs text-slate-800">Atur Pembelian</h3>
            
            {/* Compact select state info */}
            <div className="flex gap-3 bg-white/40 p-2.5 rounded-2xl border border-white/50">
              <img 
                src={product.image} 
                alt={product.name} 
                referrerPolicy="no-referrer"
                className="w-10 h-12 object-cover rounded-md" 
              />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 truncate">{product.category}</p>
                <p className="text-xs font-bold text-slate-700 truncate">{product.name}</p>
                <p className="text-[10px] text-indigo-600 font-bold">{selectedSize} / {selectedColor}</p>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-xs text-slate-500 font-medium">Subtotal</span>
              <span className="text-sm font-extrabold text-indigo-600">
                Rp {(displayPrice * quantity).toLocaleString('id-ID')}
              </span>
            </div>

            {/* Quantity Controller with design */}
            <div className="flex items-center justify-between border border-white/40 rounded-xl px-2 py-1.5 bg-white/40">
              <span className="text-xs text-slate-500 font-medium">Jumlah Produk</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded-lg bg-white/80 border border-white/65 text-xs font-bold text-slate-600 hover:border-indigo-400 flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <span className="text-xs font-bold px-2 text-slate-800">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 rounded-lg bg-white/80 border border-white/65 text-xs font-bold text-slate-600 hover:border-indigo-400 flex items-center justify-center cursor-pointer transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Seller micro detail & Instant Chat Button */}
            <div className="flex items-center justify-between border-t border-white/30 pt-4 pb-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-indigo-50 rounded-full border border-indigo-200 flex items-center justify-center font-bold text-indigo-600 text-[10px]">
                  {product.sellerName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-700 line-clamp-1">{product.sellerName}</p>
                  <p className="text-[9px] text-slate-400 flex items-center gap-0.5">
                    <MapPin size={8} /> {product.sellerCity}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onOpenChat(product.id)}
                className="px-2.5 py-1.5 border border-indigo-100 hover:border-indigo-650 text-indigo-600 text-[10px] font-bold rounded-lg hover:bg-indigo-50/50 transition-all flex items-center gap-1 cursor-pointer"
              >
                <MessageSquare size={10} />
                Chat
              </button>
            </div>

            {/* Core Action CTA Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={handleAddToCartClick}
                className="w-full py-2.5 bg-white/60 border border-indigo-500 hover:bg-indigo-50/40 text-indigo-600 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs"
              >
                <ShoppingCart size={14} />
                Tambah ke Keranjang
              </button>
              
              <button
                onClick={handleInstantBuyClick}
                className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-100/50 cursor-pointer border-0"
              >
                Beli Langsung
              </button>
            </div>

            {/* Security trust badges */}
            <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-white/30 text-[9px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-indigo-500" />
                <span>PediaPay Aman & Garansi Pengembalian</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {showSizeGuide && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setShowSizeGuide(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/90 border border-white/60 backdrop-blur-xl rounded-3xl p-6 max-w-md w-full shadow-2xl relative z-10 text-left text-xs font-sans text-slate-800"
          >
            <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
              <h4 className="font-extrabold text-sm text-indigo-750">Panduan Standar Ukuran Baju</h4>
              <button 
                onClick={() => setShowSizeGuide(false)}
                className="text-slate-400 hover:text-slate-650 font-extrabold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              {/* Table Atasan */}
              <div>
                <p className="font-bold text-slate-700 mb-1.5 flex items-center gap-1">👕 Ukuran Atasan (T-Shirt & Kemeja)</p>
                <table className="w-full text-center border-collapse text-[10px]">
                  <thead>
                    <tr className="bg-indigo-50 border-b border-indigo-150 text-indigo-900 font-bold">
                      <th className="py-1.5 px-1 rounded-l-lg">Size</th>
                      <th className="py-1.5 px-1">Lebar Dada (cm)</th>
                      <th className="py-1.5 px-1">Panjang Baju (cm)</th>
                      <th className="py-1.5 px-1 rounded-r-lg font-sans">Tinggi Badan (kg/cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold font-mono">
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">S</td>
                      <td>48</td>
                      <td>68</td>
                      <td className="font-sans">45-55kg / 150-160cm</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">M</td>
                      <td>50</td>
                      <td>70</td>
                      <td className="font-sans">55-65kg / 160-170cm</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">L</td>
                      <td>52</td>
                      <td>72</td>
                      <td className="font-sans">65-75kg / 170-180cm</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">XL</td>
                      <td>54</td>
                      <td>74</td>
                      <td className="font-sans">75-85kg / 180-190cm</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Table Celana / Bawahan */}
              <div>
                <p className="font-bold text-slate-700 mb-1.5 flex items-center gap-1">👖 Ukuran Celana & Bawahan</p>
                <table className="w-full text-center border-collapse text-[10px]">
                  <thead>
                    <tr className="bg-indigo-50 border-b border-indigo-150 text-indigo-900 font-bold">
                      <th className="py-1.5 px-1 rounded-l-lg">Size ID</th>
                      <th className="py-1.5 px-1">Lingkar Pinggang (inch)</th>
                      <th className="py-1.5 px-1">Panjang Celana (cm)</th>
                      <th className="py-1.5 px-1 rounded-r-lg">Setara Ukuran</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold font-mono">
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">S</td>
                      <td>28 - 29</td>
                      <td>98</td>
                      <td className="font-sans">Ukuran 28 - 29</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">M</td>
                      <td>30 - 31</td>
                      <td>100</td>
                      <td className="font-sans">Ukuran 30 - 31</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">L</td>
                      <td>32 - 33</td>
                      <td>102</td>
                      <td className="font-sans">Ukuran 32 - 33</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-indigo-650 font-extrabold">XL</td>
                      <td>34 - 36</td>
                      <td>104</td>
                      <td className="font-sans">Ukuran 34 - 36</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-[9px] text-slate-400 mt-4 leading-normal italic text-center">
              *Toleransi margin penyusutan bahan ±1-2 cm tergantung jenis pencucian.
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
