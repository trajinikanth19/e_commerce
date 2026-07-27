import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingAddress: {
    name: string;
    email: string;
    address: string;
    city: string;
    zip: string;
  };
  status: 'Processing' | 'Shipped' | 'In Transit' | 'Delivered';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  specs: string[];
  colors: string[];
  tag?: string;
  reviewsList?: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

interface Discount {
  code: string;
  percentage: number;
}

interface ShopContextType {
  products: Product[];
  filteredProducts: Product[];
  cart: CartItem[];
  wishlist: string[];
  searchQuery: string;
  categoryFilter: string;
  priceRange: [number, number];
  sortOption: string;
  appliedDiscount: Discount | null;
  orders: Order[];
  compareList: Product[];
  
  // Cart Actions
  addToCart: (product: Product, quantity: number, color: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getDiscountedTotal: () => number;
  getCartCount: () => number;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Filter & Search Actions
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSortOption: (option: string) => void;
  resetFilters: () => void;
  
  // Promo Actions
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;

  // Advanced Actions
  addReview: (productId: string, reviewerName: string, rating: number, comment: string) => void;
  placeOrder: (shippingAddress: Order['shippingAddress']) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;
}

const PRODUCTS_DATA: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    category: 'Electronics',
    price: 1199.99,
    rating: 4.9,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    specs: [
      'Super Retina XDR display with ProMotion',
      'Titanium design with textured matte glass back',
      'A17 Pro chip with 6-core GPU',
      'Pro camera system (48MP Main, Ultra Wide, Telephoto)'
    ],
    colors: ['Titanium Gray', 'Obsidian Black', 'Silvery White'],
    tag: 'Flagship'
  },
  {
    id: '2',
    name: 'MacBook Air M3 13"',
    category: 'Electronics',
    price: 1099.99,
    rating: 4.8,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    description: 'The world’s most popular laptop is better than ever with the supercharged M3 chip. With up to 18 hours of battery life, you can take it anywhere.',
    specs: [
      'Apple M3 chip with 8-core CPU and 10-core GPU',
      'Up to 18 hours of battery life',
      'Liquid Retina display with 500 nits of brightness',
      '1080p FaceTime HD camera'
    ],
    colors: ['Space Gray', 'Silver', 'Midnight Black'],
    tag: 'Best Seller'
  },
  {
    id: '3',
    name: 'Sony Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 398.00,
    rating: 4.8,
    reviewsCount: 245,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    description: 'Industry-leading noise cancellation gets even better. Exceptional sound quality, superior hands-free calling, and intuitive touch controls.',
    specs: [
      'Dual Processor V1 noise cancellation',
      'Up to 30 hours of battery life with quick charge',
      'Ultra-comfortable, lightweight design',
      'Multipoint connection lets you pair two devices'
    ],
    colors: ['Matte Black', 'Platinum Silver'],
    tag: 'Hi-Fi'
  },
  {
    id: '4',
    name: 'Apple Watch Series 9',
    category: 'Electronics',
    price: 399.00,
    rating: 4.7,
    reviewsCount: 138,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    description: 'Smarter, brighter, mightier. A magical new way to use your watch without touching the screen. Advanced health, safety, and activity tracking features.',
    specs: [
      'S9 SiP chip for double-tap gesture control',
      'Always-On Retina display (up to 2000 nits)',
      'Blood Oxygen and ECG health apps',
      'Crash Detection and Fall Detection'
    ],
    colors: ['Midnight Black', 'Starlight Gold', 'Graphite Steel'],
    tag: 'Popular'
  },
  {
    id: '5',
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 129.95,
    rating: 4.6,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80',
    description: 'Bold sound for every adventure. Floats in water, waterproof, dustproof, and features up to 12 hours of playtime on a single charge.',
    specs: [
      'IP67 waterproof and dustproof rating',
      'Up to 12 hours of playtime',
      'Bold JBL Original Pro Sound',
      'Eco-friendly packaging and recycled materials'
    ],
    colors: ['Charcoal Black', 'Ocean Blue', 'Forest Green'],
    tag: 'New'
  },
  {
    id: '6',
    name: 'iPad Air 11" M2',
    category: 'Electronics',
    price: 599.00,
    rating: 4.7,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80',
    description: 'Supercharged by M2. Liquid Retina display, landscape camera, and support for Apple Pencil Pro. Perfect for productivity and creative projects.',
    specs: [
      'Apple M2 chip with 8-core CPU',
      '11-inch Liquid Retina display with anti-reflective coating',
      '12MP Landscape Ultra Wide front camera',
      'Wi-Fi 6E support'
    ],
    colors: ['Space Gray', 'Starlight', 'Purple Gold'],
    tag: 'New'
  },
  {
    id: '7',
    name: 'Nintendo Switch OLED',
    category: 'Electronics',
    price: 349.99,
    rating: 4.8,
    reviewsCount: 216,
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&auto=format&fit=crop&q=80',
    description: 'Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen, wide adjustable stand, wired LAN port, and 64GB of internal storage.',
    specs: [
      '7-inch OLED screen with vivid colors',
      'Three play modes: TV, Tabletop, and Handheld',
      'Wired LAN port built into the dock',
      '64 GB internal system storage'
    ],
    colors: ['Neon Red & Blue', 'White OLED'],
    tag: 'Gaming'
  },
  {
    id: '8',
    name: 'Smart Home Thermostat',
    category: 'Electronics',
    price: 249.00,
    rating: 4.6,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=600&auto=format&fit=crop&q=80',
    description: 'A smart thermostat that learns your schedule and programs itself to help save energy. Control it easily from your phone, tablet, or laptop.',
    specs: [
      'Auto-Schedule learns your habits',
      'Remote control with Nest app',
      'Energy History tracking features',
      'Compatible with 95% of 24V systems'
    ],
    colors: ['Polished Steel', 'Copper Gold', 'White Steel']
  },
  {
    id: '9',
    name: '3-in-1 Wireless Charger',
    category: 'Electronics',
    price: 79.99,
    rating: 4.5,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80',
    description: 'Charge your iPhone, Apple Watch, and AirPods simultaneously with this space-saving, premium aluminum charging stand.',
    specs: [
      'Fast wireless charging up to 15W',
      'Magnetic alignment for MagSafe',
      'Premium space-grade aluminum design',
      'Built-in safety thermal protection'
    ],
    colors: ['Space Gray', 'Pure White']
  },
  {
    id: '10',
    name: 'Mechanical Gaming Keyboard',
    category: 'Electronics',
    price: 149.99,
    rating: 4.7,
    reviewsCount: 104,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    description: 'Premium tenkeyless mechanical keyboard featuring linear optical switches, customizable RGB backlighting, and solid aluminum faceplate.',
    specs: [
      'Linear Optical Switch key feel',
      'Double-shot PBT keycaps for durability',
      'Razer Chroma customizable RGB profile',
      'Magnetic plush leatherette wrist rest'
    ],
    colors: ['Mercury White', 'Matte Black'],
    tag: 'Gaming'
  },
  {
    id: '11',
    name: 'Classic Denim Jacket',
    category: 'Fashion',
    price: 79.99,
    rating: 4.6,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80',
    description: 'An iconic denim jacket crafted from premium heavyweight cotton denim. Classic styling, contrast stitching, and metal button details.',
    specs: [
      '100% premium cotton denim',
      'Regular fit with button closure',
      'Two chest pockets and two welt hand pockets',
      'Adjustable button tabs at back waist'
    ],
    colors: ['Classic Indigo', 'Light Wash', 'Black Denim'],
    tag: 'Must Have'
  },
  {
    id: '12',
    name: 'Premium Cotton Hoodie',
    category: 'Fashion',
    price: 59.99,
    rating: 4.8,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80',
    description: 'An ultra-soft everyday hoodie constructed from heavyweight organic cotton French terry. Double-lined hood, ribbed cuffs, and kangaroo pocket.',
    specs: [
      '80% organic cotton, 20% recycled polyester',
      'Heavyweight 400 GSM French terry',
      'Double-lined hood with adjustable drawcords',
      'Pre-shrunk for the perfect fit'
    ],
    colors: ['Oatmeal Heather', 'Carbon Gray', 'Midnight Black'],
    tag: 'Best Seller'
  },
  {
    id: '13',
    name: 'White Leather Sneakers',
    category: 'Fashion',
    price: 120.00,
    rating: 4.7,
    reviewsCount: 198,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
    description: 'Minimalist leather sneakers handcrafted from full-grain Italian leather. Low-profile design, durable rubber cupsole, and leather lining.',
    specs: [
      '100% full-grain Italian calfskin leather',
      'Hand-stitched margom rubber cupsole',
      'Fully lined in breathable calf leather',
      'Made in Italy'
    ],
    colors: ['Classic White', 'White & Gold Accent', 'White & Navy'],
    tag: 'Premium'
  },
  {
    id: '14',
    name: 'Minimalist Backpack',
    category: 'Fashion',
    price: 85.00,
    rating: 4.5,
    reviewsCount: 167,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    description: 'A water-resistant commuter backpack featuring a clean profile, padded 15" laptop compartment, and organizational internal pockets.',
    specs: [
      'Water-resistant recycled nylon canvas',
      'Padded sleeve fits up to 15.6" laptop',
      'Hidden magnetic strap closures',
      'Luggage pass-through strap at back'
    ],
    colors: ['Charcoal Gray', 'Sandstone Beige', 'Midnight Black'],
    tag: 'Travel'
  },
  {
    id: '15',
    name: 'Slim Chino Trousers',
    category: 'Fashion',
    price: 65.00,
    rating: 4.5,
    reviewsCount: 228,
    image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&auto=format&fit=crop&q=80',
    description: 'Perfect slim-fit chinos woven from premium stretch cotton twill. Lightweight, breathable, and pre-washed for extra softness.',
    specs: [
      '98% cotton, 2% elastane for stretch',
      'Slim fit through hip and thigh',
      'Classic 4-pocket design',
      'Button closure with zip fly'
    ],
    colors: ['Khaki Beige', 'Navy Blue', 'Olive Green']
  },
  {
    id: '16',
    name: 'Ribbed Knit Beanie',
    category: 'Fashion',
    price: 25.00,
    rating: 4.6,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=80',
    description: 'A classic cuffed beanie knit from warm, itch-free merino wool blend. Features a dense ribbed construction for ultimate warmth.',
    specs: [
      '50% merino wool, 50% recycled acrylic',
      'Thick ribbed knit structure',
      'Adjustable fold-over cuff',
      'Naturally odor-resistant and breathable'
    ],
    colors: ['Mustard Yellow', 'Forest Green', 'Heather Gray']
  },
  {
    id: '17',
    name: 'Waterproof Rain Shell',
    category: 'Fashion',
    price: 145.00,
    rating: 4.7,
    reviewsCount: 84,
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=80',
    description: 'A fully windproof and waterproof technical rain jacket featuring taped seams, adjustable hood, and zippered underarm vents.',
    specs: [
      '3-layer waterproof Gore-Tex fabric',
      'Fully seam-sealed construction',
      'Adjustable drawcord hem and cuffs',
      'YKK AquaGuard water-resistant zippers'
    ],
    colors: ['Amber Orange', 'Stealth Black', 'Alpine Blue'],
    tag: 'Outdoor'
  },
  {
    id: '18',
    name: 'Casual Linen Shirt',
    category: 'Fashion',
    price: 55.00,
    rating: 4.4,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
    description: 'An airy, relaxed-fit button-up shirt woven from 100% European flax linen. Naturally breathable and soft to the touch.',
    specs: [
      '100% premium European flax linen',
      'Relaxed fit with button-down collar',
      'Chest pocket detail',
      'Garment-washed for soft, vintage feel'
    ],
    colors: ['Sky Blue', 'Off-White', 'Olive Green']
  },
  {
    id: '19',
    name: 'Performance Gym Shorts',
    category: 'Fashion',
    price: 39.99,
    rating: 4.6,
    reviewsCount: 173,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&auto=format&fit=crop&q=80',
    description: 'Lightweight, moisture-wicking athletic shorts with 4-way stretch and a built-in phone pocket lining.',
    specs: [
      '88% polyester, 12% elastane fabric',
      'Moisture-wicking, fast-drying tech',
      'Built-in compression liner with phone pocket',
      'Elastic waistband with internal drawcord'
    ],
    colors: ['Carbon Gray', 'Midnight Slate']
  },
  {
    id: '20',
    name: 'Performance T-Shirt',
    category: 'Fashion',
    price: 28.00,
    rating: 4.8,
    reviewsCount: 290,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
    description: 'An exceptionally soft crewneck tee crafted from long-staple Pima cotton. Perfect fit, durable seams, and retains shape wash after wash.',
    specs: [
      '100% long-staple Peruvian Pima cotton',
      'Classic crewneck fit',
      'Interlock knit for luxury handfeel',
      'Pre-shrunk to prevent sizing changes'
    ],
    colors: ['Classic White', 'Heather Gray', 'Pitch Black'],
    tag: 'Essentials'
  },
  {
    id: '21',
    name: 'Leather Bifold Wallet',
    category: 'Accessories',
    price: 45.00,
    rating: 4.7,
    reviewsCount: 178,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&auto=format&fit=crop&q=80',
    description: 'A slim, classic bifold wallet crafted from full-grain vegetable-tanned leather. RFID-blocking layer built in to protect your cards.',
    specs: [
      'Full-grain vegetable-tanned leather',
      '6 card slots and 1 large bill compartment',
      'Integrated RFID protection',
      'Slim profile fits easily in front pocket'
    ],
    colors: ['Cognac Brown', 'Obsidian Black', 'Forest Green'],
    tag: 'Classic'
  },
  {
    id: '22',
    name: 'Aviator Sunglasses',
    category: 'Accessories',
    price: 150.00,
    rating: 4.8,
    reviewsCount: 230,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    description: 'Classic aviator sunglasses featuring a lightweight titanium metal frame and polarized UV400 protective lenses.',
    specs: [
      'Polarized shatterproof lenses',
      '100% UVA/UVB protection (UV400)',
      'Lightweight titanium gold frame',
      'Adjustable silicone nose pads'
    ],
    colors: ['Polished Gold', 'Stealth Silver', 'Matte Black'],
    tag: 'Style'
  },
  {
    id: '23',
    name: 'Stainless Steel Water Bottle',
    category: 'Accessories',
    price: 35.00,
    rating: 4.9,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    description: 'Double-walled vacuum insulated bottle. Keeps drinks ice cold for up to 24 hours or piping hot for up to 12 hours.',
    specs: [
      '18/8 food-grade stainless steel',
      'BPA-free and sweat-free design',
      'Double-wall vacuum insulation',
      'Leakproof loop cap with silicone seal'
    ],
    colors: ['Brushed Copper', 'Matte Black', 'Starlight White'],
    tag: 'Eco Friendly'
  },
  {
    id: '24',
    name: 'Minimalist Gold Watch',
    category: 'Accessories',
    price: 195.00,
    rating: 4.7,
    reviewsCount: 84,
    image: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?w=600&auto=format&fit=crop&q=80',
    description: 'A timeless dress watch featuring an ultra-slim gold-plated stainless steel case, Japanese quartz movement, and black leather strap.',
    specs: [
      'Miyota Japanese quartz movement',
      '38mm gold-plated stainless steel case',
      'Scratch-resistant sapphire crystal lens',
      'Water resistant up to 3 ATM (30 meters)'
    ],
    colors: ['Polished Gold', 'Rose Gold', 'Chrome Silver'],
    tag: 'Timeless'
  },
  {
    id: '25',
    name: 'Canvas Weekender Bag',
    category: 'Accessories',
    price: 110.00,
    rating: 4.6,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&auto=format&fit=crop&q=80',
    description: 'The ultimate travel companion. Spacious main compartment, separate ventilated shoe compartment, and heavy-duty brass hardware.',
    specs: [
      'Heavyweight 18oz cotton canvas with leather accents',
      'Ventilated side shoe compartment',
      'Detachable padded shoulder strap',
      'TSA-approved carry-on sizing'
    ],
    colors: ['Olive Green', 'Classic Khaki', 'Stealth Navy']
  },
  {
    id: '26',
    name: 'Classic Leather Belt',
    category: 'Accessories',
    price: 39.99,
    rating: 4.5,
    reviewsCount: 148,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80',
    description: 'An essential belt handcrafted from thick, single-bend bridle leather with a solid brass buckle. Hand-burnished edges.',
    specs: [
      '100% full-grain vegetable-tanned bridle leather',
      'Solid brass buckle in gold finish',
      'Width: 1.25 inches (3.2 cm)',
      'Handcrafted in USA'
    ],
    colors: ['Saddle Brown', 'Midnight Black']
  },
  {
    id: '27',
    name: 'Travel Tech Organizer',
    category: 'Accessories',
    price: 49.00,
    rating: 4.7,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&auto=format&fit=crop&q=80',
    description: 'A padded accessory pouch crafted from durable ballistic nylon. Protects and organizes cables, memory cards, chargers, and adapters.',
    specs: [
      '1680D ballistic nylon outer shell',
      'Multiple elastic loops and mesh pockets',
      'External passport and boarding pass pocket',
      'Lay-flat book style opening'
    ],
    colors: ['Obsidian Black', 'Steel Blue'],
    tag: 'Travel'
  },
  {
    id: '28',
    name: 'Wireless Key Finder',
    category: 'Accessories',
    price: 29.00,
    rating: 4.4,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&auto=format&fit=crop&q=80',
    description: 'A compact Bluetooth tracker that connects to your keys or bag. Ring it from your phone or find its location on a live map.',
    specs: [
      'Up to 250-foot Bluetooth range',
      'Water-resistant design',
      'Replaceable CR2032 battery (1-year lifespan)',
      'Compatible with iOS and Android'
    ],
    colors: ['Stealth Black', 'Starlight Silver']
  },
  {
    id: '29',
    name: 'Merino Wool Scarf',
    category: 'Accessories',
    price: 58.00,
    rating: 4.8,
    reviewsCount: 62,
    image: 'https://images.unsplash.com/photo-1608748010899-18f300247112?w=600&auto=format&fit=crop&q=80',
    description: 'Luxuriously soft and warm scarf knitted in Scotland from 100% superfine merino wool. Classic drape styling.',
    specs: [
      '100% superfine merino wool',
      'Knitted in traditional Scottish mills',
      'Dimensions: 70" x 12" (180cm x 30cm)',
      'Dry clean or hand wash only'
    ],
    colors: ['Charcoal Gray', 'Saddle Tan', 'Burgundy Red']
  },
  {
    id: '30',
    name: 'Leather Key Organizer',
    category: 'Accessories',
    price: 35.00,
    rating: 4.6,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80',
    description: 'Transform your keys into a neat, silent stack. Accommodates up to 7 standard keys and includes a premium D-ring attachment.',
    specs: [
      'Genuine full-grain cowhide leather',
      'Stainless steel locking mechanism',
      'Eliminates key jingling sounds',
      'D-ring attachment for car key fobs'
    ],
    colors: ['Saddle Brown', 'Obsidian Black'],
    tag: 'Essentials'
  },
  {
    id: '31',
    name: 'Smart Coffee Maker',
    category: 'Home',
    price: 189.99,
    rating: 4.8,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80',
    description: 'Brew delicious drip coffee or espresso with smart scheduling controls. Features built-in thermal carafe and adjustable temperature controls.',
    specs: [
      '12-cup double-walled thermal carafe',
      'Smart app integration (Wi-Fi scheduling)',
      'Adjustable brew strength and temperature',
      'Removable water reservoir for easy filling'
    ],
    colors: ['Brushed Metal', 'Gloss Black'],
    tag: 'Smart Home'
  },
  {
    id: '32',
    name: 'LED Architect Desk Lamp',
    category: 'Home',
    price: 49.99,
    rating: 4.7,
    reviewsCount: 164,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
    description: 'Stepless dimming clamp-on desk lamp with adjustable swing arm. Features multiple color modes and eye-care LED panel.',
    specs: [
      'Adjustable swing arm clamp-on design',
      '5 color temperature modes (3000K-6000K)',
      'Stepless brightness adjustment touch controls',
      'Auto-off timer and memory function'
    ],
    colors: ['Matte Black', 'Silver Gray'],
    tag: 'Design'
  },
  {
    id: '33',
    name: 'Aromatic Soy Candle',
    category: 'Home',
    price: 22.00,
    rating: 4.8,
    reviewsCount: 318,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
    description: 'Hand-poured soy wax candle infused with notes of sandalwood, amber, and vanilla. Encased in a beautiful reusable matte ceramic jar.',
    specs: [
      '100% natural soy wax, lead-free cotton wick',
      'Burn time: approximately 50-60 hours',
      'Premium essential oil fragrance blend',
      'Reusable matte ceramic container'
    ],
    colors: ['Sandalwood & Amber', 'Eucalyptus & Mint']
  },
  {
    id: '34',
    name: 'Minimalist Wall Clock',
    category: 'Home',
    price: 35.00,
    rating: 4.6,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&auto=format&fit=crop&q=80',
    description: 'A silent, non-ticking wall clock featuring a solid wood frame, minimalist white dial, and gold metallic hands.',
    specs: [
      'Solid oak wood frame with glass lens',
      'Silent sweep quartz movement (non-ticking)',
      'Diameter: 12 inches (30.5 cm)',
      'Requires 1 AA battery (not included)'
    ],
    colors: ['Light Oak & Gold', 'Dark Walnut & Black']
  },
  {
    id: '35',
    name: 'Ceramic Coffee Mug Set',
    category: 'Home',
    price: 32.00,
    rating: 4.9,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
    description: 'Set of four artisanal, speckled stoneware mugs. Comfort-grip loop handle, microwave and dishwasher safe.',
    specs: [
      'Speckled stoneware clay body',
      'Set includes 4 matching 12oz mugs',
      'Microwave, oven, and dishwasher safe',
      'Artisanal hand-glazed finish'
    ],
    colors: ['Speckled Blue', 'Speckled Cream', 'Speckled Charcoal'],
    tag: 'Set'
  },
  {
    id: '36',
    name: 'Hardcover Linen Notebook',
    category: 'Home',
    price: 18.00,
    rating: 4.7,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&auto=format&fit=crop&q=80',
    description: 'Premium hardcover notebook bound in natural linen cloth. Features lay-flat binding and heavy ink-proof dotted paper.',
    specs: [
      'Natural linen cloth hardcover binding',
      '192 pages of 120 GSM cream dotted paper',
      'Elastic closure band and two ribbon bookmarks',
      'Expandable inner pocket at back cover'
    ],
    colors: ['Sage Green', 'Midnight Blue', 'Oatmeal Beige']
  },
  {
    id: '37',
    name: 'Self-Watering Planter',
    category: 'Home',
    price: 24.99,
    rating: 4.5,
    reviewsCount: 120,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=80',
    description: 'An elegant ceramic planter with a sub-irrigation reservoir that keeps plants hydrated for up to two weeks. Indicator displays water level.',
    specs: [
      'Glazed stoneware clay construction',
      'Integrated water level float indicator',
      'Sub-irrigation design prevents root rot',
      'Size: 6-inch diameter'
    ],
    colors: ['Matte White', 'Stone Gray', 'Terracotta Red']
  },
  {
    id: '38',
    name: 'Ultrasonic Air Diffuser',
    category: 'Home',
    price: 45.00,
    rating: 4.7,
    reviewsCount: 202,
    image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&auto=format&fit=crop&q=80',
    description: 'A premium ultrasonic oil diffuser encased in real sandstone. Produces a cool mist that scents the room and acts as a gentle humidifier.',
    specs: [
      'Crafted from solid natural sandstone',
      '120ml capacity with auto-shutoff safety',
      'Warm ambient LED glow ring option',
      'Continuous or intermittent mist run modes'
    ],
    colors: ['Sandstone Cream', 'Charcoal Gray'],
    tag: 'Design'
  },
  {
    id: '39',
    name: 'Minimalist Ceramic Vase',
    category: 'Home',
    price: 29.99,
    rating: 4.6,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80',
    description: 'A modern matte ceramic vase with a clean, geometric silhouette. Perfect for dry flowers, branches, or standalone styling.',
    specs: [
      'Fine white porcelain ceramic clay',
      'Matte powder-coated finish exterior',
      'Waterproof interior lining for fresh cuts',
      'Height: 9.5 inches (24 cm)'
    ],
    colors: ['Alabaster White', 'Terracotta Orange', 'Earthy Gray']
  },
  {
    id: '40',
    name: 'Woven Cotton Throw Blanket',
    category: 'Home',
    price: 68.00,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=600&auto=format&fit=crop&q=80',
    description: 'A cozy, heavy throw blanket woven from 100% organic cotton in a traditional waffle weave. Finished with hand-tied fringe.',
    specs: [
      '100% organic cotton certification',
      'Waffle weave for structure and insulation',
      'Dimensions: 50" x 70" (127cm x 178cm)',
      'Machine washable on cold cycles'
    ],
    colors: ['Sage Green', 'Warm Mustard', 'Sand Beige'],
    tag: 'Essentials'
  }
];

