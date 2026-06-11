import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, MapPin, Ticket, Wallet, ChevronRight, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, UserProfile, Order } from '../types';
import { SHIPPING_SERVICES, PAYMENT_METHODS } from '../data';
import { generateInvoicePDF } from '../utils/pdfGenerator';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  user: UserProfile;
  onDeductBalance: (amount: number) => void;
  onAddNewOrder: (order: Order) => void;
  onClearCart: () => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  user,
  onDeductBalance,
  onAddNewOrder,
  onClearCart
}: CartModalProps) {
  const [selectedShipping, setSelectedShipping] = useState('regular');
  const [selectedPayment, setSelectedPayment] = useState('pediapay');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [newlyCreatedOrder, setNewlyCreatedOrder] = useState<Order | null>(null);

  // Computed Values
  const itemsSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const activeShipping = SHIPPING_SERVICES.find(s => s.id === selectedShipping) || SHIPPING_SERVICES[0];
  const shippingCost = cart.length > 0 ? activeShipping.price : 0;
  const totalBill = itemsSubtotal + shippingCost;

  // Receiver Info State
  const [receiverName, setReceiverName] = useState(user.name);
  const [receiverPhone, setReceiverPhone] = useState(user.phone);
  const [receiverAddress, setReceiverAddress] = useState(user.address);

  if (!isOpen) return null;

  const handleGoToCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep('checkout');
  };

  const handleProcessCheckout = () => {
    if (cart.length === 0) return;
    
    // Validate balance if paying with pediapay
    if (selectedPayment === 'pediapay' && user.balance < totalBill) {
      alert('Maaf, Saldo PediaPay Anda tidak mencukupi. Silakan pilih metode pembayaran lain atau top up terlebih dahulu.');
      return;
    }

    // Deduct user balance or simulate other methods
    if (selectedPayment === 'pediapay') {
      onDeductBalance(totalBill);
    }

    // Create unique Order ID
    const randomId = 'INV-' + Math.floor(Math.random() * 9000000 + 1000000);
    const currentDate = new Date().toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const orderObj: Order = {
      id: randomId,
      date: currentDate,
      items: [...cart],
      totalAmount: totalBill,
      shippingOption: activeShipping.name,
      shippingCost: shippingCost,
      status: 'Diproses',
      receiverName: receiverName,
      receiverAddress: receiverAddress,
      receiverPhone: receiverPhone,
      paymentMethod: PAYMENT_METHODS.find(p => p.id === selectedPayment)?.name || 'PediaPay'
    };

    onAddNewOrder(orderObj);
    setNewlyCreatedOrder(orderObj);
    setCheckoutStep('success');
    onClearCart();
  };

  const handleDownloadInvoice = () => {
    if (newlyCreatedOrder) {
      generateInvoicePDF(newlyCreatedOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => checkoutStep !== 'success' && onClose()}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-white/70 border-l border-white/60 backdrop-blur-xl shadow-2xl flex flex-col h-full rounded-l-3xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/33 flex items-center justify-between bg-white/40 text-slate-800">
            <div className="flex items-center gap-2">
              <span className="p-1 px-2.5 rounded-lg bg-indigo-50 text-indigo-600 font-extrabold text-xs border border-indigo-150">
                {checkoutStep === 'cart' ? '1' : checkoutStep === 'checkout' ? '2' : '✓'}
              </span>
              <h2 className="font-extrabold text-sm">
                {checkoutStep === 'cart' && 'Keranjang Belanja'}
                {checkoutStep === 'checkout' && 'Konfirmasi Pengiriman'}
                {checkoutStep === 'success' && 'Pembayaran Berhasil!'}
              </h2>
            </div>
            {checkoutStep !== 'success' && (
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-white/30 rounded-xl transition-all text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Core Body Container based on checkoutStep */}
          <div className="flex-1 overflow-y-auto px-5 py-4 bg-transparent scroll-smooth">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: Main Cart List */}
              {checkoutStep === 'cart' && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {cart.length === 0 ? (
                    <div className="text-center py-12 flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 mb-2">
                        🛍️
                      </div>
                      <p className="text-xs font-bold text-slate-800 text-center">Keranjang Belanja Masih Kosong</p>
                      <p className="text-[10px] text-slate-400 text-center px-6 leading-relaxed font-semibold">
                        Yuk, lihat koleksi kaos premium, celana linen rami, dan jaket vintage kami yang lagi hype!
                      </p>
                      <button
                        onClick={onClose}
                        className="mt-4 px-5 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold text-xs rounded-xl hover:opacity-95 shadow-sm border-0 cursor-pointer animate-pulse"
                      >
                        Mulai Belanja
                      </button>
                    </div>
                  ) : (
                    cart.map((item, index) => (
                      <div 
                        key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                        className="bg-white/40 border border-white/60 backdrop-blur-md p-3 rounded-2xl flex gap-3.5 shadow-2xs hover:shadow-xs transition-shadow duration-300 text-left"
                      >
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-14 h-16 object-cover rounded-xl bg-white/40 border border-white/33 shrink-0" 
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-slate-850 truncate leading-relaxed">
                              {item.product.name}
                            </h4>
                            <p className="text-[10px] text-indigo-600 font-black mt-0.5">
                              Ukuran: {item.selectedSize} | Warna: {item.selectedColor}
                            </p>
                            <p className="text-[11px] font-black text-indigo-650 mt-1">
                              Rp {item.product.price.toLocaleString('id-ID')}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/30">
                            {/* Trash Delete */}
                            <button
                              onClick={() => onRemoveItem(index)}
                              className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                              title="Hapus"
                            >
                              <Trash2 size={13} />
                            </button>

                            {/* Qty increment */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))}
                                className="w-5 h-5 rounded-md bg-white/60 border border-white/80 text-[10px] font-bold text-slate-700 flex items-center justify-center cursor-pointer hover:bg-white"
                              >
                                -
                              </button>
                              <span className="text-xs font-bold text-slate-800">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                                className="w-5 h-5 rounded-md bg-white/60 border border-white/80 text-[10px] font-bold text-slate-700 flex items-center justify-center cursor-pointer hover:bg-white"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}

                  {/* Promo Banner inside Cart */}
                  {cart.length > 0 && (
                    <div className="bg-indigo-50/50 p-3 rounded-2xl border border-indigo-150/40 flex items-center justify-between text-xs cursor-pointer hover:bg-indigo-50 transition-colors">
                      <div className="flex items-center gap-1.5 text-indigo-800 text-[11px] font-bold">
                        <Ticket size={14} className="text-indigo-500" />
                        <span>Hemat <strong>Rp20.000</strong> pakai promo Gratis Ongkir</span>
                      </div>
                      <ChevronRight size={14} className="text-indigo-600" />
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP 2: Checkout Form & shipping configuration */}
              {checkoutStep === 'checkout' && (
                <motion.div
                  key="checkout"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 text-xs text-gray-700"
                >
                  <button
                    onClick={() => setCheckoutStep('cart')}
                    className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 mb-2 cursor-pointer"
                  >
                    ← Kembali Ubah Pesanan
                  </button>

                  {/* Shipping Address Forms */}
                  <div className="bg-white/40 border border-white/60 backdrop-blur-md p-4 rounded-2xl space-y-3 shadow-2xs text-left">
                    <h3 className="font-bold text-xs text-slate-800 flex items-center gap-1">
                      <MapPin size={14} className="text-indigo-500" /> Alamat Tujuan Pengiriman
                    </h3>
                    
                    <div className="space-y-2.5 text-[11px]">
                      <div>
                        <label className="block text-slate-400 font-medium mb-1">Nama Lengkap Penerima</label>
                        <input 
                          type="text" 
                          value={receiverName}
                          onChange={(e) => setReceiverName(e.target.value)}
                          className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:border-indigo-500 focus:outline-hidden text-slate-800"
                          placeholder="Masukkan nama..."
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-medium mb-1">Nomor Telepon</label>
                        <input 
                          type="text" 
                          value={receiverPhone}
                          onChange={(e) => setReceiverPhone(e.target.value)}
                          className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:border-indigo-500 focus:outline-hidden text-slate-800"
                          placeholder="Masukkan nomor telepon..."
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-medium mb-1">Alamat Lengkap</label>
                        <textarea 
                          rows={2}
                          value={receiverAddress}
                          onChange={(e) => setReceiverAddress(e.target.value)}
                          className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:border-indigo-500 focus:outline-hidden font-sans text-slate-800"
                          placeholder="Masukkan alamat..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping Options */}
                  <div className="bg-white/40 border border-white/60 backdrop-blur-md p-4 rounded-2xl space-y-3 shadow-2xs text-left">
                    <h3 className="font-bold text-xs text-slate-800">Metode Pengiriman (Kurir)</h3>
                    <div className="space-y-2">
                      {SHIPPING_SERVICES.map((serv) => (
                        <label
                          key={serv.id}
                          className={`flex items-center justify-between p-2.5 border rounded-xl cursor-pointer transition-all ${
                            selectedShipping === serv.id
                              ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 font-bold'
                              : 'bg-white/30 border-white/40 text-slate-650 hover:border-white/60'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="shipping"
                              checked={selectedShipping === serv.id}
                              onChange={() => setSelectedShipping(serv.id)}
                              className="accent-indigo-500"
                            />
                            <div>
                              <p className="font-bold text-[11px]">{serv.name}</p>
                              <p className="text-[9px] text-slate-400">{serv.duration}</p>
                            </div>
                          </div>
                          <span className="font-extrabold text-[11px]">Rp {serv.price.toLocaleString('id-ID')}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div className="bg-white/40 border border-white/60 backdrop-blur-md p-4 rounded-2xl space-y-3 shadow-2xs text-left">
                    <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between">
                      <span>Pilih Metode Pembayaran</span>
                      {selectedPayment === 'pediapay' && (
                        <span className="text-[9px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                          Saldo: Rp {user.balance.toLocaleString('id-ID')}
                        </span>
                      )}
                    </h3>
                    
                    <div className="space-y-2">
                      {PAYMENT_METHODS.map((pay) => (
                        <label
                          key={pay.id}
                          className={`flex items-center justify-between p-2.5 border rounded-xl cursor-pointer transition-all ${
                            selectedPayment === pay.id
                              ? 'bg-indigo-50/50 border-indigo-450 text-indigo-900 font-bold'
                              : 'bg-white/30 border-white/40 text-slate-650 hover:border-white/60'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="payment"
                              checked={selectedPayment === pay.id}
                              onChange={() => setSelectedPayment(pay.id)}
                              className="accent-indigo-500"
                            />
                            <div>
                              <p className="font-bold text-[11px]">{pay.name}</p>
                              <p className="text-[9px] text-slate-400">{pay.details}</p>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>

                    {selectedPayment === 'pediapay' && user.balance < totalBill && (
                      <div className="p-2.5 bg-red-50 text-red-650 rounded-lg text-[9px] font-bold leading-relaxed border border-red-100">
                        Peringatan: Saldo PediaPay Anda kurang Rp {(totalBill - user.balance).toLocaleString('id-ID')}. Silakan ganti pembayaran ke Transfer Bank atau Kurangi Barang.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Complete & Invoice Download option */}
              {checkoutStep === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-8 flex flex-col items-center justify-center font-sans"
                >
                  <div className="w-16 h-16 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-650 flex items-center justify-center shadow-md animate-bounce mb-3">
                    <CheckCircle2 size={36} />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-sm text-slate-800">Pesanan Berhasil Diproses!</h3>
                    <p className="text-[10px] text-slate-400 px-6 leading-relaxed font-semibold">
                      Terima kasih sudah memesan fashion item premium kami. Kurir akan segera menjemput paket Anda di seller hub.
                    </p>
                  </div>

                  {newlyCreatedOrder && (
                    <div className="bg-white/40 border border-white/60 backdrop-blur-md p-4 rounded-2xl shadow-xs w-full text-left space-y-2.5 text-xs text-slate-600">
                      <div className="flex justify-between items-center pb-2 border-b border-white/30">
                        <span className="font-bold text-slate-800">Ringkasan Faktur</span>
                        <span className="text-[10px] font-mono text-indigo-600 font-bold">{newlyCreatedOrder.id}</span>
                      </div>
                      
                      <div className="space-y-1 text-[11px]">
                        <div className="flex justify-between">
                          <span>Total Pembayaran</span>
                          <strong className="text-slate-800">Rp {newlyCreatedOrder.totalAmount.toLocaleString('id-ID')}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Metode Pembayaran</span>
                          <span>{newlyCreatedOrder.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Penerima</span>
                          <span>{newlyCreatedOrder.receiverName}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex flex-col gap-2 w-full pt-3">
                    <button
                      onClick={handleDownloadInvoice}
                      className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-95 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-100 cursor-pointer border-0"
                    >
                      <FileText size={14} />
                      Unduh Invoice (PDF Resmi)
                    </button>
                    
                    <button
                      onClick={() => {
                        setCheckoutStep('cart');
                        setNewlyCreatedOrder(null);
                        onClose();
                      }}
                      className="w-full py-2.5 bg-white/45 hover:bg-white/60 border border-white/60 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Kembali Belanja
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Checkout Computed Footer with Total payment summaries */}
          {checkoutStep !== 'success' && cart.length > 0 && (
            <div className="px-5 py-3 border-t border-white/30 bg-white/20 backdrop-blur-md">
              <div className="space-y-2.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-slate-500 font-medium">Subtotal Produk</span>
                  <span className="text-xs font-bold text-slate-800">Rp {itemsSubtotal.toLocaleString('id-ID')}</span>
                </div>
                
                {checkoutStep === 'checkout' && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-slate-500 font-medium font-sans">Ongkos Kirim ({activeShipping.name})</span>
                    <span className="text-xs font-bold text-slate-800">Rp {shippingCost.toLocaleString('id-ID')}</span>
                  </div>
                )}

                <div className="flex justify-between items-baseline pt-2 border-t border-white/30">
                  <span className="text-xs font-black text-slate-800">Total Pembayaran</span>
                  <span className="text-sm font-black text-indigo-600">Rp {totalBill.toLocaleString('id-ID')}</span>
                </div>

                {checkoutStep === 'cart' ? (
                  <button
                    onClick={handleGoToCheckout}
                    className="w-full mt-2 py-2.5 bg-gradient-to-r from-indigo-500/90 to-pink-500/90 hover:opacity-95 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1 transition-all shadow-md shadow-indigo-100 border-0 cursor-pointer"
                  >
                    Lanjut Pengiriman
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={handleProcessCheckout}
                    className="w-full mt-2 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-95 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-100 border-0 cursor-pointer"
                    disabled={selectedPayment === 'pediapay' && user.balance < totalBill}
                  >
                    Bayar & Buat Invoice
                  </button>
                )}

                <p className="text-[10px] text-slate-400 text-center leading-none mt-1 font-semibold">
                  Transaksi diproteksi oleh E-Commerce Secure Payments
                </p>
              </div>
            </div>
          )}

        </motion.div>
      </div>

    </div>
  );
}
