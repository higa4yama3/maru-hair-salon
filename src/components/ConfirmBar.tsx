import { memo, useEffect, useMemo, useRef } from "react";
import { MenuItem, CustomerInfo } from "../types";
import { BALD, HAIRSTYLES } from "../constants/hairstyles";
import { formatDateLabel } from "../utils/formatDate";
import { getCurrentStep, isStepDone } from "../utils/stepStatus";
import { HairFace } from "./HairFace";

interface ConfirmBarProps {
  readonly menuItems: readonly MenuItem[];
  readonly selectedDate: string | null;
  readonly selectedTime: string | null;
  readonly customer: CustomerInfo;
  readonly canConfirm: boolean;
  readonly onConfirm: () => void;
}

const STEPS = [1, 2, 3] as const;

export const ConfirmBar = memo(function ConfirmBar({
  menuItems,
  selectedDate,
  selectedTime,
  customer,
  canConfirm,
  onConfirm,
}: ConfirmBarProps) {
  const currentStep = useMemo(
    () => getCurrentStep(menuItems, selectedDate, selectedTime, customer),
    [menuItems, selectedDate, selectedTime, customer]
  );

  const totalPrice = useMemo(
    () => menuItems.reduce((s, m) => s + m.price, 0),
    [menuItems]
  );

  // Expose the bar height so scroll-padding keeps focused fields above it
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = barRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight;
      root.style.setProperty("--confirm-bar-h", `${Math.ceil(height)}px`);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--confirm-bar-h");
    };
  }, []);

  const lastItem = menuItems[menuItems.length - 1];
  const doneStyle = (lastItem && HAIRSTYLES[lastItem.id]) ?? HAIRSTYLES[1];

  return (
    <div ref={barRef} className="confirm-bar" role="region" aria-label="予約ステータス">
      <div className="wrap confirm-inner">
        {/* Each finished step grows the hair of the chosen menu */}
        <div className="step-faces" aria-hidden="true">
          {STEPS.map((step) => {
            const done = isStepDone(step, menuItems, selectedDate, selectedTime, customer);
            return <HairFace key={step} hairstyle={done ? doneStyle : BALD} />;
          })}
        </div>
        <span className="sr-only">ステップ {currentStep}/3</span>
        <div className="confirm-text" aria-live="polite">
          <p className="confirm-menu">
            {menuItems.length > 0
              ? menuItems.map((m) => m.name).join("、")
              : "メニューを選んでください"}
          </p>
          {menuItems.length > 0 && (
            <p className="confirm-when">
              {selectedDate && selectedTime
                ? `${formatDateLabel(selectedDate)} ${selectedTime}`
                : "日時を選んでください"}
            </p>
          )}
        </div>
        {menuItems.length > 0 && (
          <p className="display confirm-price">¥{totalPrice.toLocaleString()}</p>
        )}
        <button
          type="button"
          className="btn-primary"
          disabled={!canConfirm}
          onClick={onConfirm}
        >
          予約内容を確認
        </button>
      </div>
    </div>
  );
});
