import { useState, useMemo, useEffect, useRef } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from './data/menuData';
import { TRANSLATIONS } from './i18n/translations';
import { useCart } from './hooks/useCart';
import { useAuth } from './hooks/useAuth';
import { Header } from './components/Header/Header';
import { HomePage } from './components/HomePage/HomePage';
import { CategoryFilter } from './components/CategoryFilter/CategoryFilter';
import { MenuList } from './components/MenuList/MenuList';
import { OrderHistory } from './components/OrderHistory/OrderHistory';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { AuthModal } from './components/AuthModal/AuthModal';
import { CheckoutModal } from './components/CheckoutModal/CheckoutModal';
import { OrderTracker } from './components/OrderTracker/OrderTracker';
import { Toast } from './components/Toast/Toast';
import { Footer } from './components/Footer/Footer';
import './App.css';

const LANG_KEY = 'la_tavola_lang';
const ORDERS_KEY = 'la_tavola_orders';

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function readInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved && TRANSLATIONS[saved] ? saved : 'ua';
  } catch {
    return 'ua';
  }
}

export default function App() {
  const [lang, setLang] = useState(readInitialLang);
  const [activePage, setActivePage] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []));
  const [activeOrder, setActiveOrder] = useState(null);
  const [orderStage, setOrderStage] = useState(0);

  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const cart = useCart();
  const auth = useAuth();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ігноруємо помилки localStorage
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ігноруємо помилки localStorage
    }
  }, [orders]);

  useEffect(() => {
    if (!activeOrder || orderStage >= 3) return;
    const timer = setTimeout(() => {
      setOrderStage((prev) => Math.min(3, prev + 1));
    }, 6000);
    return () => clearTimeout(timer);
  }, [activeOrder, orderStage]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  const handleAddToCart = (dish) => {
    cart.addItem(dish);
    const dishName = typeof dish.name === 'object' ? dish.name[lang] : dish.name;
    showToast(`«${dishName}» ${t.toastAdded}`);
  };

  const handleRepeatOrder = (items) => {
    items.forEach((item) => {
      for (let i = 0; i < item.quantity; i += 1) {
        cart.addItem(item);
      }
    });
    setIsCartOpen(true);
  };

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.tag).slice(0, 6),
    []
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const name = item.name[lang].toLowerCase();
      const desc = item.description[lang].toLowerCase();
      const matchesSearch = !query || name.includes(query) || desc.includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, lang]);

  const handleConfirmOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      items: cart.items,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setOrderStage(0);
    cart.clearCart();
  };

  return (
    <div className="app">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        activePage={activePage}
        onNavigate={setActivePage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cart.totalCount}
        onOpenCart={() => setIsCartOpen(true)}
        user={auth.user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={auth.logout}
      />

      <main className="main">
        <OrderTracker
          order={activeOrder}
          stage={orderStage}
          t={t}
          onNextStage={() => setOrderStage((prev) => Math.min(3, prev + 1))}
          onClose={() => setActiveOrder(null)}
        />

        {activePage === 'home' && (
          <HomePage
            lang={lang}
            t={t}
            featuredItems={featuredItems}
            onAdd={handleAddToCart}
            onGoToMenu={() => setActivePage('menu')}
          />
        )}

        {activePage === 'menu' && (
          <>
            <CategoryFilter
              categories={MENU_CATEGORIES}
              lang={lang}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
            <MenuList
              items={filteredItems}
              lang={lang}
              t={t}
              onAdd={handleAddToCart}
            />
          </>
        )}

        {activePage === 'orders' && (
          <OrderHistory
            orders={orders}
            lang={lang}
            t={t}
            onRepeatOrder={handleRepeatOrder}
          />
        )}
      </main>

      <Footer t={t} />

      <CartDrawer
        isOpen={isCartOpen}
        lang={lang}
        t={t}
        items={cart.items}
        totalPrice={cart.totalPrice}
        user={auth.user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        onClose={() => setIsCartOpen(false)}
        onAdd={cart.addItem}
        onRemove={cart.removeItem}
        onClear={cart.clearCart}
      />

      <AuthModal
        isOpen={isAuthOpen}
        t={t}
        onClose={() => setIsAuthOpen(false)}
        onRegister={auth.register}
        onLogin={auth.login}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        t={t}
        user={auth.user}
        totalPrice={cart.totalPrice}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirmOrder={handleConfirmOrder}
      />

      <Toast
        message={toastMessage}
        actionLabel={t.toastOpenCart}
        onAction={() => {
          setToastMessage('');
          setIsCartOpen(true);
        }}
        onClose={() => setToastMessage('')}
      />
    </div>
  );
}
