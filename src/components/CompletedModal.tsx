import { memo, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useDialogFocus } from "../hooks/useDialogFocus";
import { OwnerPortrait } from "./OwnerPortrait";

interface CompletedModalProps {
  readonly onClose: () => void;
}

export const CompletedModal = memo(function CompletedModal({
  onClose,
}: CompletedModalProps) {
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
      aria-labelledby="completed-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        ref={dialogRef}
        className="modal-content completed"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <OwnerPortrait />
        <h2 id="completed-title" className="display">
          ご予約ありがとうございます
        </h2>
        <p>当日お会いできることを楽しみにしています。</p>
        <p className="completed-note">※ デモサイトのため、実際の予約は行われません</p>
        <button type="button" className="btn-primary" onClick={onClose}>
          閉じる
        </button>
      </motion.div>
    </motion.div>
  );
});
