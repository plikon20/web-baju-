import { Product, UserProfile, ChatSession } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Oversized Tee Heavyweight Cotton - Off White',
    price: 139000,
    originalPrice: 199000,
    discount: 30,
    rating: 4.8,
    sold: 1250,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80',
    category: 'Atasan',
    description: 'Kaos oversized premium berbahan Heavyweight Cotton combed 20s. Sangat tebal namun tetap adem dan nyaman digunakan seharian. Jahitan rapi standard butik dan potongan bahu jatuh khas oversized streetwear style.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Off White', 'Sand Beige', 'Sage Green', 'Charcoal'],
    sellerName: 'Atelier Threads',
    sellerCity: 'Jakarta Selatan'
  },
  {
    id: 'p2',
    name: 'Relaxed Fit Linen Pants - Cream Neutral',
    price: 219000,
    originalPrice: 299000,
    discount: 26,
    rating: 4.9,
    sold: 852,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&auto=format&fit=crop&q=80',
    category: 'Bawahan',
    description: 'Celana panjang berbahan linen rami premium dengan karet pinggang elastis dan tali serut. Potongan relaxed fit memberikan kesan kasual dan airy, sangat ideal untuk iklim tropis maupun liburan santai.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Olive', 'Navy Blue', 'Charcoal'],
    sellerName: 'Loom & Thread',
    sellerCity: 'Bandung'
  },
  {
    id: 'p3',
    name: 'Trucker Denim Jacket Vintage Wash - Indigo Indigo',
    price: 349000,
    originalPrice: 479000,
    discount: 27,
    rating: 4.7,
    sold: 432,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=80',
    category: 'Outerwear',
    description: 'Jaket denim bergaya vintage trucker klasik. Terbuat dari bahan 100% Cotton Denim 14oz tebal kokoh, melalu proses vintage acid washed menghasilkan corak biru pudar bernilai seni tinggi.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Vintage Wash Indigo', 'Light Wash Blue', 'Midnight Black'],
    sellerName: 'Denim Heads Co.',
    sellerCity: 'Bandung'
  },
  {
    id: 'p4',
    name: 'Signature Utility Workwear Shirt - Khaki Dusty',
    price: 189000,
    originalPrice: 249000,
    discount: 24,
    rating: 4.6,
    sold: 310,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&auto=format&fit=crop&q=80',
    category: 'Atasan',
    description: 'Kemeja kerja multifungsi bergaya workwear dengan dua saku dada berpenutup flap. Berbahan katun kanvas ringan yang tangguh, kuat, namun berdaya serap tinggi. Sangat modis dipadukan kaos polos.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Khaki Dusty', 'Olive Drab', 'Mustard Yellow', 'Coal Black'],
    sellerName: 'Karsa Apparel',
    sellerCity: 'Yogyakarta'
  },
  {
    id: 'p5',
    name: 'Cozy Fleece Minimalist Hoodie - Jet Black',
    price: 249000,
    originalPrice: 350000,
    discount: 28,
    rating: 4.9,
    sold: 1803,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=80',
    category: 'Outerwear',
    description: 'Hoodie pullover premium berpotongan boxy modern. Terbuat dari katun fleece 330gsm berkepadatan tinggi dengan bulu halus bagian dalam yang menghangatkan namun tidak bikin gerah.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Jet Black', 'Heather Grey', 'Cream Charcoal', 'Sage Green'],
    sellerName: 'Atelier Threads',
    sellerCity: 'Jakarta Selatan'
  },
  {
    id: 'p6',
    name: 'Slim Tapered Stretch Chinos - Muted Olive',
    price: 199000,
    originalPrice: 279000,
    discount: 28,
    rating: 4.8,
    sold: 965,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&auto=format&fit=crop&q=80',
    category: 'Bawahan',
    description: 'Celana Chino berpotongan slim tapered dengan fleksibilitas tinggi. Berbahan katun twill stretch berkualitas tinggi yang tebal namun lentur mengikuti bentuk kaki, sangat nyaman untuk bepergian maupun semi-formal.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Muted Olive', 'Khaki Tan', 'Asphalt Grey', 'Navy Midnight'],
    sellerName: 'Karsa Apparel',
    sellerCity: 'Yogyakarta'
  },
  {
    id: 'p7',
    name: 'Classic Vintage Leather Belt - Muted Brown',
    price: 89000,
    originalPrice: 129000,
    discount: 31,
    rating: 4.7,
    sold: 232,
    image: 'https://images.unsplash.com/photo-1624224971170-2f84fed5eb5e?w=500&auto=format&fit=crop&q=80',
    category: 'Aksesoris',
    description: 'Ikat pinggang berbahan kulit sapi asli (Genuine Leather) dengan aksen kepala logam kuningan bergaya antik satin brass buckle. Kulit tebal awet bertumbuh keanggunannya (patina) seiring pemakaian.',
    sizes: ['All Size'],
    colors: ['Saddle Brown', 'Dark Espresso', 'Raw Black'],
    sellerName: 'Denim Heads Co.',
    sellerCity: 'Bandung'
  },
  {
    id: 'p8',
    name: 'Casual Woolen Cable Knit Cardigan - Latte',
    price: 279000,
    originalPrice: 399000,
    discount: 30,
    rating: 4.7,
    sold: 144,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
    category: 'Outerwear',
    description: 'Kardigan rajut rajutan tebal bermotif cable mesh bernuansa asri. Sangat estetik, cocok digunakan sebagai outerwear santai yang hangat nan modis khas retro modern.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Latte Cream', 'Matcha Green', 'Classic Navy'],
    sellerName: 'Loom & Thread',
    sellerCity: 'Bandung'
  }
];

