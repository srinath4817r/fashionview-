import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Sun, Moon, ArrowDown, ArrowUp, User as UserIcon, LogOut } from 'lucide-react';
import {
  COLLECTIONS,
  GARMENTS,
  getCollectionItems,
  type SessionKey,
  type GroupKey,
  type GarmentItem,
} from './data/collections';
import { ClothingRail, type SpotlightDirection } from './components/ClothingRail';
import { CollectionInfoSlot } from './components/CollectionInfoSlot';
import { CatalogModal } from './components/CatalogModal';
import { BagDrawer, type BagLine } from './components/BagDrawer';
import { ProductPreviewModal } from './components/ProductPreviewModal';
import { AuthModal, type AuthUser } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';

interface FlyingGarment {
  id: string;
  src: string;
  fromX: number;
  fromY: number;
  fromW: number;
  fromH: number;
  toX: number;
  toY: number;
}

const DEFAULT_GROUP_BY_SESSION: Record<SessionKey, GroupKey> = {
  home: 'home-mix',
  women: 'women-all',
  men: 'men-all',
  kids: 'kids-all',
};

const AUTH_STORAGE_KEY = 'fv_auth_user_v1';

export function App() {
  const [activeSession, setActiveSession] = useState<SessionKey | 'all'>('home');
  const [activeGroup, setActiveGroup] = useState<GroupKey>('home-mix');

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [spotlightDirection, setSpotlightDirection] = useState<SpotlightDirection>('top');

  // Auth, Modals & Checkout
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogSession, setCatalogSession] = useState<SessionKey | 'all'>('all');
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bagLines, setBagLines] = useState<BagLine[]>([]);

  // Fly-to-bag state
  const [flyingGarments, setFlyingGarments] = useState<FlyingGarment[]>([]);
  const [bagBounceKey, setBagBounceKey] = useState(0);
  const headerBagRef = useRef<HTMLButtonElement>(null);

  const activeCollection = useMemo(
    () => COLLECTIONS.find((c) => c.key === activeGroup) ?? COLLECTIONS[0],
    [activeGroup]
  );

  // Category pills scoped cleanly to current session (no extra Loop or Shuffle buttons)
  const visibleCollections = useMemo(() => {
    if (activeSession === 'all') {
      return COLLECTIONS.filter(
        (c) =>
          c.key === 'women-all' ||
          c.key === 'men-all' ||
          c.key === 'kids-all' ||
          c.key === 'random-mix'
      );
    }
    return COLLECTIONS.filter((c) => c.session === activeSession || c.key === 'random-mix');
  }, [activeSession]);

  const railItems = useMemo<GarmentItem[]>(
    () => getCollectionItems(activeGroup),
    [activeGroup]
  );

  const hoveredItem = useMemo(
    () => railItems.find((i) => i.id === hoveredId) ?? null,
    [railItems, hoveredId]
  );

  const previewItem = useMemo(
    () =>
      railItems.find((i) => i.id === previewItemId) ??
      GARMENTS.find((i) => i.id === previewItemId) ??
      null,
    [railItems, previewItemId]
  );

  const previewIndex = useMemo(() => {
    if (!previewItem) return 0;
    const idx = railItems.findIndex((i) => i.id === previewItem.id);
    return idx >= 0 ? idx : 0;
  }, [railItems, previewItem]);

  const handleSessionChange = useCallback((session: SessionKey | 'all') => {
    setHoveredId(null);
    setPreviewItemId(null);
    setActiveSession(session);
    if (session === 'all') {
      setActiveGroup('random-mix');
    } else {
      setActiveGroup(DEFAULT_GROUP_BY_SESSION[session]);
    }
  }, []);

  const handleGroupChange = useCallback((group: GroupKey) => {
    setHoveredId(null);
    setPreviewItemId(null);
    setActiveGroup(group);
    const meta = COLLECTIONS.find((c) => c.key === group);
    if (meta && meta.session !== 'all') {
      setActiveSession(meta.session);
    }
  }, []);

  const handleGarmentSelect = useCallback((id: string) => {
    setPreviewItemId(id);
  }, []);

  const handleSelectFromCatalog = useCallback((item: GarmentItem) => {
    setActiveSession(item.session);
    setActiveGroup(item.categoryKey);
    setHoveredId(item.id);
    setPreviewItemId(item.id);
  }, []);

  const addLineToBag = useCallback(
    (item: GarmentItem, size: string, colorName: string, previewSrc: string) => {
      setBagLines((prev) => {
        const idx = prev.findIndex(
          (l) => l.item.id === item.id && l.size === size && l.colorName === colorName
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          return next;
        }
        return [...prev, { item, size, colorName, previewSrc, qty: 1 }];
      });
    },
    []
  );

  const handleAddWithFly = useCallback(
    (
      item: GarmentItem,
      size: string,
      colorName: string,
      sourceRect: DOMRect | null,
      targetRect: DOMRect | null,
      imgSrc: string
    ) => {
      const dst = targetRect ?? headerBagRef.current?.getBoundingClientRect() ?? null;
      if (sourceRect && dst) {
        const flyId = `${item.id}-${Date.now()}`;
        setFlyingGarments((prev) => [
          ...prev,
          {
            id: flyId,
            src: imgSrc,
            fromX: sourceRect.left,
            fromY: sourceRect.top,
            fromW: sourceRect.width,
            fromH: sourceRect.height,
            toX: dst.left + dst.width / 2,
            toY: dst.top + dst.height / 2,
          },
        ]);
        window.setTimeout(() => {
          addLineToBag(item, size, colorName, imgSrc);
          setBagBounceKey((k) => k + 1);
          setFlyingGarments((prev) => prev.filter((f) => f.id !== flyId));
        }, 560);
      } else {
        addLineToBag(item, size, colorName, imgSrc);
        setBagBounceKey((k) => k + 1);
      }
    },
    [addLineToBag]
  );

  const handleRemoveFromBag = useCallback((id: string, size: string, colorName: string) => {
    setBagLines((prev) =>
      prev.filter(
        (l) => !(l.item.id === id && l.size === size && l.colorName === colorName)
      )
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewItemId(null);
        setCatalogOpen(false);
        setBagOpen(false);
        setCheckoutOpen(false);
        setAuthModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAuthSuccess = useCallback((u: AuthUser) => {
    setAuthUser(u);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(u));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleLogout = useCallback(() => {
    setAuthUser(null);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const totalBagCount = bagLines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <div
      className={`min-h-dvh flex flex-col relative overflow-x-hidden transition-colors duration-300 ${
        darkMode ? 'bg-[#1D1F24] text-zinc-100' : 'bg-[#F5F5F3] text-[#111111]'
      }`}
      style={
        darkMode
          ? {
              // Dimly lit gallery studio wall glow so black garments stay clearly silhouetted!
              backgroundImage:
                'radial-gradient(ellipse 80% 55% at 50% 42%, rgba(72, 76, 92, 0.42) 0%, rgba(29, 31, 36, 0.96) 75%)',
            }
          : undefined
      }
    >
      {/* Top Navigation Bar with Home, Women, Men, Kids, Auth & Dark Mode Toggle */}
      <header className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 pb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleSessionChange('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
        >
          <img
            src="/logo-mark.svg"
            alt="FashionView monogram mark"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shadow-sm ring-1 ring-black/10 group-hover:scale-105 transition-transform"
          />
          <span className="font-serif italic text-xl sm:text-2xl tracking-[-0.02em]">
            FashionView
          </span>
        </button>

        {/* Centered Desktop Session Navigation */}
        <nav
          className={`hidden md:flex items-center gap-5 lg:gap-7 text-[13px] font-normal ${
            darkMode ? 'text-zinc-300' : 'text-neutral-700'
          }`}
        >
          <button
            type="button"
            onClick={() => handleSessionChange('home')}
            className={`transition cursor-pointer ${
              activeSession === 'home'
                ? darkMode
                  ? 'text-white font-semibold underline underline-offset-4'
                  : 'text-[#111111] font-semibold underline underline-offset-4'
                : darkMode
                ? 'hover:text-white'
                : 'hover:text-[#111111]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleSessionChange('women')}
            className={`transition cursor-pointer ${
              activeSession === 'women' && activeGroup !== 'random-mix'
                ? darkMode
                  ? 'text-white font-semibold underline underline-offset-4'
                  : 'text-[#111111] font-semibold underline underline-offset-4'
                : darkMode
                ? 'hover:text-white'
                : 'hover:text-[#111111]'
            }`}
          >
            Women
          </button>
          <button
            type="button"
            onClick={() => handleSessionChange('men')}
            className={`transition cursor-pointer ${
              activeSession === 'men' && activeGroup !== 'random-mix'
                ? darkMode
                  ? 'text-white font-semibold underline underline-offset-4'
                  : 'text-[#111111] font-semibold underline underline-offset-4'
                : darkMode
                ? 'hover:text-white'
                : 'hover:text-[#111111]'
            }`}
          >
            Men
          </button>
          <button
            type="button"
            onClick={() => handleSessionChange('kids')}
            className={`transition cursor-pointer ${
              activeSession === 'kids' && activeGroup !== 'random-mix'
                ? darkMode
                  ? 'text-white font-semibold underline underline-offset-4'
                  : 'text-[#111111] font-semibold underline underline-offset-4'
                : darkMode
                ? 'hover:text-white'
                : 'hover:text-[#111111]'
            }`}
          >
            Kids
          </button>
          <button
            type="button"
            onClick={() => {
              setCatalogSession(activeSession);
              setCatalogOpen(true);
            }}
            className={`transition cursor-pointer ${
              darkMode ? 'hover:text-white' : 'hover:text-[#111111]'
            }`}
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => handleSessionChange('all')}
            className={`transition cursor-pointer ${
              activeGroup === 'random-mix'
                ? darkMode
                  ? 'text-white font-semibold underline underline-offset-4'
                  : 'text-[#111111] font-semibold underline underline-offset-4'
                : darkMode
                ? 'hover:text-white'
                : 'hover:text-[#111111]'
            }`}
          >
            Random Mix
          </button>
        </nav>

        {/* Right Controls: Spotlight Direction + Login / Sign Up + Theme + Responsive Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {darkMode && (
            <div className="inline-flex items-center bg-zinc-800 border border-white/15 rounded-full p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setSpotlightDirection('top')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition cursor-pointer ${
                  spotlightDirection === 'top'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
                title="Spotlight beam from hanging rod downward"
              >
                <ArrowDown className="w-3 h-3" />
                <span className="hidden lg:inline">Top Beam</span>
              </button>
              <button
                type="button"
                onClick={() => setSpotlightDirection('bottom')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition cursor-pointer ${
                  spotlightDirection === 'bottom'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
                title="Uplight beam from floor upward"
              >
                <ArrowUp className="w-3 h-3" />
                <span className="hidden lg:inline">Floor Uplight</span>
              </button>
            </div>
          )}

          {authUser ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${
                  darkMode
                    ? 'bg-zinc-800 border-white/15 text-zinc-100'
                    : 'bg-white/80 border-black/10 text-[#111111]'
                }`}
              >
                <UserIcon className="w-3.5 h-3.5 text-red-500" />
                <span className="max-w-[90px] truncate">{authUser.name.split(' ')[0]}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                title="Log out"
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  darkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 border-white/15 text-zinc-300'
                    : 'bg-white/80 hover:bg-white border-black/10 text-neutral-600'
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setAuthInitialMode('login');
                  setAuthModalOpen(true);
                }}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                  darkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 border-white/15 text-zinc-100'
                    : 'bg-white/80 hover:bg-white border-black/10 text-[#111111]'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthInitialMode('signup');
                  setAuthModalOpen(true);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  darkMode
                    ? 'bg-white text-[#111111] hover:bg-neutral-200'
                    : 'bg-[#111111] text-white hover:bg-neutral-800'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
              darkMode
                ? 'bg-zinc-800 hover:bg-zinc-700 border-white/15 text-amber-300'
                : 'bg-white/80 hover:bg-white border-black/10 text-neutral-700'
            }`}
            aria-label={darkMode ? 'Switch to Light studio mode' : 'Switch to Dark spotlight mode'}
            title={darkMode ? 'Light Studio Mode' : 'Dark Spotlight Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <motion.button
            ref={headerBagRef}
            key={`header-bag-${bagBounceKey}`}
            animate={bagBounceKey > 0 ? { scale: [1, 1.24, 0.94, 1] } : { scale: 1 }}
            transition={{ duration: 0.36 }}
            type="button"
            onClick={() => setBagOpen(true)}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
              darkMode
                ? 'bg-zinc-800 hover:bg-zinc-700 border-white/15 text-zinc-100'
                : 'bg-white/80 hover:bg-white border-black/10 text-[#111111]'
            }`}
            aria-label="Open selection bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bag</span>
            {totalBagCount > 0 && (
              <span
                className={`inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-[10px] font-semibold ${
                  darkMode ? 'bg-white text-[#111111]' : 'bg-[#111111] text-[#F5F5F3]'
                }`}
              >
                {totalBagCount}
              </span>
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`md:hidden w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer ${
              darkMode
                ? 'bg-zinc-800 border-white/15 text-zinc-100'
                : 'bg-white/80 border-black/10 text-[#111111]'
            }`}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`md:hidden mx-4 mt-1 mb-2 p-3 rounded-xl border shadow-lg flex flex-wrap items-center gap-2 z-40 ${
              darkMode
                ? 'bg-zinc-800/95 border-white/12 text-zinc-100'
                : 'bg-white/95 border-black/10 text-[#111111]'
            }`}
          >
            {(['home', 'women', 'men', 'kids'] as SessionKey[]).map((sess) => (
              <button
                key={sess}
                type="button"
                onClick={() => {
                  handleSessionChange(sess);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize ${
                  activeSession === sess
                    ? darkMode
                      ? 'bg-white text-[#111111]'
                      : 'bg-[#111111] text-white'
                    : darkMode
                    ? 'bg-white/10'
                    : 'bg-black/5'
                }`}
              >
                {sess}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setCatalogSession(activeSession);
                setCatalogOpen(true);
                setMobileMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                darkMode ? 'bg-white/10' : 'bg-black/5'
              }`}
            >
              Catalog
            </button>
            <button
              type="button"
              onClick={() => {
                handleSessionChange('all');
                setMobileMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                darkMode ? 'bg-white/10' : 'bg-black/5'
              }`}
            >
              Random Mix
            </button>
            {authUser ? (
              <button
                type="button"
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600/15 text-red-500"
              >
                Log Out ({authUser.name.split(' ')[0]})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setAuthInitialMode('login');
                    setAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                    darkMode ? 'bg-white/10' : 'bg-black/5'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthInitialMode('signup');
                    setAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-700 text-white"
                >
                  Sign Up
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content: 2.5D Interactive Hanging Rail across Home, Women, Men, Kids & Random Mix */}
      <main className="flex-1 flex flex-col justify-center pt-2 sm:pt-3 pb-4">
        <div className="w-full px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCollection.key}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className={`inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium ${
                darkMode ? 'text-zinc-400' : 'text-neutral-600'
              }`}
            >
              <span>{activeCollection.eyebrowLeft}</span>
              <span className={`h-3 w-px ${darkMode ? 'bg-white/20' : 'bg-black/20'}`} />
              <span>{activeCollection.eyebrowRight}</span>
            </motion.div>
          </AnimatePresence>

          {/* Session Category Pills (no extra Shuffle or Loop buttons) */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-1 max-w-4xl mx-auto">
            {visibleCollections.map((col) => {
              const active = activeGroup === col.key;
              return (
                <button
                  key={col.key}
                  type="button"
                  onClick={() => handleGroupChange(col.key)}
                  className={`shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition cursor-pointer ${
                    active
                      ? darkMode
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'bg-[#111111] text-[#F5F5F3] shadow-xs'
                      : darkMode
                      ? 'bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-white/10'
                      : 'bg-white/60 hover:bg-white text-neutral-600 hover:text-[#111111] border border-black/8'
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2.5D Curved Infinite-Scroll Clothing Rail (Home includes Limited / In-Stock / Offer hang-tags!) */}
        <section className="mt-4 sm:mt-6 w-full" aria-label="Interactive clothing rail">
          <ClothingRail
            items={railItems}
            collectionKey={activeGroup}
            sectionLabel={activeCollection.label}
            hoveredId={hoveredId}
            spotlightId={null}
            spotlightAngle="front"
            darkMode={darkMode}
            spotlightDirection={spotlightDirection}
            showHomeBadges={activeSession === 'home'}
            onHoverChange={setHoveredId}
            onSpotlightToggle={handleGarmentSelect}
            onClearSpotlight={() => setPreviewItemId(null)}
          />
        </section>

        {/* Centered Dynamic Tagline / Hovered Product */}
        <CollectionInfoSlot
          collection={activeCollection}
          hoveredItem={hoveredItem}
          darkMode={darkMode}
          onOpenCatalog={() => {
            setCatalogSession(activeSession);
            setCatalogOpen(true);
          }}
        />
      </main>

      {/* Full-Screen 360° & Color-Fill Product Preview Modal */}
      <ProductPreviewModal
        item={previewItem}
        itemIndex={previewIndex}
        totalCount={railItems.length}
        bagCount={totalBagCount}
        bagBounceKey={bagBounceKey}
        darkMode={darkMode}
        onClose={() => setPreviewItemId(null)}
        onAddToBag={handleAddWithFly}
        onOpenBag={() => setBagOpen(true)}
      />

      {/* Catalog Modal */}
      <CatalogModal
        open={catalogOpen}
        initialSession={catalogSession}
        darkMode={darkMode}
        onClose={() => setCatalogOpen(false)}
        onSelectOnRail={handleSelectFromCatalog}
      />

      {/* Selection Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        lines={bagLines}
        darkMode={darkMode}
        onClose={() => setBagOpen(false)}
        onRemove={handleRemoveFromBag}
        onClear={() => setBagLines([])}
        onProceedToCheckout={() => setCheckoutOpen(true)}
      />

      {/* Authentication Modal (Sign Up & Log In) */}
      <AuthModal
        open={authModalOpen}
        initialMode={authInitialMode}
        darkMode={darkMode}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Checkout Modal with Address, Map Location GPS & UPI/Card/COD */}
      <CheckoutModal
        open={checkoutOpen}
        lines={bagLines}
        darkMode={darkMode}
        user={authUser}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => setBagLines([])}
      />

      {/* Flying Garment-to-Bag Animation Layer */}
      <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
        {flyingGarments.map((fly) => (
          <motion.img
            key={fly.id}
            src={fly.src}
            alt=""
            initial={{
              position: 'fixed',
              left: fly.fromX,
              top: fly.fromY,
              width: fly.fromW,
              height: fly.fromH,
              opacity: 0.95,
              scale: 1,
              rotate: 0,
            }}
            animate={{
              left: fly.toX - 24,
              top: fly.toY - 24,
              width: 48,
              height: 48,
              opacity: [0.95, 0.9, 0.25],
              scale: [1, 0.55, 0.18],
              rotate: [0, -8, 14],
            }}
            transition={{
              duration: 0.56,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="object-contain"
          />
        ))}
      </div>
    </div>
  );
}

export default App;
