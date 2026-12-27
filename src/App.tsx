import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CuratedBundlesSection } from './components/CuratedBundlesSection';
import { EquipmentCatalogSection } from './components/EquipmentCatalogSection';
import { WorksShowcaseSection } from './components/WorksShowcaseSection';
import { StudioSection } from './components/StudioSection';
import { CartDrawer } from './components/CartDrawer';
import { AgreementModal } from './components/AgreementModal';
import { ContactModal } from './components/ContactModal';
import { MobileCartBar } from './components/MobileCartBar';
import { Footer } from './components/Footer';
import {
  CategoryId,
  CuratedBundle,
  EQUIPMENT_CATALOG,
} from './data/equipment';
import {
  CartEntry,
  CustomerForm,
  buildShareableSelectionUrl,
  calculateOrderPricing,
  generateContractNumber,
  getTomorrowDateStr,
  parseSelectionFromUrl,
} from './utils/agreement';

const STORAGE_KEY = 'firefly_rental_state_v1';

interface PersistedState {
  cartQuantities: Record<string, number>;
  days: number;
  startDate: string;
  withAssistant: boolean;
  customer: CustomerForm;
}

const DEFAULT_CUSTOMER: CustomerForm = {
  clientType: '影视剧组',
  orgName: '',
  contactName: '',
  contactPhone: '',
  projectTitle: '',
  pickupMethod: '南京江宁门店自提',
  extraRequests: '',
};

function loadInitialState(): PersistedState {
  const validIds = new Set(EQUIPMENT_CATALOG.map((item) => item.id));
  const shared = parseSelectionFromUrl(validIds);

  let stored: Partial<PersistedState> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<PersistedState>;
    }
  } catch {
    // 忽略本地存储读取异常（如隐私模式）
  }

  return {
    cartQuantities: shared?.cartQuantities ?? stored.cartQuantities ?? {},
    days:
      shared?.days ??
      (typeof stored.days === 'number' && stored.days >= 1 ? stored.days : 1),
    startDate: stored.startDate || getTomorrowDateStr(),
    withAssistant: shared?.withAssistant ?? Boolean(stored.withAssistant),
    customer: { ...DEFAULT_CUSTOMER, ...(stored.customer || {}) },
  };
}

export function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    initial.cartQuantities
  );
  const [days, setDays] = useState<number>(initial.days);
  const [startDate, setStartDate] = useState<string>(initial.startDate);
  const [withAssistant, setWithAssistant] = useState<boolean>(initial.withAssistant);
  const [customer, setCustomer] = useState<CustomerForm>(initial.customer);

  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [isCartOpen, setIsCartOpen] = useState(() => {
    const validIds = new Set(EQUIPMENT_CATALOG.map((item) => item.id));
    return Boolean(parseSelectionFromUrl(validIds));
  });
  const [isAgreementOpen, setIsAgreementOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contractNo, setContractNo] = useState<string>(() => generateContractNumber());
  const [recentlyAppliedBundleId, setRecentlyAppliedBundleId] = useState<string | null>(
    null
  );

  // 本地自动缓存，防止微信内切换页面丢失选型清单
  useEffect(() => {
    try {
      const payload: PersistedState = {
        cartQuantities,
        days,
        startDate,
        withAssistant,
        customer,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // 忽略写入失败
    }
  }, [cartQuantities, days, startDate, withAssistant, customer]);

  const cartEntries: CartEntry[] = useMemo(() => {
    return EQUIPMENT_CATALOG.filter((item) => (cartQuantities[item.id] || 0) > 0).map(
      (item) => ({
        item,
        qty: cartQuantities[item.id],
      })
    );
  }, [cartQuantities]);

  const pricing = useMemo(
    () => calculateOrderPricing(cartEntries, days, withAssistant),
    [cartEntries, days, withAssistant]
  );

  const handleUpdateQty = (equipmentId: string, nextQty: number) => {
    setCartQuantities((prev) => {
      const next = { ...prev };
      if (nextQty <= 0) {
        delete next[equipmentId];
      } else {
        next[equipmentId] = nextQty;
      }
      return next;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
    setWithAssistant(false);
  };

  const handleApplyBundle = (bundle: CuratedBundle) => {
    setCartQuantities((prev) => {
      const next = { ...prev };
      bundle.items.forEach(({ equipmentId, qty }) => {
        next[equipmentId] = (next[equipmentId] || 0) + qty;
      });
      return next;
    });
    if (bundle.recommendAssistant) {
      setWithAssistant(true);
    }
    setRecentlyAppliedBundleId(bundle.id);
    setTimeout(() => setRecentlyAppliedBundleId(null), 2400);
    setIsCartOpen(true);
  };

  const handleOpenAgreement = () => {
    if (pricing.totalPieceCount === 0) {
      setIsCartOpen(true);
      return;
    }
    setContractNo(generateContractNumber());
    setIsCartOpen(false);
    setIsAgreementOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreGear = (category: CategoryId | 'all') => {
    setActiveCategory(category);
    scrollToSection('catalog');
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#111114]">
      <Navbar
        totalPieceCount={pricing.totalPieceCount}
        grandTotal={pricing.grandTotal}
        withAssistant={withAssistant}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main>
        <HeroSection
          onJumpToCatalog={() => scrollToSection('catalog')}
          onJumpToBundles={() => scrollToSection('bundles')}
          onEnableAssistantAndOpenCart={() => {
            setWithAssistant(true);
            scrollToSection('catalog');
          }}
          onQuickSelectGear={(category) => handleExploreGear(category)}
        />

        <CuratedBundlesSection
          onApplyBundle={handleApplyBundle}
          recentlyAppliedBundleId={recentlyAppliedBundleId}
        />

        <EquipmentCatalogSection
          cartQuantities={cartQuantities}
          onUpdateQty={handleUpdateQty}
          onOpenContact={() => setIsContactOpen(true)}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <WorksShowcaseSection onExploreGear={handleExploreGear} />

        <StudioSection
          cartQuantities={cartQuantities}
          onUpdateQty={handleUpdateQty}
        />
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />

      <MobileCartBar
        totalPieceCount={pricing.totalPieceCount}
        grandTotal={pricing.grandTotal}
        days={days}
        withAssistant={withAssistant}
        onOpenCart={() => setIsCartOpen(true)}
        onGenerateAgreement={handleOpenAgreement}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        pricing={pricing}
        days={days}
        onDaysChange={setDays}
        startDate={startDate}
        onStartDateChange={setStartDate}
        withAssistant={withAssistant}
        onToggleAssistant={setWithAssistant}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
        onGenerateAgreement={handleOpenAgreement}
        shareUrl={buildShareableSelectionUrl({
          cartQuantities,
          days,
          withAssistant,
        })}
      />

      <AgreementModal
        isOpen={isAgreementOpen}
        onClose={() => setIsAgreementOpen(false)}
        contractNo={contractNo}
        startDate={startDate}
        days={days}
        withAssistant={withAssistant}
        pricing={pricing}
        customer={customer}
        onCustomerChange={setCustomer}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;