const MOCK_REVIEW_COMMENTS = [
  "Absolutely love this! The quality is top-notch and it exceeds expectations.",
  "Decent product for the price. Had some issues with delivery but customer service was great.",
  "Excellent design and premium feel. Worth every single penny.",
  "Good performance, but the color was slightly different from the pictures.",
  "Highly recommended. Extremely satisfied with my purchase!"
];
const MOCK_NAMES = ["Alexander M.", "Sophia K.", "Marcus V.", "Emily R.", "David L."];

const seedReviews = (productId: string, rating: number): Review[] => {
  const count = 3;
  const reviews: Review[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (parseInt(productId || '0') * 7 + i * 13) % 5;
    const reviewerName = MOCK_NAMES[seed];
    const comment = MOCK_REVIEW_COMMENTS[seed];
    const reviewRating = Math.max(1, Math.min(5, Math.round(rating + (i % 2 === 0 ? 0.3 : -0.3))));
    const date = new Date(Date.now() - (i * 2 + 1) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    reviews.push({
      id: `${productId}-r-${i}`,
      reviewerName,
      rating: reviewRating,
      comment,
      date
    });
  }
  return reviews;
};

const PRODUCTS_WITH_SEEDED_REVIEWS = PRODUCTS_DATA.map(p => ({
  ...p,
  reviewsList: seedReviews(p.id, p.rating)
}));

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const savedProducts = localStorage.getItem('products');
    let loaded = savedProducts ? JSON.parse(savedProducts) : PRODUCTS_WITH_SEEDED_REVIEWS;
    
    // Auto-repair old broken image URLs that might have been cached in user's localStorage
    if (savedProducts) {
      loaded = loaded.map((p: Product) => {
        const defaultProduct = PRODUCTS_WITH_SEEDED_REVIEWS.find(dp => dp.id === p.id);
        if (defaultProduct && (!p.image || p.image.includes('photo-1622445262465') || p.image.includes('photo-1576871337622') || p.image.includes('photo-1627124118974') || p.image.includes('photo-1532244769068') || p.image.includes('photo-1624222247344') || p.image.includes('photo-1586227740562') || p.image.includes('photo-1520903928273'))) {
          return { ...p, image: defaultProduct.image };
        }
        return p;
      });
    }
    return loaded;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const savedWish = localStorage.getItem('wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const savedOrders = localStorage.getItem('orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [compareList, setCompareList] = useState<Product[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortOption, setSortOption] = useState('featured');
  const [appliedDiscount, setAppliedDiscount] = useState<Discount | null>(null);
  
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Sync state with localstorage
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );
    }

    // Category Filter
    if (categoryFilter !== 'All') {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // Price Filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    if (sortOption === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } // 'featured' keeps original ordering

    setFilteredProducts(result);
  }, [searchQuery, categoryFilter, priceRange, sortOption, products]);

  // Cart Actions
  const addToCart = (product: Product, quantity: number, color: string) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, selectedColor: color }];
      }
    });
  };

  const removeFromCart = (productId: string, color: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.selectedColor === color))
    );
  };

  const updateQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscount(null);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getDiscountedTotal = () => {
    const total = getCartTotal();
    if (!appliedDiscount) return total;
    return total * (1 - appliedDiscount.percentage / 100);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Wishlist Actions
  const toggleWishlist = (productId: string) => {
    setWishlist((prevWish) => {
      if (prevWish.includes(productId)) {
        return prevWish.filter((id) => id !== productId);
      } else {
        return [...prevWish, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  // Reset Filters
  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setPriceRange([0, 1000]);
    setSortOption('featured');
  };

  // Promo Code Validation
  const applyPromoCode = (code: string) => {
    const uppercaseCode = code.trim().toUpperCase();
    if (uppercaseCode === 'WELCOME10') {
      setAppliedDiscount({ code: 'WELCOME10', percentage: 10 });
      return { success: true, message: '10% discount applied successfully!' };
    } else if (uppercaseCode === 'AUDIO20') {
      setAppliedDiscount({ code: 'AUDIO20', percentage: 20 });
      return { success: true, message: '20% discount applied successfully!' };
    }
    return { success: false, message: 'Invalid promo code.' };
  };

  const removePromoCode = () => {
    setAppliedDiscount(null);
  };

  // Advanced Actions
  const addReview = (productId: string, reviewerName: string, rating: number, comment: string) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          const newReview: Review = {
            id: `${productId}-r-${Date.now()}`,
            reviewerName,
            rating,
            comment,
            date: new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })
          };
          const updatedReviews = p.reviewsList ? [...p.reviewsList, newReview] : [newReview];
          const newReviewsCount = updatedReviews.length;
          const newRating = parseFloat(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / newReviewsCount).toFixed(1)
          );
          return {
            ...p,
            reviewsList: updatedReviews,
            reviewsCount: newReviewsCount,
            rating: newRating
          };
        }
        return p;
      })
    );
  };

  const placeOrder = (shippingAddress: Order['shippingAddress']) => {
    const newOrder: Order = {
      id: `AE-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }) + ' ' + new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: [...cart],
      total: getDiscountedTotal(),
      shippingAddress,
      status: 'Processing'
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const toggleCompare = (product: Product) => {
    setCompareList((prevList) => {
      const exists = prevList.some((p) => p.id === product.id);
      if (exists) {
        return prevList.filter((p) => p.id !== product.id);
      } else {
        if (prevList.length >= 3) {
          alert('You can compare a maximum of 3 products at a time.');
          return prevList;
        }
        return [...prevList, product];
      }
    });
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (productId: string) => {
    return compareList.some((p) => p.id === productId);
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        filteredProducts,
        cart,
        wishlist,
        searchQuery,
        categoryFilter,
        priceRange,
        sortOption,
        appliedDiscount,
        orders,
        compareList,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getDiscountedTotal,
        getCartCount,
        toggleWishlist,
        isInWishlist,
        setSearchQuery,
        setCategoryFilter,
        setPriceRange,
        setSortOption,
        resetFilters,
        applyPromoCode,
        removePromoCode,
        addReview,
        placeOrder,
        updateOrderStatus,
        toggleCompare,
        clearCompare,
        isInCompare
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
