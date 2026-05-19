import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Menu,
  X,
  Leaf,
  Droplets,
  Sun,
  Award,
  ShieldCheck,
  ThumbsUp,
  ChevronRight,
  CheckCircle2,
  Circle,
  Sprout,
  Wind,
  Scissors,
  Bug,
  Calendar,
  ArrowRight,
  Plus,
} from 'lucide-react';

// --- MOCK DATA ---

const MOCK_TIPS = [
  {
    id: 1,
    category: 'Watering',
    title: 'How Often Should I Water My Lawn?',
    preview:
      'Deep and infrequent is the secret to strong roots. Stop sprinkling every day.',
    icon: Droplets,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    category: 'Fertilizer',
    title: 'Beginner Fertilizer Schedule',
    preview:
      "Don't burn your grass. Learn the simple 4-holiday rule for feeding your lawn.",
    icon: Sprout,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 3,
    category: 'Mowing',
    title: 'How to Get Lawn Stripes',
    preview:
      "The neighbor-envy special. It's easier than you think to get that major league look.",
    icon: Scissors,
    color: 'bg-stone-200 text-stone-700',
  },
  {
    id: 4,
    category: 'Weed Control',
    title: 'Common Weeds and How to Fight Them',
    preview: 'Evicting the unwanted guests without killing your good grass.',
    icon: Bug,
    color: 'bg-red-100 text-red-600',
  },
  {
    id: 5,
    category: 'Grass Types',
    title: 'Bermuda vs. St. Augustine Care',
    preview: 'Know your turf. What works for one will destroy the other.',
    icon: Leaf,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 6,
    category: 'Seasonal',
    title: 'Fall Prep for Spring Green',
    preview:
      'The work you do in October determines how good you look in April.',
    icon: Calendar,
    color: 'bg-orange-100 text-orange-600',
  },
];

const MOCK_PRODUCTS = [
  {
    id: 101,
    name: 'Ripley Lawn Care Hat',
    price: 25.0,
    imageColor: 'bg-stone-800',
    type: 'Apparel',
  },
  {
    id: 102,
    name: '"Mow Better" T-Shirt',
    price: 30.0,
    imageColor: 'bg-green-700',
    type: 'Apparel',
  },
  {
    id: 103,
    name: 'Lawn Dad Hoodie',
    price: 55.0,
    imageColor: 'bg-slate-300',
    type: 'Apparel',
  },
  {
    id: 104,
    name: 'Ripley Yard Flag',
    price: 20.0,
    imageColor: 'bg-green-900',
    type: 'Accessories',
  },
  {
    id: 105,
    name: 'Sticker Pack',
    price: 10.0,
    imageColor: 'bg-amber-100',
    type: 'Accessories',
  },
  {
    id: 106,
    name: 'Premium Soil Tester',
    price: 45.0,
    imageColor: 'bg-stone-400',
    type: 'Gear',
  },
];

const MOCK_SERVICES = [
  {
    id: 201,
    title: 'Basic Yard Cleanup',
    desc: 'One-time service to get your yard back to baseline. Mowing, edging, and blowing.',
    price: 'From $99',
  },
  {
    id: 202,
    title: 'Fertilizer Plan',
    desc: 'Custom-blended nutrients applied at the perfect time for your specific grass type.',
    price: '$49 / mo',
  },
  {
    id: 203,
    title: 'Weed Control Plan',
    desc: 'Pre-emergent and targeted post-emergent treatments to keep the invaders out.',
    price: '$59 / mo',
  },
  {
    id: 204,
    title: 'Full Lawn Glow-Up',
    desc: 'The works. Aeration, overseeding, top-dressing, and a full season nutrient plan.',
    price: 'From $199',
  },
];

const CHECKLIST_DATA = {
  spring: [
    { id: 's1', text: 'Service the mower (oil, spark plug, sharpen blade)' },
    { id: 's2', text: 'Apply pre-emergent weed control' },
    { id: 's3', text: 'First light fertilizer application' },
    { id: 's4', text: 'Begin watering schedule if dry' },
    { id: 's5', text: 'Mow high to encourage deep roots' },
  ],
  summer: [
    { id: 'su1', text: 'Water deeply 1-2 times per week (1 inch total)' },
    {
      id: 'su2',
      text: 'Mow regularly, never removing more than 1/3 of the blade',
    },
    { id: 'su3', text: 'Spot treat tough summer weeds' },
    { id: 'su4', text: 'Apply grub control if needed' },
    { id: 'su5', text: 'Watch for signs of heat stress or fungus' },
  ],
  fall: [
    { id: 'f1', text: 'Core aeration to relieve soil compaction' },
    { id: 'f2', text: 'Overseed (if cool-season grass)' },
    { id: 'f3', text: 'Apply heavy fall fertilizer (winterizer)' },
    { id: 'f4', text: 'Mulch or remove fallen leaves regularly' },
    { id: 'f5', text: 'Final low mow before winter dormancy' },
  ],
};

