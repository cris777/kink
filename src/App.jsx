import React, { useState, useEffect } from 'react';
import {
  ShoppingBag, User, Search, ShieldCheck, Lock, Settings, Plus, Trash2,
  Edit3, Check, X, CreditCard, Package, LogOut, Layout, Palette, ArrowRight,
  Menu, CheckCircle2, FileText, Mail, MapPin, Phone
} from 'lucide-react';

// --- INITIAL SAMPLE PRODUCTS (Curated Unsplash Wellness, Silk, Botanical & Minimalist Luxury Aesthetics) ---
const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Velour No. 01 Sculpted Wand',
    category: 'Wellness Tech',
    price: 128.00,
    description: 'Whisper-quiet dual-motor ergonomic massager wrapped in medical-grade matte silicone with 10 rhythmic resonance modes and magnetic USB-C charging.',
    sizes: ['Petite', 'Classic'],
    colors: [
      { name: 'Obsidian', hex: '#18181b' },
      { name: 'Bordeaux', hex: '#7f1d1d' },
      { name: 'Champagne', hex: '#d6c7b2' }
    ],
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Nocturne Mulberry Silk Restraint Ribbon',
    category: 'Sensory Play',
    price: 64.00,
    description: '22-momme 100% pure mulberry silk sash designed for gentle sensory exploration, blindfolding, or soft wrist binding without friction.',
    sizes: ['150 cm', '220 cm'],
    colors: [
      { name: 'Midnight Ink', hex: '#09090b' },
      { name: 'Crimson', hex: '#991b1b' }
    ],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    featured: true
  },
  {
    id: 'prod-3',
    name: 'Botanica Warm Massage Candle',
    category: 'Elixirs & Oils',
    price: 46.00,
    description: 'Hand-poured organic shea butter, jojoba, and ylang-ylang wax that melts into a warm, skin-nourishing aromatic massage oil.',
    sizes: ['120 ml', '240 ml'],
    colors: [
      { name: 'Smoked Amber', hex: '#78350f' },
      { name: 'Alabaster', hex: '#e7e5e4' }
    ],
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
    featured: true
  },
  {
    id: 'prod-4',
    name: 'Aura Water-Based Silk Elixir',
    category: 'Elixirs & Oils',
    price: 34.00,
    description: 'pH-balanced, glycerin-free, ultra-hydrating botanical glide enriched with organic aloe vera and hyaluronic acid.',
    sizes: ['100 ml', '200 ml'],
    colors: [
      { name: 'Frosted Glass', hex: '#cbd5e1' }
    ],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    featured: false
  },
  {
    id: 'prod-5',
    name: 'Atelier Vegan Leather Collar & Leash Set',
    category: 'Sensory Play',
    price: 112.00,
    description: 'Supple Italian micro-suede lined collar with brushed brass O-ring hardware and detachable chain accent.',
    sizes: ['S/M', 'L/XL'],
    colors: [
      { name: 'Noir Brass', hex: '#1c1917' },
      { name: 'Oxblood', hex: '#450a0a' }
    ],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    featured: true
  },
  {
    id: 'prod-6',
    name: 'Pulse Acoustic Wave Stimulator',
    category: 'Wellness Tech',
    price: 145.00,
    description: 'Touchless air-pulse resonance technology engineered for effortless intensity control and waterproof bath immersion.',
    sizes: ['Standard'],
    colors: [
      { name: 'Rose Dusk', hex: '#9f1239' },
      { name: 'Matte Onyx', hex: '#18181b' }
    ],
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    featured: false
  }
];

// --- INITIAL PAYMENT GATEWAYS ---
const INITIAL_PAYMENTS = {
  yappy: {
    id: 'yappy',
    name: 'YAPPY (Banco General)',
    enabled: true,
    handle: '@KINKStorePA',
    phone: '+507 6000-8899',
    instructions: 'Send instant payment via YAPPY directory to @KINKStorePA and enter your confirmation code at checkout.'
  },
  creditCard: {
    id: 'creditCard',
    name: 'Credit / Debit Card (Visa, Mastercard, Amex)',
    enabled: true,
    gateway: 'Stripe / CyberSource Encrypted',
    statementDescriptor: 'KINK WELLNESS STUDIO',
    instructions: '256-bit SSL encrypted checkout. Appears discreetly on statements.'
  },
  paypal: {
    id: 'paypal',
    name: 'PayPal Express',
    enabled: true,
    merchantEmail: 'concierge@kinkboutique.com',
    instructions: 'Pay securely using your PayPal balance or linked cards with Buyer Protection.'
  },
  wireTransfer: {
    id: 'wireTransfer',
    name: 'Bank Wire / ACH Transfer',
    enabled: true,
    bankName: 'Banco General / International SWIFT',
    accountName: 'KINK Lifestyle Group S.A.',
    accountNumber: '03-99-01-128490-4',
    instructions: 'Orders dispatch immediately once wire receipt is verified by our concierge team.'
  },
  cod: {
    id: 'cod',
    name: 'Cash on Delivery (Discreet Courier)',
    enabled: true,
    fee: 5.00,
    zones: 'Panama City Metro & Costa del Este',
    instructions: 'Pay in cash in an unmarked envelope upon discreet courier handoff.'
  }
};

