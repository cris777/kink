import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag, User, Search, ShieldCheck, Lock, Settings, Plus, Trash2,
  Edit3, Check, X, CreditCard, Package, LogOut, Layout, Palette, ArrowRight,
  Menu, CheckCircle2, FileText, Mail, MapPin, Phone, Key, Download, Eye,
  Sparkles, UserPlus, LogIn, Printer, Award
} from 'lucide-react';

// --- SMOOTH SCROLL REVEAL COMPONENT ---
function RevealSection({ children, className = '', delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// --- INITIAL SAMPLE PRODUCTS (Including Curated Lingerie & Intimacy Collection from Unsplash) ---
const INITIAL_PRODUCTS = [
  {
    id: 'prod-lingerie-1',
    name: 'Nocturne Black Silk Set',
    category: 'Luxury Lingerie',
    price: 94.00,
    description: 'Delicate French-inspired floral Chantilly lace wireless bralette paired with high-cut matching briefs and rose-gold hardware adjusters.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Noir', hex: '#09090b' },
      { name: 'Bordeaux Rouge', hex: '#881337' },
      { name: 'Ivory Pearl', hex: '#f5f5f4' }
    ],
    image: 'https://images.unsplash.com/photo-1770610325567-fe87751f3fd3?q=80&w=1051&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    featured: true
  },
  {
    id: 'prod-lingerie-2',
    name: 'Pearl Sheer Mesh & Silk Set',
    category: 'Luxury Lingerie',
    price: 118.00,
    description: 'Sculpting Italian tulle bodysuit framed with 22-momme mulberry silk satin piping, open-back clasp, and adjustable satin straps.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Obsidian', hex: '#18181b' },
      { name: 'Crimson Velvet', hex: '#991b1b' }
    ],
    image: 'https://images.unsplash.com/photo-1561382706-ed59303dceda?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    featured: true
  },
  {
    id: 'prod-lingerie-3',
    name: 'Velour Strappy Harness & Garter Ensemble',
    category: 'Luxury Lingerie',
    price: 105.00,
    description: 'Elastic satin harness bra and matching suspender garter belt engineered for effortless layering or intimate evenings.',
    sizes: ['S/M', 'M/L', 'L/XL'],
    colors: [
      { name: 'Noir Gold', hex: '#1c1917' },
      { name: 'Plum Dusk', hex: '#581c87' }
    ],
    image: 'https://images.unsplash.com/photo-1579068310805-338fa88c42ff?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    featured: true
  },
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
    image: 'https://images.unsplash.com/photo-1705532301641-f0d542cd6c99?q=80&w=1493&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Nocturne Mulberry Silk Restraint Set',
    category: 'Sensory Play',
    price: 64.00,
    description: '22-momme 100% pure mulberry silk sash designed for gentle sensory exploration, blindfolding, or soft wrist binding without friction.',
    sizes: ['150 cm', '220 cm'],
    colors: [
      { name: 'Midnight Ink', hex: '#09090b' },
      { name: 'Crimson', hex: '#991b1b' }
    ],
    image: 'https://images.unsplash.com/photo-1732681172559-2039231f8178?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    featured: false
  },
  {
    id: 'prod-3',
    name: 'Black Erotic Massage Handcuffs',
    category: 'Elixirs & Oils',
    price: 46.00,
    description: 'Hand-poured organic shea butter, jojoba, and ylang-ylang wax that melts into a warm, skin-nourishing aromatic massage oil.',
    sizes: ['120 ml', '240 ml'],
    colors: [
      { name: 'Smoked Amber', hex: '#78350f' },
      { name: 'Alabaster', hex: '#e7e5e4' }
    ],
    image: 'https://images.unsplash.com/photo-1579068310805-338fa88c42ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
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
      title: 'Artful Intimacy & Couture Lingerie.',
      subtitle: 'Curated French lace lingerie, body-safe luxury objects, and botanical elixirs delivered in unmarked discreet packaging.',
      ctaText: 'Explore the Collection',
      bannerImage: 'https://images.unsplash.com/photo-1581794236300-acd130bf0035?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      announcement: 'COMPLIMENTARY UNMARKED EXPRESS DELIVERY ON ORDERS OVER $95'
    },
    products: {
      title: 'The Boutique & Lingerie Salon',
      subtitle: 'Sculptural lingerie, medical-grade silicone objects, and organic botanicals crafted for unhurried sensuality.',
      bannerImage: 'https://images.unsplash.com/photo-1579071072955-6304ab5da48b?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    about: {
      title: 'Pleasure as a Ritual of Self-Care',
      subtitle: 'Founded to replace clinical stigmas with couture design, body-safe transparency, and unhurried sensuality.',
      body: 'At KINK, every garment and object in our catalog is curated by intimacy educators and lingerie ateliers. We partner exclusively with makers using French Chantilly lace, 22-momme mulberry silk, phthalate-free medical silicone, and dermatologist-tested botanical formulations. Every parcel ships in plain matte-black packaging with zero external branding.',
      bannerImage: 'https://images.unsplash.com/photo-1602787197224-480c8fd77254?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    contact: {
      title: 'Private Concierge & Fitting Support',
      subtitle: 'Questions about lingerie sizing, materials, or discreet courier scheduling? Our specialists respond within 2 hours.',
      email: 'concierge@kinkboutique.com',
      phone: '+507 6000-8899',
      address: 'Casco Antiguo & Obarrio Private Showroom (By Appointment)',
      bannerImage: 'https://images.unsplash.com/flagged/photo-1578985355557-d6c2342fed0c?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    account: {
      title: 'Member & Profile',
      subtitle: 'Manage your private credentials, saved courier drop-off map location, and membership access tier.',
      bannerImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80'
    },
    transactions: {
      title: 'Orders, Invoices & Discreet Receipts',
      subtitle: 'Inspect itemized neutral-descriptor invoices and track live courier dispatch status.',
      bannerImage: 'https://images.unsplash.com/photo-1518489913881-199b7c7a081d?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    }
  }
};