export const DEFAULT_USER: UserProfile = {
  name: 'Dimas Wijaya',
  email: 'dimas.wijaya@gmail.com',
  phone: '0812-3456-7890',
  address: 'Jl. Merpati No. 45, Kecamatan Coblong, Kota Bandung, Jawa Barat 40135',
  balance: 1540000, // Rp 1.540.000 (GoPay / PediaPay Balance)
  memberStatus: 'Gold Member'
};

export const INITIAL_CHATS: ChatSession[] = [
  {
    id: 'c1',
    sellerName: 'Atelier Threads (CS)',
    lastMessage: 'Halo Kak! Baju Oversized Off White kami ready stock ya, pesanan sebelum jam 17:00 dikirim hari ini.',
    timestamp: '10:04',
    unread: true,
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'Sore Kak, untuk Kaos Oversized Heavyweight Off White ukuran L ready stock tidak ya?',
        timestamp: '10:02'
      },
      {
        id: 'm2',
        sender: 'seller',
        text: 'Halo Kak! Baju Oversized Off White kami ready stock ya, pesanan sebelum jam 17:00 dikirim hari ini.',
        timestamp: '10:04'
      }
    ]
  },
  {
    id: 'c2',
    sellerName: 'Dukungan Pelanggan (Pediabot)',
    lastMessage: 'Butuh bantuan terkait pesanan atau garansi? Ketik apa saja untuk mendapatkan saran cepat.',
    timestamp: 'Kemarin',
    unread: false,
    messages: [
      {
        id: 'm3',
        sender: 'seller',
        text: 'Selamat datang di E-Commerce Toko Baju! Saya adalah Pediabot yang siap memandu pengalaman belanjamu.',
        timestamp: 'Kemarin'
      },
      {
        id: 'm4',
        sender: 'seller',
        text: 'Butuh bantuan terkait pesanan atau garansi? Ketik apa saja untuk mendapatkan saran cepat.',
        timestamp: 'Kemarin'
      }
    ]
  }
];

export const SHIPPING_SERVICES = [
  { id: 'regular', name: 'Reguler (SiCepat/J&T)', price: 10000, duration: '2-3 Hari' },
  { id: 'nextday', name: 'Next Day (JNE YES)', price: 22000, duration: 'Besok Pagi' },
  { id: 'instant', name: 'Sameday / Instant (GoSend/Grab)', price: 35000, duration: '3-6 Jam Oke' }
];

export const PAYMENT_METHODS = [
  { id: 'pediapay', name: 'PediaPay (Saldo)', details: 'Bayar instan pakai saldo akunmu' },
  { id: 'gopay', name: 'GoPay / QRIS', details: 'Scan kode QRIS nasional aman' },
  { id: 'bank_transfer', name: 'Transfer Bank Mandiri/BCA', details: 'Verifikasi dalam 5 menit otomatis' }
];
