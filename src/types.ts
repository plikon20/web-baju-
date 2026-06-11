export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  sold: number;
  image: string;
  category: 'Atasan' | 'Bawahan' | 'Outerwear' | 'Aksesoris';
  description: string;
  sizes: string[];
  colors: string[];
  sellerName: string;
  sellerCity: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type OrderStatus = 'Menunggu Pembayaran' | 'Diproses' | 'Dikirim' | 'Selesai' | 'Dibatalkan';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  shippingOption: string;
  shippingCost: number;
  status: OrderStatus;
  receiverName: string;
  receiverAddress: string;
  receiverPhone: string;
  paymentMethod: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'seller' | 'bot';
  text: string;
  timestamp: string;
  productId?: string; // Optional context for product queries
}

export interface ChatSession {
  id: string;
  sellerName: string;
  lastMessage: string;
  timestamp: string;
  messages: Message[];
  unread?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  balance: number;
  memberStatus: string;
}
