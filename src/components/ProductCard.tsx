import React from 'react';
import { Star, ShoppingCart, MessageCircle, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onFastAddToCart: (product: Product) => void;
  onInstantChat: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onFastAddToCart,
  onInstantChat
}) => {
  // Simple discounted calculations
  const displayPrice = product.price;
  const originalPrice = product.originalPrice;
  const discount = product.discount;

  return (
    <motion.div
      id={`product-card-${product.id}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white/40 border border-white/60 rounded-3xl overflow-hidden backdrop-blur-md shadow-xs hover:shadow-lg hover:border-white/80 transition-all duration-300 flex flex-col h-full group"
    >
      {/* Product Image Panel with Badge */}
      <div 
        onClick={() => onSelect(product)}
        className="relative pt-[120%] bg-slate-100/50 overflow-hidden cursor-pointer rounded-t-3xl"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount && (
          <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
            Promo {discount}%
          </span>
        )}
        <span className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5">
          <Star size={10} className="fill-yellow-400 stroke-yellow-400" />
          {product.rating}
        </span>
      </div>

      {/* Details Box */}
      <div className="p-3.5 flex flex-col flex-1">
        {/* Category & Shop Location */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold mb-1.5 font-mono">
          <span>{product.category}</span>
          <span className="flex items-center gap-0.5 font-medium">
            <MapPin size={10} className="text-slate-400" />
            {product.sellerCity.split(' ')[0]}
          </span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onSelect(product)}
          className="text-xs font-semibold text-slate-800 line-clamp-2 min-h-[32px] hover:text-indigo-600 transition-colors cursor-pointer leading-relaxed mb-2"
        >
          {product.name}
        </h3>

        {/* Pricing Block */}
        <div className="mb-2.5">
          <p className="text-sm font-bold text-indigo-600">
            Rp {displayPrice.toLocaleString('id-ID')}
          </p>
          {originalPrice && (
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] text-slate-450 line-through">
                Rp {originalPrice.toLocaleString('id-ID')}
              </span>
              <span className="text-[9px] font-bold text-pink-600 bg-pink-100/60 px-1 rounded-sm">
                -{discount}%
              </span>
            </div>
          )}
        </div>

        {/* Seller Info */}
        <div className="flex items-center justify-between text-[10px] text-slate-500/80 mb-3 border-t border-white/40 pt-2 shrink-0">
          <span className="font-bold truncate max-w-[100px]">{product.sellerName}</span>
          <span>{product.sold.toLocaleString('id-ID')}+ Terjual</span>
        </div>

        {/* Custom Actions */}
        <div className="flex gap-2 mt-auto">
          {/* Quick Chat Icon */}
          <button
            onClick={() => onInstantChat(product)}
            className="p-2 border border-indigo-100 hover:border-indigo-500 rounded-xl hover:bg-indigo-50/40 text-indigo-600 transition-all cursor-pointer"
            title="Tanya Penjual"
          >
            <MessageCircle size={15} />
          </button>

          {/* Add to Cart Core */}
          <button
            onClick={() => onFastAddToCart(product)}
            className="flex-1 py-1 px-3 bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 active:scale-95 text-xs text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer border-0"
          >
            <ShoppingCart size={13} />
            + Keranjang
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