// --- INITIAL PAGE CMS SETTINGS ---
const INITIAL_CMS = {
  theme: 'noir-crimson',
  layoutStyle: 'split',
  pages: {
    landingpage: {
      title: 'Artful Intimacy, Elevated.',
      subtitle: 'Curated body-safe luxury objects, botanical elixirs, and sensory essentials delivered in unmarked discreet packaging.',
      ctaText: 'Explore the Collection',
      bannerImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
      announcement: 'COMPLIMENTARY UNMARKED EXPRESS DELIVERY ON ORDERS OVER $95'
    },
    products: {
      title: 'The Boutique Collection',
      subtitle: 'Thoughtfully designed objects crafted from medical-grade silicone, mulberry silk, and organic botanicals.',
      bannerImage: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1600&q=80'
    },
    about: {
      title: 'Pleasure as a Ritual of Self-Care',
      subtitle: 'Founded to replace clinical stigmas with sculptural design, body-safe transparency, and unhurried sensuality.',
      body: 'At KINK, every piece in our catalog is vetted by intimacy educators and industrial designers. We partner exclusively with ateliers using phthalate-free medical silicone, ethically harvested 22-momme silk, and dermatologist-tested botanical formulations. Every parcel ships in plain matte-black or kraft packaging with zero external branding.',
      bannerImage: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=80'
    },
    contact: {
      title: 'Private Concierge & Support',
      subtitle: 'Questions about sizing, materials, or discreet courier scheduling? Our specialists respond within 2 hours.',
      email: 'concierge@kinkboutique.com',
      phone: '+507 6000-8899',
      address: 'Casco Antiguo & Obarrio Private Showroom (By Appointment)',
      bannerImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1600&q=80'
    },
    account: {
      title: 'Member Sanctuary',
      subtitle: 'Manage your saved preferences, discreet delivery addresses, and private wishlist.',
      bannerImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80'
    },
    transactions: {
      title: 'Orders & Discreet Receipts',
      subtitle: 'Track live courier dispatch status and download neutral-descriptor invoices.',
      bannerImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80'
    }
  }
};

// --- SAMPLE INITIAL TRANSACTIONS ---
const INITIAL_TRANSACTIONS = [
  {
    id: 'KNK-84920',
    date: '2026-11-22',
    items: 'Velour No. 01 Sculpted Wand (Obsidian, Classic)',
    total: 128.00,
    method: 'YAPPY (Banco General)',
    status: 'Delivered (Discreet)',
    customer: 'Sofia M.'
  },
  {
    id: 'KNK-84955',
    date: '2026-11-25',
    items: 'Botanica Warm Massage Candle + Aura Silk Elixir',
    total: 80.00,
    method: 'Credit / Debit Card',
    status: 'In Transit',
    customer: 'Elena R.'
  }
];

