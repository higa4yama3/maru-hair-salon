import { useState, useCallback, useMemo } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import {
  Booking,
  MenuItem,
  CustomerInfo,
  CustomerErrors,
  BookingData,
} from "./types";
import { createBooking } from "./utils/booking";
import {
  validateCustomer,
  hasValidationErrors,
  normalizeCustomer,
} from "./utils/validation";
import { STYLISTS } from "./constants/stylists";
import { getDemoBookings } from "./constants/demoBookings";
import { getDemoBlockedSlots } from "./constants/demoBookings";
import { DEFAULT_BUSINESS_HOURS } from "./constants/schedule";
import { useScrolled } from "./hooks/useScrolled";
import { GlobalStyle } from "./components/GlobalStyle";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { StylistSection } from "./components/StylistSection";
import { MenuSection } from "./components/MenuSection";
import { CalendarSection } from "./components/CalendarSection";
import { CustomerForm } from "./components/CustomerForm";
import { ConfirmBar } from "./components/ConfirmBar";
import { PhoneBanner } from "./components/PhoneBanner";
import { Footer } from "./components/Footer";
import { ConfirmModal } from "./components/ConfirmModal";
import { CompletedModal } from "./components/CompletedModal";

const INITIAL_CUSTOMER: CustomerInfo = { name: "", phone: "", note: "" };

export default function App() {
  const scrolled = useScrolled();

  const [menuItems, setMenuItems] = useState<readonly MenuItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customer, setCustomer] = useState<CustomerInfo>(INITIAL_CUSTOMER);
  const [customerErrors, setCustomerErrors] = useState<CustomerErrors>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);
  const [currentView, setCurrentView] = useState("home");

  const [bookings, setBookings] = useState<readonly Booking[]>(() =>
    getDemoBookings()
  );
  const [blockedSlots] = useState(() => getDemoBlockedSlots());

  const totalDuration = useMemo(
    () => menuItems.reduce((s, m) => s + m.duration, 0),
    [menuItems]
  );

  const toggleMenu = useCallback((item: MenuItem) => {
    setMenuItems((prev) =>
      prev.some((p) => p.id === item.id)
        ? prev.filter((p) => p.id !== item.id)
        : [...prev, item]
    );
    setSelectedDate(null);
    setSelectedTime(null);
  }, []);

  const hasMenu = menuItems.length > 0;

  const navigate = useCallback(
    (target: string) => {
      // No date is selectable until a menu is chosen, so booking starts there
      const view = target === "reserve" && !hasMenu ? "menu" : target;
      setCurrentView(view);
      if (view === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document
        .getElementById(view === "reserve" ? "calendar" : view)
        ?.scrollIntoView({ behavior: "smooth" });
    },
    [hasMenu]
  );

  const handleDateSelect = useCallback((d: string) => {
    setSelectedDate(d);
    setSelectedTime(null);
  }, []);

  const handleCustomerChange = useCallback((info: CustomerInfo) => {
    setCustomer(info);
    setCustomerErrors({});
  }, []);

  const handleConfirmClick = useCallback(() => {
    const errors = validateCustomer(customer);
    if (hasValidationErrors(errors)) {
      setCustomerErrors(errors);
      document
        .getElementById(errors.name ? "customer-name" : "customer-phone")
        ?.focus();
      return;
    }
    setCustomer(normalizeCustomer(customer));
    setShowConfirm(true);
  }, [customer]);

  const bookingData: BookingData = useMemo(
    () => ({
      stylist: STYLISTS[0] ?? null,
      menuItems,
      date: selectedDate,
      time: selectedTime,
      customer,
    }),
    [menuItems, selectedDate, selectedTime, customer]
  );

  const handleConfirm = useCallback(() => {
    const booking = createBooking(bookingData);
    if (!booking) return;
    // The modal stays clickable while it fades out; ignore a second click
    setBookings((prev) =>
      prev.some((b) => b.id === booking.id) ? prev : [...prev, booking]
    );
    setShowConfirm(false);
    setShowCompleted(true);
  }, [bookingData]);

  const handleCloseConfirm = useCallback(() => {
    setShowConfirm(false);
  }, []);

  const handleCloseCompleted = useCallback(() => {
    setShowCompleted(false);
    setMenuItems([]);
    setSelectedDate(null);
    setSelectedTime(null);
    setCustomer(INITIAL_CUSTOMER);
    setCustomerErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const canConfirm = useMemo(
    () =>
      menuItems.length > 0 &&
      Boolean(selectedDate) &&
      Boolean(selectedTime) &&
      Boolean(customer.name) &&
      Boolean(customer.phone),
    [menuItems, selectedDate, selectedTime, customer.name, customer.phone]
  );

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyle />
      <a className="skip-link" href="#menu">
        予約メニューへスキップ
      </a>
      <header>
        <Nav scrolled={scrolled} onNavigate={navigate} currentView={currentView} />
      </header>

      <main>
        <Hero onReserve={() => navigate("reserve")} />
        <PhoneBanner />

        <StylistSection />

        <div className="section-divider" aria-hidden="true">
          <div className="divider-dot" />
        </div>

        <MenuSection selectedItems={menuItems} onToggle={toggleMenu} />

        <div className="section-divider" aria-hidden="true">
          <div className="divider-dot" />
        </div>

        <CalendarSection
          selectedDate={selectedDate}
          onSelectDate={handleDateSelect}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
          bookings={bookings}
          blockedSlots={blockedSlots}
          totalDuration={totalDuration}
          businessHours={DEFAULT_BUSINESS_HOURS}
        />

        <div className="section-divider" aria-hidden="true">
          <div className="divider-dot" />
        </div>

        <CustomerForm
          info={customer}
          errors={customerErrors}
          onChange={handleCustomerChange}
        />
      </main>

      <ConfirmBar
        menuItems={menuItems}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        customer={customer}
        canConfirm={canConfirm}
        onConfirm={handleConfirmClick}
      />

      <Footer />

      <AnimatePresence>
        {showConfirm && (
          <ConfirmModal
            key="confirm"
            data={bookingData}
            onClose={handleCloseConfirm}
            onConfirm={handleConfirm}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCompleted && (
          <CompletedModal key="completed" onClose={handleCloseCompleted} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