// --- REUSABLE COMPONENTS ---

const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyle =
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 px-6 py-3';
  const variants = {
    primary:
      'bg-green-700 text-white hover:bg-green-800 shadow-md hover:shadow-lg',
    secondary:
      'bg-stone-100 text-green-900 hover:bg-stone-200 border border-stone-200',
    outline:
      'bg-transparent border-2 border-green-700 text-green-700 hover:bg-green-50',
    white:
      'bg-white text-green-800 hover:bg-stone-50 shadow-md hover:shadow-lg',
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// --- MAIN APPLICATION ---

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeSeason, setActiveSeason] = useState('spring');
  const [checkedItems, setCheckedItems] = useState({});

  // Cart Functions
  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Checklist Functions
  const toggleCheck = (id) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-800 overflow-x-hidden">
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              <div className="w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center mr-3 shadow-sm">
                <Leaf className="text-white h-6 w-6" />
              </div>
              <span className="font-black text-2xl tracking-tight text-green-900">
                RIPLEY{' '}
                <span className="text-green-600 font-bold">LAWN CARE</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('about')}
                className="text-stone-600 hover:text-green-700 font-medium transition-colors"
              >
                Our Story
              </button>
              <button
                onClick={() => scrollToSection('tips')}
                className="text-stone-600 hover:text-green-700 font-medium transition-colors"
              >
                Lawn Tips
              </button>
              <button
                onClick={() => scrollToSection('shop')}
                className="text-stone-600 hover:text-green-700 font-medium transition-colors"
              >
                Merch Shop
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-stone-600 hover:text-green-700 font-medium transition-colors"
              >
                Services
              </button>

              <div
                className="relative cursor-pointer"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-6 w-6 text-stone-700 hover:text-green-700 transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <div
                className="relative cursor-pointer"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-6 w-6 text-stone-700" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-stone-700"
              >
                {isMobileMenuOpen ? (
                  <X className="h-7 w-7" />
                ) : (
                  <Menu className="h-7 w-7" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 py-4 absolute w-full shadow-lg">
            <div className="flex flex-col space-y-4 px-6">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-lg font-medium text-stone-700 py-2 border-b border-stone-100"
              >
                Our Story
              </button>
              <button
                onClick={() => scrollToSection('tips')}
                className="text-left text-lg font-medium text-stone-700 py-2 border-b border-stone-100"
              >
                Lawn Tips
              </button>
              <button
                onClick={() => scrollToSection('shop')}
                className="text-left text-lg font-medium text-stone-700 py-2 border-b border-stone-100"
              >
                Merch Shop
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-left text-lg font-medium text-stone-700 py-2"
              >
                Services
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- CART SLIDE-OVER --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <div
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md w-full bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
              <div className="flex items-center justify-between p-6 border-b border-stone-100">
                <h2 className="text-xl font-bold text-green-900">
                  Your Cart ({cart.length})
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-stone-400 hover:text-stone-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-stone-500 space-y-4">
                    <ShoppingCart className="h-16 w-16 text-stone-200" />
                    <p className="text-lg">
                      Your cart is looking a little bare.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsCartOpen(false);
                        scrollToSection('shop');
                      }}
                    >
                      Shop Merch
                    </Button>
                  </div>
                ) : (
                  <ul className="space-y-6">
                    {cart.map((item, index) => (
                      <li key={index} className="flex items-center space-x-4">
                        <div
                          className={`h-20 w-20 rounded-lg flex-shrink-0 ${item.imageColor} flex items-center justify-center shadow-inner`}
                        >
                          <Leaf className="text-white/30 h-8 w-8" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-stone-800">
                            {item.name}
                          </h3>
                          <p className="text-stone-500 text-sm mt-1">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-stone-400 hover:text-red-500 transition-colors p-2"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-stone-100 bg-stone-50">
                  <div className="flex justify-between text-lg font-bold mb-6 text-stone-800">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button className="w-full text-lg py-4">Checkout Now</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden"
      >
        {/* Background Design */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-green-600 opacity-95"></div>
          {/* Abstract stripes suggesting a mowed lawn */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 40px, #ffffff 40px, #ffffff 80px)',
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-green-500/20 text-green-100 font-semibold text-sm mb-6 border border-green-500/30 backdrop-blur-sm">
            Est. 2024 • Texas Proud
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
            Better lawns. <br className="hidden md:block" />
            <span className="text-green-300">Better weekends.</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-green-100 max-w-2xl mx-auto font-medium mb-10 leading-relaxed">
            We help homeowners get cleaner, greener, healthier lawns through
            simple tips, practical advice, and premium gear.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button
              variant="white"
              className="w-full sm:w-auto text-lg px-8 py-4"
              onClick={() => scrollToSection('shop')}
            >
              Shop Merch
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-4 border-green-300 text-green-100 hover:bg-green-800/50 hover:border-green-200"
              onClick={() => scrollToSection('tips')}
            >
              Get Lawn Tips
            </Button>
          </div>
        </div>
      </section>

      {/* --- TRUST BADGES --- */}
      <div className="bg-white border-b border-stone-200 relative z-20 -mt-8 mx-4 sm:mx-auto max-w-5xl rounded-xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-100">
          <div className="flex items-center justify-center space-x-3 p-6">
            <Award className="h-8 w-8 text-green-600" />
            <span className="font-bold text-stone-700">Texas Lawn Experts</span>
          </div>
          <div className="flex items-center justify-center space-x-3 p-6">
            <ShieldCheck className="h-8 w-8 text-green-600" />
            <span className="font-bold text-stone-700">
              DIY Friendly Advice
            </span>
          </div>
          <div className="flex items-center justify-center space-x-3 p-6">
            <ThumbsUp className="h-8 w-8 text-green-600" />
            <span className="font-bold text-stone-700">
              Neighborhood Approved
            </span>
          </div>
        </div>
      </div>

      {/* --- ABOUT / BRAND SECTION --- */}
      <section id="about" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="inline-flex items-center space-x-2 text-green-700 font-bold tracking-wider uppercase text-sm">
                <Leaf className="h-4 w-4" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                Lawn care doesn't have to be{' '}
                <span className="text-green-700">complicated.</span>
              </h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                We started Ripley Lawn Care because we were tired of confusing
                chemical labels, over-priced services, and weekend-ruining yard
                chores.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                Whether you're a seasoned "lawn dad" chasing the perfect stripe,
                or a first-time homeowner just trying to keep the green side up,
                we're here to share the practical, no-nonsense tips that
                actually work.
              </p>
              <div className="pt-4 flex items-center space-x-4">
                <div className="h-14 w-14 bg-green-100 rounded-full flex items-center justify-center">
                  <Sun className="h-7 w-7 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">
                    Get your weekends back.
                  </p>
                  <p className="text-sm text-stone-500">
                    Spend less time working, more time enjoying.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-stone-200">
                {/* Simulated Image with Gradient and Icon */}
                <div className="absolute inset-0 bg-gradient-to-tr from-green-800 to-amber-200 opacity-90"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/80 p-8 text-center">
                  <div className="h-24 w-24 border-4 border-white/30 rounded-full flex items-center justify-center mb-6">
                    <Leaf className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Ripley Headquarters
                  </h3>
                  <p className="mt-2 text-green-50 font-medium">
                    Where the grass is always greener.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- LAWN TIPS HUB --- */}
      <section id="tips" className="py-24 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6">
              The Lawn Care Playbook
            </h2>
            <p className="text-xl text-stone-600">
              Stop guessing. From basic watering schedules to advanced stripe
              mastery, we've got the guides to make your yard the best on the
              block.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.id}
                  className="group bg-stone-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-stone-200 hover:border-green-200 flex flex-col h-full cursor-pointer"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`p-3 rounded-xl ${tip.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-bold text-stone-500 uppercase tracking-wide text-xs">
                      {tip.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-green-700 transition-colors">
                    {tip.title}
                  </h3>
                  <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
                    {tip.preview}
                  </p>
                  <div className="mt-auto flex items-center text-green-700 font-bold group-hover:translate-x-2 transition-transform">
                    <span>Read Guide</span>
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Button variant="secondary">View All Articles</Button>
          </div>
        </div>
      </section>

      {/* --- SEASONAL CHECKLIST --- */}
      <section className="py-24 bg-green-900 text-white overflow-hidden relative">
        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        ></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">The Lawn Dad Checklist</h2>
            <p className="text-green-200 text-lg">
              Tick these off and enjoy your weekend. We've done the planning for
              you.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl text-slate-800 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-stone-200">
              {['spring', 'summer', 'fall'].map((season) => (
                <button
                  key={season}
                  onClick={() => setActiveSeason(season)}
                  className={`flex-1 py-5 text-center font-bold text-lg capitalize transition-colors ${
                    activeSeason === season
                      ? 'bg-green-50 text-green-800 border-b-4 border-green-600'
                      : 'bg-white text-stone-500 hover:bg-stone-50'
                  }`}
                >
                  {season}
                </button>
              ))}
            </div>

            {/* Checklist Items */}
            <div className="p-8">
              <ul className="space-y-4">
                {CHECKLIST_DATA[activeSeason].map((item) => (
                  <li
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`flex items-start space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                      checkedItems[item.id]
                        ? 'bg-green-50'
                        : 'hover:bg-stone-50'
                    }`}
                  >
                    <div className="mt-1 flex-shrink-0">
                      {checkedItems[item.id] ? (
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      ) : (
                        <Circle className="h-6 w-6 text-stone-300" />
                      )}
                    </div>
                    <span
                      className={`text-lg transition-all duration-200 ${
                        checkedItems[item.id]
                          ? 'text-stone-400 line-through'
                          : 'text-stone-700 font-medium'
                      }`}
                    >
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- MERCHANDISE SHOP --- */}
      <section id="shop" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-stone-200 pb-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Neighborhood Supply Co.
              </h2>
              <p className="text-xl text-stone-600">
                Look good while you mow. Premium apparel and gear for the
                dedicated lawn enthusiast.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <Button variant="outline">View All Gear</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {MOCK_PRODUCTS.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <div
                  className={`relative aspect-square rounded-2xl mb-6 overflow-hidden ${product.imageColor} flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl`}
                >
                  {/* Mock Image Content */}
                  <span className="text-white/20 font-black text-6xl rotate-[-15deg] uppercase tracking-tighter">
                    {product.type === 'Apparel' ? 'MOW' : 'GEAR'}
                  </span>

                  {/* Quick Add Overlay */}
                  <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <Button
                      variant="white"
                      className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-2xl"
                      onClick={() => addToCart(product)}
                    >
                      <Plus className="h-5 w-5 mr-2" /> Quick Add
                    </Button>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-stone-500 font-bold uppercase tracking-wider mb-2">
                    {product.type}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-stone-600 font-medium">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="text-green-700 font-bold hover:text-green-800 flex items-center bg-green-50 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES / PACKAGES --- */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6">
              Need a hand?
            </h2>
            <p className="text-xl text-stone-600">
              We focus on teaching you how to do it, but sometimes you just want
              the pros to handle the heavy lifting. Local to North Texas? We've
              got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-stone-50 rounded-2xl p-8 border border-stone-200 flex flex-col h-full hover:border-green-600 hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-black text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <div className="text-2xl font-bold text-green-800 mb-6">
                    {service.price}
                  </div>
                  <Button variant="outline" className="w-full">
                    Request Quote
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- NEWSLETTER SIGNUP --- */}
      <section className="py-24 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Leaf className="h-12 w-12 text-green-600 mx-auto mb-6" />
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Join the Lawn Club
          </h2>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto">
            Get seasonal reminders, fresh product drops, and practical lawn dad
            wisdom straight to your inbox. No spam, just green grass.
          </p>
          <form
            className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow px-6 py-4 rounded-full border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-lg shadow-sm"
              required
            />
            <Button
              type="submit"
              variant="primary"
              className="py-4 px-8 text-lg shrink-0"
            >
              Subscribe
            </Button>
          </form>
          <p className="text-sm text-stone-500 mt-6">
            We respect your inbox. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-stone-800 pb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center mr-2">
                  <Leaf className="text-white h-5 w-5" />
                </div>
                <span className="font-black text-xl tracking-tight text-white">
                  RIPLEY
                </span>
              </div>
              <p className="mb-6 leading-relaxed">
                Better lawns. Better weekends. Helping you take pride in your
                yard without losing your mind.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                Explore
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Lawn Care Hub
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Merch Shop
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    About Ripley
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                Support
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Shipping & Returns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                Contact
              </h4>
              <ul className="space-y-4">
                <li>hello@ripleylawn.com</li>
                <li>(555) 867-5309</li>
                <li>
                  123 Green Grass Lane
                  <br />
                  Aubrey, TX 76227
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
            <p>
              &copy; {new Date().getFullYear()} Ripley Lawn Care. All rights
              reserved.
            </p>
            <p className="mt-2 md:mt-0">Mockup designed for demonstration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