const THEMES = {
  'noir-crimson': {
    label: 'Noir Crimson (Default)',
    accent: 'bg-rose-700 hover:bg-rose-600 text-white',
    accentText: 'text-rose-400',
    border: 'border-rose-900/40',
    badge: 'bg-rose-950/80 text-rose-300 border-rose-800/50'
  },
  'velvet-rose': {
    label: 'Velvet Plum & Rose',
    accent: 'bg-fuchsia-800 hover:bg-fuchsia-700 text-white',
    accentText: 'text-fuchsia-300',
    border: 'border-fuchsia-900/40',
    badge: 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-800/50'
  },
  'obsidian-gold': {
    label: 'Obsidian & Champagne Gold',
    accent: 'bg-amber-600 hover:bg-amber-500 text-zinc-950 font-semibold',
    accentText: 'text-amber-400',
    border: 'border-amber-800/40',
    badge: 'bg-amber-950/80 text-amber-300 border-amber-800/50'
  }
};

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('kink_products_v1');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('kink_payments_v1');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });
  const [cms, setCms] = useState(() => {
    const saved = localStorage.getItem('kink_cms_v1');
    return saved ? JSON.parse(saved) : INITIAL_CMS;
  });
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('kink_tx_v1');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  useEffect(() => localStorage.setItem('kink_products_v1', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('kink_payments_v1', JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem('kink_cms_v1', JSON.stringify(cms)), [cms]);
  useEffect(() => localStorage.setItem('kink_tx_v1', JSON.stringify(transactions)), [transactions]);

  const [activePage, setActivePage] = useState('landingpage');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('yappy');
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    referenceCode: '',
    discreetNote: 'Leave with concierge in plain unmarked box'
  });
  const [orderSuccess, setOrderSuccess] = useState(null);

  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoginModal, setAdminLoginModal] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [adminTab, setAdminTab] = useState('products');
  const [cmsSelectedPage, setCmsSelectedPage] = useState('landingpage');

  const [editingProduct, setEditingProduct] = useState(null);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Wellness Tech',
    price: '',
    description: '',
    sizesText: 'Standard, Petite',
    colorsText: 'Obsidian:#18181b, Crimson:#991b1b',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80'
  });

  const theme = THEMES[cms.theme] || THEMES['noir-crimson'];

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes?.[0] || 'Standard');
    setSelectedColor(product.colors?.[0]?.name || 'Obsidian');
  };

  const addToCart = (product, size, color) => {
    const chosenSize = size || product.sizes?.[0] || 'Standard';
    const chosenColor = color || product.colors?.[0]?.name || 'Obsidian';
    const key = `${product.id}-${chosenSize}-${chosenColor}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { key, product, size: chosenSize, color: chosenColor, qty: 1 }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const codExtra = selectedPaymentMethod === 'cod' && payments.cod?.enabled ? Number(payments.cod.fee || 0) : 0;
  const cartTotal = cartSubtotal + codExtra;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newTx = {
      id: `KNK-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      items: cart.map((c) => `${c.product.name} (${c.color}, ${c.size}) x${c.qty}`).join(', '),
      total: cartTotal,
      method: payments[selectedPaymentMethod]?.name || selectedPaymentMethod,
      status: selectedPaymentMethod === 'cod' ? 'Scheduled for Courier' : 'Confirmed & Packing',
      customer: checkoutForm.fullName || 'Guest Client'
    };
    setTransactions([newTx, ...transactions]);
    setOrderSuccess(newTx);
    setCart([]);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginUser === 'Kinky-admin' && loginPass === 'SexLove4ever1') {
      setIsAdmin(true);
      setAdminLoginModal(false);
      setLoginError('');
      setActivePage('admin');
    } else {
      setLoginError('Invalid credentials. Please verify your admin username and password.');
    }
  };

  const parseColors = (str) =>
    str
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((pair) => {
        const [name, hex] = pair.split(':');
        return { name: (name || 'Noir').trim(), hex: (hex || '#18181b').trim() };
      });

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const parsedSizes = newProductForm.sizesText.split(',').map((s) => s.trim()).filter(Boolean);
    const parsedColors = parseColors(newProductForm.colorsText);

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: newProductForm.name,
                category: newProductForm.category,
                price: parseFloat(newProductForm.price) || 0,
                description: newProductForm.description,
                sizes: parsedSizes.length ? parsedSizes : ['Standard'],
                colors: parsedColors.length ? parsedColors : [{ name: 'Obsidian', hex: '#18181b' }],
                image: newProductForm.image
              }
            : p
        )
      );
      setEditingProduct(null);
    } else {
      const created = {
        id: `prod-${Date.now()}`,
        name: newProductForm.name,
        category: newProductForm.category,
        price: parseFloat(newProductForm.price) || 0,
        description: newProductForm.description,
        sizes: parsedSizes.length ? parsedSizes : ['Standard'],
        colors: parsedColors.length ? parsedColors : [{ name: 'Obsidian', hex: '#18181b' }],
        image: newProductForm.image,
        featured: true
      };
      setProducts([created, ...products]);
    }

    setNewProductForm({
      name: '',
      category: 'Wellness Tech',
      price: '',
      description: '',
      sizesText: 'Standard, Petite',
      colorsText: 'Obsidian:#18181b, Crimson:#991b1b',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80'
    });
  };

  const startEditProduct = (prod) => {
    setEditingProduct(prod);
    setNewProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price.toString(),
      description: prod.description,
      sizesText: prod.sizes.join(', '),
      colorsText: prod.colors.map((c) => `${c.name}:${c.hex}`).join(', '),
      image: prod.image
    });
  };

  const updatePageCms = (pageKey, field, value) => {
    setCms((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [pageKey]: {
          ...prev.pages[pageKey],
          [field]: value
        }
      }
    }));
  };

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const filteredProducts = products.filter((p) => {
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesQuery =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const navItems = [
    { id: 'landingpage', label: 'Home' },
    { id: 'products', label: 'Boutique' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Concierge' },
    { id: 'account', label: 'Account' },
    { id: 'transactions', label: 'Orders' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-rose-800 selection:text-white flex flex-col">
      <div className="bg-zinc-900 border-b border-zinc-800/80 py-2 px-4 text-center text-[11px] tracking-[0.2em] uppercase text-zinc-300 flex items-center justify-center gap-2">
        <ShieldCheck className={`w-3.5 h-3.5 ${theme.accentText}`} />
        <span>{cms.pages.landingpage.announcement}</span>
      </div>

      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => setActivePage('landingpage')}
            className="flex items-center gap-3 text-left group"
          >
            <span className="text-2xl sm:text-3xl font-serif tracking-[0.3em] font-semibold text-white">
              KINK
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] text-zinc-400 border-l border-zinc-700 pl-3">
              Pleasure &amp; Intimacy
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`text-xs uppercase tracking-[0.18em] transition-colors py-1 ${
                  activePage === item.id
                    ? `${theme.accentText} font-semibold border-b border-current`
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            {isAdmin ? (
              <button
                onClick={() => setActivePage('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider border ${theme.badge}`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">CMS Admin</span>
              </button>
            ) : (
              <button
                onClick={() => setAdminLoginModal(true)}
                title="Admin CMS Login"
                className="p-2 text-zinc-400 hover:text-white transition-colors"
              >
                <Lock className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setActivePage('account')}
              className="p-2 text-zinc-400 hover:text-white transition-colors"
              title="Member Account"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-zinc-200 hover:text-white transition-colors"
              title="Discreet Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${theme.accent}`}>
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-900 border-b border-zinc-800 px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-xs uppercase tracking-[0.2em] ${
                  activePage === item.id ? theme.accentText : 'text-zinc-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {activePage === 'landingpage' && (
          <div>
            {cms.layoutStyle === 'full-bleed' ? (
              <section className="relative h-[78vh] flex items-center justify-center text-center px-6 overflow-hidden">
                <img
                  src={cms.pages.landingpage.bannerImage}
                  alt="KINK Luxury Hero"
                  className="absolute inset-0 w-full h-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                <div className="relative z-10 max-w-3xl space-y-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.25em] border ${theme.badge}`}>
                    Curated Sensual Luxury
                  </span>
                  <h1 className="text-4xl sm:text-6xl font-serif tracking-tight text-white leading-tight">
                    {cms.pages.landingpage.title}
                  </h1>
                  <p className="text-zinc-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                    {cms.pages.landingpage.subtitle}
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-4">
                    <button
                      onClick={() => setActivePage('products')}
                      className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${theme.accent}`}
                    >
                      {cms.pages.landingpage.ctaText}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            ) : (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.25em] border ${theme.badge}`}>
                      100% Discreet Billing &amp; Packaging
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-serif tracking-tight text-white leading-[1.1]">
                      {cms.pages.landingpage.title}
                    </h1>
                    <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
                      {cms.pages.landingpage.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <button
                        onClick={() => setActivePage('products')}
                        className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${theme.accent}`}
                      >
                        {cms.pages.landingpage.ctaText}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActivePage('about')}
                        className="px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] border border-zinc-700 hover:border-zinc-400 text-zinc-200 transition-colors"
                      >
                        Our Philosophy
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl aspect-[4/3]">
                      <img
                        src={cms.pages.landingpage.bannerImage}
                        alt="KINK Boutique"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </section>
            )}

            <section className="border-y border-zinc-800/80 bg-zinc-900/40 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8 text-center sm:text-left">
                <div className="flex items-start gap-4">
                  <Package className={`w-6 h-6 shrink-0 mt-1 ${theme.accentText}`} />
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Unmarked Parcels</h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Shipped in plain matte boxes with neutral sender labels—zero mention of KINK outside.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ShieldCheck className={`w-6 h-6 shrink-0 mt-1 ${theme.accentText}`} />
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Body-Safe Certified</h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      100% medical-grade platinum silicone, pure mulberry silk, and organic botanicals.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CreditCard className={`w-6 h-6 shrink-0 mt-1 ${theme.accentText}`} />
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Flexible Payments</h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Pay effortlessly via YAPPY, Credit Card, PayPal, Wire Transfer, or Cash on Delivery.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <span className={`text-xs uppercase tracking-[0.25em] ${theme.accentText}`}>Signature Pieces</span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-white mt-1">Curated Best Sellers</h2>
                </div>
                <button
                  onClick={() => setActivePage('products')}
                  className="text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    theme={theme}
                    onSelect={() => openProductDetail(product)}
                    onQuickAdd={() => addToCart(product)}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {activePage === 'products' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <PageBanner page={cms.pages.products} theme={theme} />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 my-8 pb-6 border-b border-zinc-800">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-colors ${
                      categoryFilter === cat
                        ? theme.accent
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search objects, elixirs..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  theme={theme}
                  onSelect={() => openProductDetail(product)}
                  onQuickAdd={() => addToCart(product)}
                />
              ))}
            </div>
          </div>
        )}

        {activePage === 'about' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <PageBanner page={cms.pages.about} theme={theme} />
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 sm:p-12 space-y-6">
              <h2 className="text-2xl font-serif text-white">Designed Without Compromise</h2>
              <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
                {cms.pages.about.body}
              </p>
              <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-zinc-800">
                <div>
                  <span className={`text-2xl font-serif ${theme.accentText}`}>100%</span>
                  <p className="text-xs uppercase tracking-wider text-zinc-400 mt-1">Phthalate &amp; BPA Free</p>
                </div>
                <div>
                  <span className={`text-2xl font-serif ${theme.accentText}`}>24h</span>
                  <p className="text-xs uppercase tracking-wider text-zinc-400 mt-1">Discreet Same-Day Courier</p>
                </div>
                <div>
                  <span className={`text-2xl font-serif ${theme.accentText}`}>2-Year</span>
                  <p className="text-xs uppercase tracking-wider text-zinc-400 mt-1">Atelier Craftsmanship Warranty</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'contact' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            <PageBanner page={cms.pages.contact} theme={theme} />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-8 space-y-6">
                <h3 className="text-xl font-serif text-white">Direct Concierge Channels</h3>
                <div className="space-y-4 text-sm text-zinc-300">
                  <div className="flex items-center gap-3">
                    <Mail className={`w-4 h-4 ${theme.accentText}`} />
                    <span>{cms.pages.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className={`w-4 h-4 ${theme.accentText}`} />
                    <span>{cms.pages.contact.phone} (WhatsApp &amp; YAPPY)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4 h-4 ${theme.accentText}`} />
                    <span>{cms.pages.contact.address}</span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Your private inquiry has been encrypted and sent to KINK Concierge.');
                }}
                className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-8 space-y-4"
              >
                <h3 className="text-xl font-serif text-white">Send a Private Note</h3>
                <input
                  type="text"
                  required
                  placeholder="Preferred Name or Alias"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="email"
                  required
                  placeholder="Private Email"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="How can our specialists assist you?"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                />
                <button type="submit" className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] ${theme.accent}`}>
                  Send Encrypted Inquiry
                </button>
              </form>
            </div>
          </div>
        )}

        {activePage === 'account' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <PageBanner page={cms.pages.account} theme={theme} />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                  <User className={`w-6 h-6 ${theme.accentText}`} />
                </div>
                <h3 className="text-lg font-serif text-white">VIP Member Profile</h3>
                <p className="text-xs text-zinc-400">Alias: VelvetGuest_01</p>
                <p className="text-xs text-zinc-400">Discreet Packaging: Always Enabled</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                  <MapPin className={`w-6 h-6 ${theme.accentText}`} />
                </div>
                <h3 className="text-lg font-serif text-white">Saved Drop-Off</h3>
                <p className="text-xs text-zinc-400">Costa del Este, Tower B — Leave with Security Desk</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                  <FileText className={`w-6 h-6 ${theme.accentText}`} />
                </div>
                <h3 className="text-lg font-serif text-white">Order History</h3>
                <p className="text-xs text-zinc-400">{transactions.length} discreet orders completed</p>
                <button
                  onClick={() => setActivePage('transactions')}
                  className={`text-xs uppercase tracking-wider underline ${theme.accentText}`}
                >
                  View Transactions →
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'transactions' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <PageBanner page={cms.pages.transactions} theme={theme} />
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-950 border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                    <tr>
                      <th className="py-4 px-6">Order ID</th>
                      <th className="py-4 px-6">Date</th>
                      <th className="py-4 px-6">Items</th>
                      <th className="py-4 px-6">Payment Method</th>
                      <th className="py-4 px-6">Total</th>
                      <th className="py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-zinc-800/30">
                        <td className="py-4 px-6 font-mono text-xs text-white">{tx.id}</td>
                        <td className="py-4 px-6 text-zinc-400">{tx.date}</td>
                        <td className="py-4 px-6 text-zinc-200 max-w-xs">{tx.items}</td>
                        <td className="py-4 px-6 text-zinc-300">{tx.method}</td>
                        <td className="py-4 px-6 font-semibold text-white">${Number(tx.total).toFixed(2)}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] border ${theme.badge}`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activePage === 'admin' && isAdmin && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
              <div>
                <span className={`text-xs uppercase tracking-[0.25em] ${theme.accentText}`}>
                  Authenticated as Kinky-admin
                </span>
                <h1 className="text-3xl font-serif text-white mt-1">KINK Store &amp; Visual CMS</h1>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActivePage('landingpage')}
                  className="px-4 py-2 rounded-lg text-xs uppercase tracking-wider bg-zinc-900 border border-zinc-700 text-zinc-200 hover:text-white"
                >
                  Preview Live Store
                </button>
                <button
                  onClick={() => {
                    setIsAdmin(false);
                    setActivePage('landingpage');
                  }}
                  className="px-4 py-2 rounded-lg text-xs uppercase tracking-wider bg-red-950/60 border border-red-800/50 text-red-300 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setAdminTab('products')}
                className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 ${
                  adminTab === 'products' ? theme.accent : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                <Package className="w-4 h-4" /> Products Catalog ({products.length})
              </button>
              <button
                onClick={() => setAdminTab('payments')}
                className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 ${
                  adminTab === 'payments' ? theme.accent : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                <CreditCard className="w-4 h-4" /> Payment Gateways
              </button>
              <button
                onClick={() => setAdminTab('cms')}
                className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 ${
                  adminTab === 'cms' ? theme.accent : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                <Layout className="w-4 h-4" /> Page Look &amp; Theme CMS
              </button>
            </div>

            {adminTab === 'products' && (
              <div className="grid lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleSaveProduct}
                  className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 h-fit"
                >
                  <h2 className="text-lg font-serif text-white flex items-center justify-between">
                    <span>{editingProduct ? 'Edit Product' : 'Add New Product'}</span>
                    {editingProduct && (
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="text-xs text-zinc-400 underline"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </h2>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Product Name</label>
                    <input
                      type="text"
                      required
                      value={newProductForm.name}
                      onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                      placeholder="e.g., Velvet Silk Blindfold"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Price (USD)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={newProductForm.price}
                        onChange={(e) => setNewProductForm({ ...newProductForm, price: e.target.value })}
                        placeholder="89.00"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Category</label>
                      <input
                        type="text"
                        required
                        value={newProductForm.category}
                        onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Description</label>
                    <textarea
                      rows={3}
                      required
                      value={newProductForm.description}
                      onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                      placeholder="Describe materials, sensation, and features..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                      Sizes (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={newProductForm.sizesText}
                      onChange={(e) => setNewProductForm({ ...newProductForm, sizesText: e.target.value })}
                      placeholder="Petite, Classic, XL"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                      Colors (Name:#Hex, comma-separated)
                    </label>
                    <input
                      type="text"
                      value={newProductForm.colorsText}
                      onChange={(e) => setNewProductForm({ ...newProductForm, colorsText: e.target.value })}
                      placeholder="Obsidian:#18181b, Crimson:#991b1b"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Unsplash Image URL</label>
                    <input
                      type="url"
                      required
                      value={newProductForm.image}
                      onChange={(e) => setNewProductForm({ ...newProductForm, image: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 ${theme.accent}`}
                  >
                    <Plus className="w-4 h-4" />
                    {editingProduct ? 'Save Product Changes' : 'Publish to Storefront'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-4">
                  {products.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-16 h-16 rounded-lg object-cover border border-zinc-700 shrink-0"
                        />
                        <div>
                          <h3 className="font-medium text-white">{prod.name}</h3>
                          <p className="text-xs text-zinc-400 line-clamp-1">{prod.description}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs">
                            <span className={`font-semibold ${theme.accentText}`}>${prod.price.toFixed(2)}</span>
                            <span className="text-zinc-500">Sizes: {prod.sizes.join(', ')}</span>
                            <div className="flex items-center gap-1">
                              {prod.colors.map((c) => (
                                <span
                                  key={c.name}
                                  title={c.name}
                                  style={{ backgroundColor: c.hex }}
                                  className="w-3.5 h-3.5 rounded-full border border-zinc-600 inline-block"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          onClick={() => startEditProduct(prod)}
                          className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                          title="Edit Product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setProducts(products.filter((p) => p.id !== prod.id))}
                          className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900/60 text-red-300"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'payments' && (
              <div className="grid md:grid-cols-2 gap-6">
                {Object.values(payments).map((gw) => (
                  <div key={gw.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-white">{gw.name}</h3>
                      <button
                        onClick={() =>
                          setPayments({
                            ...payments,
                            [gw.id]: { ...gw, enabled: !gw.enabled }
                          })
                        }
                        className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider ${
                          gw.enabled ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {gw.enabled ? 'Active' : 'Disabled'}
                      </button>
                    </div>

                    {gw.handle !== undefined && (
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">YAPPY Directory Handle</label>
                        <input
                          type="text"
                          value={gw.handle}
                          onChange={(e) =>
                            setPayments({ ...payments, [gw.id]: { ...gw, handle: e.target.value } })
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    )}

                    {gw.accountNumber !== undefined && (
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Bank Account / IBAN</label>
                        <input
                          type="text"
                          value={gw.accountNumber}
                          onChange={(e) =>
                            setPayments({ ...payments, [gw.id]: { ...gw, accountNumber: e.target.value } })
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    )}

                    {gw.merchantEmail !== undefined && (
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">PayPal Merchant Email</label>
                        <input
                          type="email"
                          value={gw.merchantEmail}
                          onChange={(e) =>
                            setPayments({ ...payments, [gw.id]: { ...gw, merchantEmail: e.target.value } })
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    )}

                    {gw.statementDescriptor !== undefined && (
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Discreet Card Statement Name</label>
                        <input
                          type="text"
                          value={gw.statementDescriptor}
                          onChange={(e) =>
                            setPayments({ ...payments, [gw.id]: { ...gw, statementDescriptor: e.target.value } })
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    )}

                    {gw.fee !== undefined && (
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">COD Courier Fee (USD)</label>
                        <input
                          type="number"
                          step="0.50"
                          value={gw.fee}
                          onChange={(e) =>
                            setPayments({ ...payments, [gw.id]: { ...gw, fee: parseFloat(e.target.value) || 0 } })
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Checkout Customer Instructions</label>
                      <textarea
                        rows={2}
                        value={gw.instructions}
                        onChange={(e) =>
                          setPayments({ ...payments, [gw.id]: { ...gw, instructions: e.target.value } })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'cms' && (
              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 h-fit">
                  <div className="flex items-center gap-2 text-white font-serif text-lg">
                    <Palette className="w-5 h-5" /> Global Store Aesthetic
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-zinc-400">Color Palette</label>
                    {Object.entries(THEMES).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => setCms({ ...cms, theme: key })}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs flex items-center justify-between ${
                          cms.theme === key ? `${val.badge} font-semibold` : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                        }`}
                      >
                        <span>{val.label}</span>
                        {cms.theme === key && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-zinc-400">Landing Hero Layout</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['split', 'full-bleed'].map((style) => (
                        <button
                          key={style}
                          onClick={() => setCms({ ...cms, layoutStyle: style })}
                          className={`px-3 py-2.5 rounded-lg text-xs uppercase tracking-wider border ${
                            cms.layoutStyle === style ? theme.accent : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
                  <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-4">
                    {Object.keys(cms.pages).map((pageKey) => (
                      <button
                        key={pageKey}
                        onClick={() => setCmsSelectedPage(pageKey)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs uppercase tracking-wider ${
                          cmsSelectedPage === pageKey ? theme.accent : 'bg-zinc-950 text-zinc-400'
                        }`}
                      >
                        {pageKey}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                        Page Headline ({cmsSelectedPage})
                      </label>
                      <input
                        type="text"
                        value={cms.pages[cmsSelectedPage].title}
                        onChange={(e) => updatePageCms(cmsSelectedPage, 'title', e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Subtitle</label>
                      <textarea
                        rows={2}
                        value={cms.pages[cmsSelectedPage].subtitle}
                        onChange={(e) => updatePageCms(cmsSelectedPage, 'subtitle', e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                        Hero / Banner Image URL
                      </label>
                      <input
                        type="url"
                        value={cms.pages[cmsSelectedPage].bannerImage}
                        onChange={(e) => updatePageCms(cmsSelectedPage, 'bannerImage', e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>

                    {cmsSelectedPage === 'landingpage' && (
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">
                          Top Bar Announcement Text
                        </label>
                        <input
                          type="text"
                          value={cms.pages.landingpage.announcement}
                          onChange={(e) => updatePageCms('landingpage', 'announcement', e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                        />
                      </div>
                    )}

                    {cmsSelectedPage === 'about' && (
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Brand Story Body</label>
                        <textarea
                          rows={4}
                          value={cms.pages.about.body}
                          onChange={(e) => updatePageCms('about', 'body', e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full overflow-hidden grid md:grid-cols-2 relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-72 md:h-full object-cover"
            />
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className={`text-[11px] uppercase tracking-[0.2em] ${theme.accentText}`}>
                  {selectedProduct.category}
                </span>
                <h2 className="text-2xl font-serif text-white">{selectedProduct.name}</h2>
                <p className="text-xl font-semibold text-white">${selectedProduct.price.toFixed(2)}</p>
                <p className="text-sm text-zinc-400 leading-relaxed">{selectedProduct.description}</p>

                <div>
                  <span className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">Select Size</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs border ${
                          selectedSize === sz ? theme.accent : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Finish / Color: <strong className="text-white">{selectedColor}</strong>
                  </span>
                  <div className="flex gap-3">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        style={{ backgroundColor: c.hex }}
                        className={`w-7 h-7 rounded-full border-2 transition-transform ${
                          selectedColor === c.name ? 'border-white scale-110' : 'border-zinc-700'
                        }`}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => addToCart(selectedProduct, selectedSize, selectedColor)}
                className={`w-full py-3.5 rounded-full text-xs uppercase tracking-[0.2em] ${theme.accent}`}
              >
                Add to Discreet Bag — ${selectedProduct.price.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col justify-between p-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className={`w-5 h-5 ${theme.accentText}`} />
                <h2 className="text-lg font-serif text-white">Your Discreet Bag</h2>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-1.5 text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cart.length === 0 ? (
                <p className="text-sm text-zinc-500 text-center py-12">Your bag is currently empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.key} className="flex gap-4 bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">{item.product.name}</h4>
                      <p className="text-xs text-zinc-400">
                        {item.color} • {item.size}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-semibold text-white">
                          ${(item.product.price * item.qty).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2 bg-zinc-950 rounded-lg px-2 py-0.5 border border-zinc-800">
                          <button onClick={() => updateCartQty(item.key, -1)} className="text-zinc-400 px-1">
                            -
                          </button>
                          <span className="text-xs">{item.qty}</span>
                          <button onClick={() => updateCartQty(item.key, 1)} className="text-zinc-400 px-1">
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-zinc-800 pt-4 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-lg font-semibold text-white">${cartSubtotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setOrderSuccess(null);
                    setCheckoutOpen(true);
                  }}
                  className={`w-full py-3.5 rounded-full text-xs uppercase tracking-[0.2em] ${theme.accent}`}
                >
                  Proceed to Discreet Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative my-8">
            <button
              onClick={() => setCheckoutOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSuccess ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className={`w-14 h-14 mx-auto ${theme.accentText}`} />
                <h2 className="text-2xl font-serif text-white">Discreet Order Confirmed</h2>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Reference <strong className="text-white">{orderSuccess.id}</strong> has been queued for unmarked packaging via{' '}
                  <strong className="text-white">{orderSuccess.method}</strong>.
                </p>
                <button
                  onClick={() => {
                    setCheckoutOpen(false);
                    setActivePage('transactions');
                  }}
                  className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest ${theme.accent}`}
                >
                  View Receipt in Orders
                </button>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-white">Discreet Checkout</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    All parcels ship in plain unmarked packaging with neutral billing descriptors.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Recipient Name (or Alias)"
                    value={checkoutForm.fullName}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile / WhatsApp for Courier"
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Delivery Address / Building / Drop-off"
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    className="sm:col-span-2 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400">Select Payment Option</label>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {Object.values(payments)
                      .filter((p) => p.enabled)
                      .map((method) => (
                        <button
                          type="button"
                          key={method.id}
                          onClick={() => setSelectedPaymentMethod(method.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            selectedPaymentMethod === method.id
                              ? `${theme.badge} border-current`
                              : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                          }`}
                        >
                          <div className="text-xs font-semibold">{method.name}</div>
                        </button>
                      ))}
                  </div>

                  {payments[selectedPaymentMethod] && (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-xs text-zinc-300 space-y-1.5">
                      <p>{payments[selectedPaymentMethod].instructions}</p>
                      {payments[selectedPaymentMethod].handle && (
                        <p className="text-white font-mono">YAPPY Handle: {payments[selectedPaymentMethod].handle}</p>
                      )}
                      {payments[selectedPaymentMethod].accountNumber && (
                        <p className="text-white font-mono">
                          Account: {payments[selectedPaymentMethod].bankName} — {payments[selectedPaymentMethod].accountNumber}
                        </p>
                      )}
                      {payments[selectedPaymentMethod].merchantEmail && (
                        <p className="text-white font-mono">PayPal: {payments[selectedPaymentMethod].merchantEmail}</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div>
                    <span className="text-xs text-zinc-400 block">Total Due</span>
                    <span className="text-2xl font-serif text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    type="submit"
                    className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] ${theme.accent}`}
                  >
                    Complete Order
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {adminLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAdminLogin}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setAdminLoginModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-white font-serif text-xl">
              <Lock className={`w-5 h-5 ${theme.accentText}`} /> KINK Backend Access
            </div>
            <p className="text-xs text-zinc-400">Sign in to manage products, payment gateways, and page themes.</p>

            {loginError && <p className="text-xs text-red-400 bg-red-950/50 p-2.5 rounded-lg">{loginError}</p>}

            <input
              type="text"
              required
              placeholder="Username"
              value={loginUser}
              onChange={(e) => setLoginUser(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
            />
            <button type="submit" className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] ${theme.accent}`}>
              Authenticate
            </button>
          </form>
        </div>
      )}

      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg tracking-[0.25em] text-zinc-300">KINK</span>
            <span>© {new Date().getFullYear()} KINK Pleasure Boutique. Adults 18+ Only.</span>
          </div>
          <div className="flex gap-6">
            <button onClick={() => setActivePage('about')} className="hover:text-zinc-300">Discreet Shipping</button>
            <button onClick={() => setActivePage('contact')} className="hover:text-zinc-300">Concierge</button>
            <button onClick={() => setAdminLoginModal(true)} className="hover:text-zinc-300">Admin CMS</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product, theme, onSelect, onQuickAdd }) {
  return (
    <div className="group bg-zinc-900/60 border border-zinc-800/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all">
      <div>
        <div onClick={onSelect} className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-zinc-950">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full text-zinc-300 border border-zinc-800">
            {product.category}
          </span>
        </div>

        <div className="p-5 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 onClick={onSelect} className="font-serif text-lg text-white cursor-pointer hover:underline">
              {product.name}
            </h3>
            <span className={`font-semibold text-sm ${theme.accentText}`}>${product.price.toFixed(2)}</span>
          </div>
          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{product.description}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              style={{ backgroundColor: c.hex }}
              className="w-4 h-4 rounded-full border border-zinc-600"
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onSelect}
            className="px-3 py-2 rounded-full text-[11px] uppercase tracking-wider border border-zinc-700 text-zinc-300 hover:text-white"
          >
            Options
          </button>
          <button
            onClick={onQuickAdd}
            className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-wider ${theme.accent}`}
          >
            + Bag
          </button>
        </div>
      </div>
    </div>
  );
}

function PageBanner({ page, theme }) {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-zinc-800 h-56 sm:h-64 flex items-center px-6 sm:px-12">
      <img src={page.bannerImage} alt={page.title} className="absolute inset-0 w-full h-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
      <div className="relative z-10 max-w-2xl space-y-2">
        <span className={`text-[11px] uppercase tracking-[0.25em] ${theme.accentText}`}>KINK Sanctuary</span>
        <h1 className="text-3xl sm:text-4xl font-serif text-white">{page.title}</h1>
        <p className="text-sm text-zinc-300 leading-relaxed">{page.subtitle}</p>
      </div>
    </div>
  );
}
