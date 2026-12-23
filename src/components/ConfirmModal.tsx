import { memo, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useDialogFocus } from "../hooks/useDialogFocus";
import { BookingData } from "../types";
import { BALD, HAIRSTYLES } from "../constants/hairstyles";
import { timeToMinutes, minutesToTime } from "../utils/availability";
import { formatDateLabel } from "../utils/formatDate";
import { HairFace } from "./HairFace";

interface ConfirmModalProps {
  readonly data: BookingData;
  readonly onClose: () => void;
  readonly onConfirm: () => void;
}

export const ConfirmModal = memo(function ConfirmModal({
  data,
  onClose,
  onConfirm,
}: ConfirmModalProps) {
  const { menuItems, date, time, customer } = data;
  const totalPrice = menuItems.reduce((s, m) => s + m.price, 0);
  const totalDuration = menuItems.reduce((s, m) => s + m.duration, 0);
  const endTime = time ? minutesToTime(timeToMinutes(time) + totalDuration) : null;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const dialogRef = useDialogFocus<HTMLDivElement>();

  return (
    <motion.div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        ref={dialogRef}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="閉じる">
          ×
        </button>
        <div className="modal-faces" aria-hidden="true">
          {menuItems.map((m) => (
            <HairFace key={m.id} hairstyle={HAIRSTYLES[m.id] ?? BALD} />
          ))}
        </div>
        <h2 id="confirm-title" className="display">
          ご予約内容
        </h2>

        <dl className="summary">
          <div>
            <dt>日時</dt>
            <dd>
              {date ? formatDateLabel(date) : ""} {time}
              {endTime ? `〜${endTime}` : ""}
            </dd>
          </div>
          {menuItems.map((m) => (
            <div key={m.id}>
              <dt>{m.name}</dt>
              <dd>¥{m.price.toLocaleString()}</dd>
            </div>
          ))}
          <div className="summary-total">
            <dt>
              合計<span>{totalDuration}分</span>
            </dt>
            <dd className="display">¥{totalPrice.toLocaleString()}</dd>
          </div>
          <div>
            <dt>お名前</dt>
            <dd>{customer.name}</dd>
          </div>
          <div>
            <dt>電話番号</dt>
            <dd>{customer.phone}</dd>
          </div>
          {customer.note && (
            <div className="summary-note">
              <dt>備考</dt>
              <dd>{customer.note}</dd>
            </div>
          )}
        </dl>

        <button type="button" className="btn-primary btn-wide" onClick={onConfirm}>
          予約を確定する
        </button>
      </motion.div>
    </motion.div>
  );
});