// --- SAMPLE REGISTERED CLIENTS WITH ACCESS LEVELS ---
const INITIAL_CLIENTS = [
  {
    id: 'client-1',
    name: 'Sofia Mendoza',
    email: 'sofia@example.com',
    password: 'ClientPass123',
    phone: '+507 6234-9910',
    accessLevel: 'VIP Noir',
    location: {
      address: 'Paseo del Mar, Costa del Este, Panama City',
      city: 'Panama City, Panama',
      lat: 9.0087,
      lng: -79.4716
    },
    joinedDate: '2026-09-14'
  }
];

// --- SAMPLE INITIAL INVOICES / TRANSACTIONS ---
const INITIAL_TRANSACTIONS = [
  {
    id: 'INV-84920',
    clientId: 'client-1',
    date: '2026-11-22',
    customerName: 'Sofia Mendoza',
    customerEmail: 'sofia@example.com',
    customerPhone: '+507 6234-9910',
    deliveryAddress: 'Paseo del Mar, Costa del Este, Panama City',
    lineItems: [
      { name: 'Nocturne Chantilly Lace Bralette & Thong Set', variant: 'Midnight Noir / M', qty: 1, unitPrice: 94.00 }
    ],
    subtotal: 94.00,
    shippingFee: 0.00,
    total: 94.00,
    method: 'YAPPY (Banco General)',
    descriptor: 'KINK WELLNESS STUDIO',
    status: 'Delivered (Discreet)'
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
  // Persistent Store Data
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('kink_products_v2');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('kink_payments_v2');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });
  const [cms, setCms] = useState(() => {
    const saved = localStorage.getItem('kink_cms_v2');
    return saved ? JSON.parse(saved) : INITIAL_CMS;
  });
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('kink_clients_v2');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('kink_tx_v2');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  useEffect(() => localStorage.setItem('kink_products_v2', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('kink_payments_v2', JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem('kink_cms_v2', JSON.stringify(cms)), [cms]);
  useEffect(() => localStorage.setItem('kink_clients_v2', JSON.stringify(clients)), [clients]);
  useEffect(() => localStorage.setItem('kink_tx_v2', JSON.stringify(transactions)), [transactions]);

  // Client Auth State
  const [currentClientId, setCurrentClientId] = useState(() => localStorage.getItem('kink_active_client_v2') || null);
  const currentClient = clients.find((c) => c.id === currentClientId) || null;

  useEffect(() => {
    if (currentClientId) {
      localStorage.setItem('kink_active_client_v2', currentClientId);
    } else {
      localStorage.removeItem('kink_active_client_v2');
    }
  }, [currentClientId]);

  // Navigation & Modals
  const [activePage, setActivePage] = useState('landingpage');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Client Signup / Login Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authError, setAuthError] = useState('');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: 'Obarrio, Calle 50, Panama City',
    lat: 8.9833,
    lng: -79.5167
  });

  // Profile Edit & Password Change State
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    lat: 8.9833,
    lng: -79.5167
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [profileFeedback, setProfileFeedback] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState('');

  // Invoice Modal State
  const [activeInvoice, setActiveInvoice] = useState(null);

  // Sync profile form when client logs in
  useEffect(() => {
    if (currentClient) {
      setProfileForm({
        name: currentClient.name,
        email: currentClient.email,
        phone: currentClient.phone,
        address: currentClient.location?.address || '',
        lat: currentClient.location?.lat || 8.9833,
        lng: currentClient.location?.lng || -79.5167
      });
    }
  }, [currentClientId]);

  // Cart & Checkout State
  const [cart, setCart] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('yappy');
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  });
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Prefill checkout if logged in
  useEffect(() => {
    if (currentClient && checkoutOpen) {
      setCheckoutForm({
        fullName: currentClient.name,
        email: currentClient.email,
        phone: currentClient.phone,
        address: currentClient.location?.address || ''
      });
    }
  }, [checkoutOpen, currentClient]);

  // Admin Auth & Dashboard State
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoginModal, setAdminLoginModal] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'payments' | 'cms' | 'clients'
  const [cmsSelectedPage, setCmsSelectedPage] = useState('landingpage');

  // Product Editor State
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Luxury Lingerie',
    price: '',
    description: '',
    sizesText: 'XS, S, M, L',
    colorsText: 'Midnight Noir:#09090b, Bordeaux Rouge:#881337',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
  });

  const theme = THEMES[cms.theme] || THEMES['noir-crimson'];

  // Smooth Page Navigation Handler
  const navigateTo = (pageId) => {
    // Protect account and transactions from unauthenticated visitors
    if ((pageId === 'account' || pageId === 'transactions') && !currentClient) {
      setAuthMode('login');
      setAuthError('Please sign in or create a private member account to access your sanctuary and invoices.');
      setAuthModalOpen(true);
      setMobileMenuOpen(false);
      return;
    }
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Client Signup / Login Handler
  const handleClientAuth = (e) => {
    e.preventDefault();
    setAuthError('');

    if (authMode === 'login') {
      const found = clients.find(
        (c) => c.email.toLowerCase() === authForm.email.trim().toLowerCase() && c.password === authForm.password
      );
      if (!found) {
        setAuthError('Invalid email or password. Try demo: sofia@example.com / ClientPass123');
        return;
      }
      setCurrentClientId(found.id);
      setAuthModalOpen(false);
      setActivePage('account');
    } else {
      if (clients.some((c) => c.email.toLowerCase() === authForm.email.trim().toLowerCase())) {
        setAuthError('An account with this email already exists. Please sign in.');
        return;
      }
      const newClient = {
        id: `client-${Date.now()}`,
        name: authForm.name.trim(),
        email: authForm.email.trim(),
        password: authForm.password,
        phone: authForm.phone.trim(),
        accessLevel: 'Member Privé',
        location: {
          address: authForm.address.trim() || 'Panama City, Panama',
          city: 'Panama City',
          lat: Number(authForm.lat) || 8.9833,
          lng: Number(authForm.lng) || -79.5167
        },
        joinedDate: new Date().toISOString().split('T')[0]
      };
      setClients([newClient, ...clients]);
      setCurrentClientId(newClient.id);
      setAuthModalOpen(false);
      setActivePage('account');
    }
  };

  // Update Client Profile & Map Coordinates
  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!currentClient) return;
    setClients((prev) =>
      prev.map((c) =>
        c.id === currentClient.id
          ? {
              ...c,
              name: profileForm.name,
              email: profileForm.email,
              phone: profileForm.phone,
              location: {
                ...c.location,
                address: profileForm.address,
                lat: parseFloat(profileForm.lat) || 8.9833,
                lng: parseFloat(profileForm.lng) || -79.5167
              }
            }
          : c
      )
    );
    setProfileFeedback('Profile details and map drop-off coordinates updated.');
    setTimeout(() => setProfileFeedback(''), 3500);
  };

  // Change Client Password
  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!currentClient) return;
    if (passwordForm.currentPassword !== currentClient.password) {
      setPasswordFeedback('Error: Current password is incorrect.');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordFeedback('Error: New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordFeedback('Error: New password confirmation does not match.');
      return;
    }
    setClients((prev) =>
      prev.map((c) => (c.id === currentClient.id ? { ...c, password: passwordForm.newPassword } : c))
    );
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPasswordFeedback('Success: Your account password has been updated.');
    setTimeout(() => setPasswordFeedback(''), 4000);
  };

  // Detect Browser Geolocation for Client Map
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setProfileFeedback('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setProfileForm((prev) => ({
          ...prev,
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5))
        }));
        setProfileFeedback('GPS pin captured! Click "Save Profile & Map Pin" to confirm.');
      },
      () => {
        setProfileFeedback('Unable to retrieve GPS location. You can enter coordinates manually.');
      }
    );
  };

  // Product Quick View & Cart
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

  // Complete Order & Generate Itemized Invoice on Client's Account
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const invoiceId = `INV-${Math.floor(10000 + Math.random() * 90000)}`;
    const newInvoice = {
      id: invoiceId,
      clientId: currentClient ? currentClient.id : 'guest',
      date: new Date().toISOString().split('T')[0],
      customerName: checkoutForm.fullName || currentClient?.name || 'Private Client',
      customerEmail: checkoutForm.email || currentClient?.email || 'private@kinkboutique.com',
      customerPhone: checkoutForm.phone || currentClient?.phone || '',
      deliveryAddress: checkoutForm.address || currentClient?.location?.address || '',
      lineItems: cart.map((c) => ({
        name: c.product.name,
        variant: `${c.color} / ${c.size}`,
        qty: c.qty,
        unitPrice: c.product.price
      })),
      subtotal: cartSubtotal,
      shippingFee: codExtra,
      total: cartTotal,
      method: payments[selectedPaymentMethod]?.name || selectedPaymentMethod,
      descriptor: payments.creditCard?.statementDescriptor || 'KINK WELLNESS STUDIO',
      status: selectedPaymentMethod === 'cod' ? 'Scheduled for Courier' : 'Paid & Discreet Packing'
    };
    setTransactions([newInvoice, ...transactions]);
    setOrderSuccess(newInvoice);
    setCart([]);
  };

  // Admin Authentication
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
      category: 'Luxury Lingerie',
      price: '',
      description: '',
      sizesText: 'XS, S, M, L',
      colorsText: 'Midnight Noir:#09090b, Bordeaux Rouge:#881337',
      image: 'https://images.unsplash.com/photo-1770610325567-fe87751f3fd3?q=80&w=1051&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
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

  // Update Client Access Level from Admin Backend
  const updateClientAccessLevel = (clientId, newLevel) => {
    setClients((prev) => prev.map((c) => (c.id === clientId ? { ...c, accessLevel: newLevel } : c)));
  };

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const filteredProducts = products.filter((p) => {
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesQuery =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  // Navigation Items: Account and Transactions ONLY visible when a registered client is signed in
  const navItems = [
    { id: 'landingpage', label: 'Home' },
    { id: 'products', label: 'Boutique' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Concierge' },
    ...(currentClient
      ? [
          { id: 'account', label: 'Account' },
          { id: 'transactions', label: 'Transactions' }
        ]
      : [])
  ];

  // Filter Invoices belonging to the logged-in client
  const clientInvoices = currentClient
    ? transactions.filter((tx) => tx.clientId === currentClient.id || tx.customerEmail === currentClient.email)
    : [];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-rose-800 selection:text-white flex flex-col scroll-smooth">
      {/* Top Discreet Announcement Bar */}
      <div className="bg-zinc-900 border-b border-zinc-800/80 py-2 px-4 text-center text-[11px] tracking-[0.2em] uppercase text-zinc-300 flex items-center justify-center gap-2">
        <ShieldCheck className={`w-3.5 h-3.5 ${theme.accentText}`} />
        <span>{cms.pages.landingpage.announcement}</span>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => navigateTo('landingpage')}
            className="flex items-center gap-3 text-left group"
          >
            <span className="text-2xl sm:text-3xl font-serif tracking-[0.3em] font-semibold text-white">
              KINK
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] text-zinc-400 border-l border-zinc-700 pl-3">
              Lingerie &amp; Pleasure
            </span>
          </button>

          {/* Desktop Nav Links (Account & Transactions appear ONLY for logged-in clients) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`text-xs uppercase tracking-[0.18em] transition-all py-1 ${
                  activePage === item.id
                    ? `${theme.accentText} font-semibold border-b border-current`
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {isAdmin ? (
              <button
                onClick={() => navigateTo('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider border ${theme.badge}`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">CMS Admin</span>
              </button>
            ) : (
              <button
                onClick={() => setAdminLoginModal(true)}
                title="Admin CMS Login"
                className="p-2 text-zinc-500 hover:text-zinc-200 transition-colors"
              >
                <Lock className="w-4 h-4" />
              </button>
            )}

            {/* Client Account Pill or Sign In / Sign Up Trigger */}
            {currentClient ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('account')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-200 transition-all"
                >
                  <User className={`w-3.5 h-3.5 ${theme.accentText}`} />
                  <span className="hidden sm:inline max-w-[110px] truncate">{currentClient.name}</span>
                  <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded-full border ${theme.badge}`}>
                    {currentClient.accessLevel}
                  </span>
                </button>
                <button
                  onClick={() => {
                    setCurrentClientId(null);
                    if (activePage === 'account' || activePage === 'transactions') {
                      setActivePage('landingpage');
                    }
                  }}
                  title="Sign Out"
                  className="p-2 text-zinc-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                  setAuthModalOpen(true);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all ${theme.accent}`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In / Join</span>
              </button>
            )}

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

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-900 border-b border-zinc-800 px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left py-2 text-xs uppercase tracking-[0.2em] ${
                  activePage === item.id ? theme.accentText : 'text-zinc-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            {!currentClient && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthMode('signup');
                  setAuthModalOpen(true);
                }}
                className={`block w-full text-left py-2 text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}
              >
                Create Member Account →
              </button>
            )}
          </div>
        )}
      </header>

      {/* ==================== MAIN PAGE ROUTER WITH SCROLL ANIMATIONS ==================== */}
      <main className="flex-1">
        {/* 1. LANDING PAGE */}
        {activePage === 'landingpage' && (
          <div>
            <RevealSection>
              {cms.layoutStyle === 'full-bleed' ? (
                <section className="relative h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden">
                  <img
                    src={cms.pages.landingpage.bannerImage}
                    alt="KINK Couture Lingerie"
                    className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                  <div className="relative z-10 max-w-3xl space-y-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.25em] border ${theme.badge}`}>
                      Couture Lingerie &amp; Sensual Wellness
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-serif tracking-tight text-white leading-tight">
                      {cms.pages.landingpage.title}
                    </h1>
                    <p className="text-zinc-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                      {cms.pages.landingpage.subtitle}
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-4">
                      <button
                        onClick={() => navigateTo('products')}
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
                        100% Discreet Billing &amp; Unmarked Parcels
                      </span>
                      <h1 className="text-4xl sm:text-6xl font-serif tracking-tight text-white leading-[1.1]">
                        {cms.pages.landingpage.title}
                      </h1>
                      <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
                        {cms.pages.landingpage.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-4 pt-2">
                        <button
                          onClick={() => navigateTo('products')}
                          className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${theme.accent}`}
                        >
                          {cms.pages.landingpage.ctaText}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        {!currentClient && (
                          <button
                            onClick={() => {
                              setAuthMode('signup');
                              setAuthModalOpen(true);
                            }}
                            className="px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] border border-zinc-700 hover:border-zinc-400 text-zinc-200 transition-colors"
                          >
                            Join Member Club
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="lg:col-span-6">
                      <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl aspect-[4/3] group">
                        <img
                          src={cms.pages.landingpage.bannerImage}
                          alt="KINK Couture Lingerie"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </RevealSection>

            {/* Discretion Pillars */}
            <RevealSection delay={100}>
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
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-white">French Lace &amp; Silk</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Ethically crafted Chantilly lace lingerie, 22-momme silk, and medical-grade silicone.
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
            </RevealSection>

            {/* Lingerie & Signature Curation */}
            <RevealSection delay={150}>
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex items-end justify-between mb-10">
                  <div>
                    <span className={`text-xs uppercase tracking-[0.25em] ${theme.accentText}`}>Couture &amp; Intimacy</span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-white mt-1">Lingerie &amp; Signature Pieces</h2>
                  </div>
                  <button
                    onClick={() => navigateTo('products')}
                    className="text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-white flex items-center gap-1"
                  >
                    View All <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.slice(0, 3).map((product, idx) => (
                    <RevealSection key={product.id} delay={idx * 100}>
                      <ProductCard
                        product={product}
                        theme={theme}
                        onSelect={() => openProductDetail(product)}
                        onQuickAdd={() => addToCart(product)}
                      />
                    </RevealSection>
                  ))}
                </div>
              </section>
            </RevealSection>
          </div>
        )}

        {/* 2. PRODUCTS / BOUTIQUE PAGE */}
        {activePage === 'products' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <RevealSection>
              <PageBanner page={cms.pages.products} theme={theme} />
            </RevealSection>

            <RevealSection delay={100}>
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
                    placeholder="Search lingerie, elixirs..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                  />
                </div>
              </div>
            </RevealSection>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, idx) => (
                <RevealSection key={product.id} delay={(idx % 3) * 100}>
                  <ProductCard
                    product={product}
                    theme={theme}
                    onSelect={() => openProductDetail(product)}
                    onQuickAdd={() => addToCart(product)}
                  />
                </RevealSection>
              ))}
            </div>
          </div>
        )}

        {/* 3. ABOUT PAGE */}
        {activePage === 'about' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <RevealSection>
              <PageBanner page={cms.pages.about} theme={theme} />
            </RevealSection>
            <RevealSection delay={120}>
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
                    <span className={`text-2xl font-serif ${theme.accentText}`}>22-Momme</span>
                    <p className="text-xs uppercase tracking-wider text-zinc-400 mt-1">Pure Mulberry Silk &amp; Lace</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        )}

        {/* 4. CONTACT / CONCIERGE PAGE */}
        {activePage === 'contact' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            <RevealSection>
              <PageBanner page={cms.pages.contact} theme={theme} />
            </RevealSection>
            <RevealSection delay={120}>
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
                    placeholder="How can our fitting specialists assist you?"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                  />
                  <button type="submit" className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] ${theme.accent}`}>
                    Send Encrypted Inquiry
                  </button>
                </form>
              </div>
            </RevealSection>
          </div>
        )}

        {/* 5. ACCOUNT PAGE (PROTECTED — REGISTERED CLIENTS ONLY) */}
        {activePage === 'account' && currentClient && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <RevealSection>
              <PageBanner page={cms.pages.account} theme={theme} />
            </RevealSection>

            {/* Access Level Status Bar */}
            <RevealSection delay={80}>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Award className={`w-6 h-6 ${theme.accentText}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg font-serif text-white">{currentClient.name}</h2>
                      <span className={`text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
                        Access Tier: {currentClient.accessLevel}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Member since {currentClient.joinedDate} • {clientInvoices.length} Invoices on File
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('transactions')}
                  className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider ${theme.accent}`}
                >
                  View My Invoices ({clientInvoices.length})
                </button>
              </div>
            </RevealSection>

            <div className="grid lg:grid-cols-12 gap-8">
              {/* Personal Info & Map Location Editor */}
              <RevealSection delay={140} className="lg:col-span-7">
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif text-white">Profile &amp; Discreet Map Location</h3>
                    <button
                      type="button"
                      onClick={handleDetectLocation}
                      className="text-xs uppercase tracking-wider text-zinc-300 hover:text-white underline flex items-center gap-1"
                    >
                      <MapPin className="w-3.5 h-3.5" /> Use Current GPS
                    </button>
                  </div>

                  {profileFeedback && (
                    <p className="text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-800/50 p-3 rounded-lg">
                      {profileFeedback}
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Full Name / Alias</label>
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Delivery Address</label>
                      <input
                        type="text"
                        required
                        value={profileForm.address}
                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Latitude</label>
                      <input
                        type="number"
                        step="any"
                        value={profileForm.lat}
                        onChange={(e) => setProfileForm({ ...profileForm, lat: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Longitude</label>
                      <input
                        type="number"
                        step="any"
                        value={profileForm.lng}
                        onChange={(e) => setProfileForm({ ...profileForm, lng: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Interactive Embedded OpenStreetMap Preview */}
                  <div className="rounded-xl overflow-hidden border border-zinc-800 h-52 bg-zinc-950 relative">
                    <iframe
                      title="Discreet Courier Drop-Off Map"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                        Number(profileForm.lng) - 0.015
                      }%2C${Number(profileForm.lat) - 0.01}%2C${
                        Number(profileForm.lng) + 0.015
                      }%2C${Number(profileForm.lat) + 0.01}&layer=mapnik&marker=${profileForm.lat}%2C${profileForm.lng}`}
                      className="filter invert-[90%] hue-rotate-180 contrast-90"
                    />
                    <div className="absolute bottom-2 left-2 bg-zinc-950/90 border border-zinc-800 px-3 py-1 rounded-full text-[11px] text-zinc-300">
                      Courier Pin: {profileForm.lat}, {profileForm.lng}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] ${theme.accent}`}
                  >
                    Save Profile &amp; Map Pin
                  </button>
                </form>
              </RevealSection>

              {/* Password Change Card */}
              <RevealSection delay={200} className="lg:col-span-5">
                <form
                  onSubmit={handleChangePassword}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5 h-fit"
                >
                  <div className="flex items-center gap-2 text-white font-serif text-xl">
                    <Key className={`w-5 h-5 ${theme.accentText}`} />
                    <h3>Change Account Password</h3>
                  </div>
                  <p className="text-xs text-zinc-400">
                    Update your private member password anytime to protect your order history and saved addresses.
                  </p>

                  {passwordFeedback && (
                    <p
                      className={`text-xs p-3 rounded-lg border ${
                        passwordFeedback.startsWith('Error')
                          ? 'text-red-300 bg-red-950/60 border-red-800/50'
                          : 'text-emerald-300 bg-emerald-950/60 border-emerald-800/50'
                      }`}
                    >
                      {passwordFeedback}
                    </p>
                  )}

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">New Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 rounded-lg text-xs uppercase tracking-[0.2em] ${theme.accent}`}
                  >
                    Update Password
                  </button>
                </form>
              </RevealSection>
            </div>
          </div>
        )}

        {/* 6. TRANSACTIONS & INVOICES PAGE (PROTECTED — REGISTERED CLIENTS ONLY) */}
        {activePage === 'transactions' && currentClient && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <RevealSection>
              <PageBanner page={cms.pages.transactions} theme={theme} />
            </RevealSection>

            <RevealSection delay={100}>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-serif text-white">Itemized Client Invoices</h2>
                    <p className="text-xs text-zinc-400">
                      Every order automatically generates a discreet electronic invoice linked to {currentClient.email}.
                    </p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border ${theme.badge}`}>
                    {clientInvoices.length} Total Invoices
                  </span>
                </div>

                {clientInvoices.length === 0 ? (
                  <div className="p-12 text-center space-y-3">
                    <p className="text-sm text-zinc-400">You have not placed any orders yet.</p>
                    <button
                      onClick={() => navigateTo('products')}
                      className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-wider ${theme.accent}`}
                    >
                      Explore Boutique
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-zinc-950 border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                        <tr>
                          <th className="py-4 px-6">Invoice #</th>
                          <th className="py-4 px-6">Date</th>
                          <th className="py-4 px-6">Items</th>
                          <th className="py-4 px-6">Payment Method</th>
                          <th className="py-4 px-6">Total</th>
                          <th className="py-4 px-6">Status</th>
                          <th className="py-4 px-6 text-right">Invoice</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/80">
                        {clientInvoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-zinc-800/30">
                            <td className="py-4 px-6 font-mono text-xs text-white">{inv.id}</td>
                            <td className="py-4 px-6 text-zinc-400">{inv.date}</td>
                            <td className="py-4 px-6 text-zinc-200 max-w-xs">
                              {inv.lineItems.map((li) => `${li.name} (${li.variant}) x${li.qty}`).join(', ')}
                            </td>
                            <td className="py-4 px-6 text-zinc-300">{inv.method}</td>
                            <td className="py-4 px-6 font-semibold text-white">${Number(inv.total).toFixed(2)}</td>
                            <td className="py-4 px-6">
                              <span className={`px-2.5 py-1 rounded-full text-[11px] border ${theme.badge}`}>
                                {inv.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <button
                                onClick={() => setActiveInvoice(inv)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-white"
                              >
                                <FileText className="w-3.5 h-3.5" /> View Invoice
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </RevealSection>
          </div>
        )}

        {/* ==================== 7. ADMIN CMS & CLIENT ACCESS BACKEND ==================== */}
        {activePage === 'admin' && isAdmin && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
              <div>
                <span className={`text-xs uppercase tracking-[0.25em] ${theme.accentText}`}>
                  Authenticated as Kinky-admin
                </span>
                <h1 className="text-3xl font-serif text-white mt-1">KINK Store, Clients &amp; Visual CMS</h1>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigateTo('landingpage')}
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

            {/* Admin Tabs */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setAdminTab('products')}
                className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 ${
                  adminTab === 'products' ? theme.accent : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                <Package className="w-4 h-4" /> Products ({products.length})
              </button>
              <button
                onClick={() => setAdminTab('clients')}
                className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 ${
                  adminTab === 'clients' ? theme.accent : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                <User className="w-4 h-4" /> Clients &amp; Access Levels ({clients.length})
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

            {/* TAB A: PRODUCTS */}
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
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Sizes</label>
                    <input
                      type="text"
                      value={newProductForm.sizesText}
                      onChange={(e) => setNewProductForm({ ...newProductForm, sizesText: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Colors (Name:#Hex)</label>
                    <input
                      type="text"
                      value={newProductForm.colorsText}
                      onChange={(e) => setNewProductForm({ ...newProductForm, colorsText: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Unsplash Photo URL</label>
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
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          onClick={() => startEditProduct(prod)}
                          className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setProducts(products.filter((p) => p.id !== prod.id))}
                          className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900/60 text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB B: CLIENTS & ACCESS LEVELS BACKEND */}
            {adminTab === 'clients' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-zinc-800">
                  <h2 className="text-lg font-serif text-white">Registered Clients &amp; Access Tiers</h2>
                  <p className="text-xs text-zinc-400">
                    Manage member access levels (Member Privé, VIP Noir, Velvet Ambassador) and inspect client profiles.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-950 border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                      <tr>
                        <th className="py-4 px-6">Client</th>
                        <th className="py-4 px-6">Contact</th>
                        <th className="py-4 px-6">Map Drop-Off</th>
                        <th className="py-4 px-6">Access Level</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/80">
                      {clients.map((cl) => (
                        <tr key={cl.id} className="hover:bg-zinc-800/30">
                          <td className="py-4 px-6">
                            <div className="font-medium text-white">{cl.name}</div>
                            <div className="text-xs text-zinc-500">Joined {cl.joinedDate}</div>
                          </td>
                          <td className="py-4 px-6 text-xs text-zinc-300">
                            <div>{cl.email}</div>
                            <div className="text-zinc-400">{cl.phone}</div>
                          </td>
                          <td className="py-4 px-6 text-xs text-zinc-400">
                            <div>{cl.location?.address}</div>
                            <div className="font-mono text-[11px]">
                              ({cl.location?.lat}, {cl.location?.lng})
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <select
                              value={cl.accessLevel}
                              onChange={(e) => updateClientAccessLevel(cl.id, e.target.value)}
                              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white"
                            >
                              <option value="Member Privé">Member Privé</option>
                              <option value="VIP Noir">VIP Noir</option>
                              <option value="Velvet Ambassador">Velvet Ambassador</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB C: PAYMENT GATEWAYS */}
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
                        <label className="block text-xs text-zinc-400 mb-1">YAPPY Handle</label>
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
                        <label className="block text-xs text-zinc-400 mb-1">PayPal Email</label>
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

                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Customer Instructions</label>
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

            {/* TAB D: VISUAL PAGE CMS */}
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
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ==================== SIGNUP / LOGIN MODAL FOR REGISTERED CLIENTS ==================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 sm:p-8 relative my-8">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-2 bg-zinc-950 p-1 rounded-xl border border-zinc-800 mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                className={`flex-1 py-2 rounded-lg text-xs uppercase tracking-wider transition-all ${
                  authMode === 'login' ? theme.accent : 'text-zinc-400'
                }`}
              >
                Member Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError('');
                }}
                className={`flex-1 py-2 rounded-lg text-xs uppercase tracking-wider transition-all ${
                  authMode === 'signup' ? theme.accent : 'text-zinc-400'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleClientAuth} className="space-y-4">
              <div>
                <h2 className="text-2xl font-serif text-white">
                  {authMode === 'login' ? 'Welcome Back to KINK' : 'Join the Private Sanctuary'}
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  {authMode === 'login'
                    ? 'Sign in to unlock your Account profile, saved map drop-off, and itemized Invoices.'
                    : 'Register to access member-only tiers, saved map delivery pins, and instant order invoices.'}
                </p>
              </div>

              {authError && (
                <p className="text-xs text-red-300 bg-red-950/60 border border-red-800/50 p-3 rounded-lg">{authError}</p>
              )}

              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Full Name or Preferred Alias</label>
                  <input
                    type="text"
                    required
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    placeholder="Camila Vance"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  placeholder="sofia@example.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                />
              </div>

              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Phone / WhatsApp (For Discreet Courier)</label>
                    <input
                      type="tel"
                      required
                      value={authForm.phone}
                      onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                      placeholder="+507 6000-0000"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Default Delivery Location</label>
                    <input
                      type="text"
                      required
                      value={authForm.address}
                      onChange={(e) => setAuthForm({ ...authForm, address: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                </>
              )}

              {authMode === 'login' && (
                <p className="text-[11px] text-zinc-500">
                  Demo Client Account: <span className="text-zinc-300 font-mono">sofia@example.com</span> /{' '}
                  <span className="text-zinc-300 font-mono">ClientPass123</span>
                </p>
              )}

              <button
                type="submit"
                className={`w-full py-3.5 rounded-full text-xs uppercase tracking-[0.2em] ${theme.accent}`}
              >
                {authMode === 'login' ? 'Sign In to Sanctuary' : 'Create Private Account'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== ITEMIZED ELECTRONIC INVOICE MODAL ==================== */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 sm:p-10 relative my-8 shadow-2xl">
            <button
              onClick={() => setActiveInvoice(null)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
              <div>
                <span className="text-2xl font-serif tracking-[0.3em] text-white">KINK</span>
                <p className="text-[11px] uppercase tracking-widest text-zinc-400 mt-1">
                  Discreet Electronic Receipt &amp; Tax Invoice
                </p>
              </div>
              <div className="sm:text-right">
                <div className={`font-mono text-sm font-semibold ${theme.accentText}`}>{activeInvoice.id}</div>
                <div className="text-xs text-zinc-400">Issued: {activeInvoice.date}</div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 py-6 border-b border-zinc-800 text-xs">
              <div className="space-y-1">
                <span className="uppercase tracking-wider text-zinc-500 block">Billed &amp; Dispatched To</span>
                <p className="text-sm font-semibold text-white">{activeInvoice.customerName}</p>
                <p className="text-zinc-400">{activeInvoice.customerEmail}</p>
                {activeInvoice.customerPhone && <p className="text-zinc-400">{activeInvoice.customerPhone}</p>}
                <p className="text-zinc-400">{activeInvoice.deliveryAddress}</p>
              </div>
              <div className="space-y-1 sm:text-right">
                <span className="uppercase tracking-wider text-zinc-500 block">Payment &amp; Discretion Info</span>
                <p className="text-zinc-200 font-medium">{activeInvoice.method}</p>
                <p className="text-zinc-400">
                  Statement Descriptor: <span className="font-mono text-zinc-200">{activeInvoice.descriptor}</span>
                </p>
                <p className="text-emerald-400 font-medium pt-1">{activeInvoice.status}</p>
              </div>
            </div>

            <div className="py-6">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-800 text-zinc-400 uppercase tracking-wider">
                  <tr>
                    <th className="pb-3">Item Description</th>
                    <th className="pb-3 text-center">Qty</th>
                    <th className="pb-3 text-right">Unit</th>
                    <th className="pb-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {activeInvoice.lineItems.map((item, i) => (
                    <tr key={i}>
                      <td className="py-3.5 pr-4">
                        <div className="text-white font-medium">{item.name}</div>
                        <div className="text-zinc-500">{item.variant}</div>
                      </td>
                      <td className="py-3.5 text-center text-zinc-300">{item.qty}</td>
                      <td className="py-3.5 text-right text-zinc-300">${Number(item.unitPrice).toFixed(2)}</td>
                      <td className="py-3.5 text-right text-white font-medium">
                        ${(Number(item.unitPrice) * item.qty).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-zinc-800 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>${Number(activeInvoice.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Discreet Courier / COD Fee</span>
                <span>${Number(activeInvoice.shippingFee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-serif text-white pt-2 border-t border-zinc-800">
                <span>Total Paid</span>
                <span>${Number(activeInvoice.total).toFixed(2)} USD</span>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider border border-zinc-700 text-zinc-200 hover:text-white flex items-center gap-2"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
              <button
                onClick={() => setActiveInvoice(null)}
                className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-wider ${theme.accent}`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PRODUCT DETAIL & VARIANT MODAL ==================== */}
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

      {/* ==================== SLIDE-OUT DISCREET SHOPPING BAG ==================== */}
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

      {/* ==================== MULTI-GATEWAY CHECKOUT MODAL ==================== */}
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
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className={`w-14 h-14 mx-auto ${theme.accentText}`} />
                <h2 className="text-2xl font-serif text-white">Order &amp; Invoice Generated</h2>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Invoice <strong className="text-white font-mono">{orderSuccess.id}</strong> has been created and saved to{' '}
                  {currentClient ? 'your member Transactions vault' : 'our discreet dispatch ledger'}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      const inv = orderSuccess;
                      setCheckoutOpen(false);
                      setActiveInvoice(inv);
                    }}
                    className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest ${theme.accent}`}
                  >
                    Open Invoice ({orderSuccess.id})
                  </button>
                  {currentClient && (
                    <button
                      onClick={() => {
                        setCheckoutOpen(false);
                        navigateTo('transactions');
                      }}
                      className="px-6 py-3 rounded-full text-xs uppercase tracking-widest border border-zinc-700 text-zinc-200"
                    >
                      Go to My Transactions
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-white">Discreet Checkout</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    {currentClient
                      ? `Signed in as ${currentClient.name} — Invoice will auto-attach to your account.`
                      : 'Tip: Sign in or create an account to save invoices directly to your member profile.'}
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
                    type="email"
                    required
                    placeholder="Email for Electronic Invoice"
                    value={checkoutForm.email}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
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
                    placeholder="Delivery Address / Drop-off"
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white"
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
                    Complete Order &amp; Generate Invoice
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ==================== ADMIN LOGIN MODAL ==================== */}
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
            <p className="text-xs text-zinc-400">Sign in to manage products, client access tiers, payments, and CMS.</p>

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

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg tracking-[0.25em] text-zinc-300">KINK</span>
            <span>© {new Date().getFullYear()} KINK Couture Lingerie &amp; Pleasure Boutique. Adults 18+ Only.</span>
          </div>
          <div className="flex gap-6">
            <button onClick={() => navigateTo('about')} className="hover:text-zinc-300">Discreet Shipping</button>
            <button onClick={() => navigateTo('contact')} className="hover:text-zinc-300">Concierge</button>
            <button onClick={() => setAdminLoginModal(true)} className="hover:text-zinc-300">Admin CMS</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Reusable Product Card Component
function ProductCard({ product, theme, onSelect, onQuickAdd }) {
  return (
    <div className="group bg-zinc-900/60 border border-zinc-800/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300">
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

// Reusable Page Banner Component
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
