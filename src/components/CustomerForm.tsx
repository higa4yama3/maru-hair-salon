import { memo, useCallback } from "react";
import { CustomerInfo, CustomerErrors } from "../types";

interface CustomerFormProps {
  readonly info: CustomerInfo;
  readonly errors: CustomerErrors;
  readonly onChange: (info: CustomerInfo) => void;
}

export const CustomerForm = memo(function CustomerForm({
  info,
  errors,
  onChange,
}: CustomerFormProps) {
  const handleNameChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...info, name: e.target.value }),
    [info, onChange]
  );

  const handlePhoneChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...info, phone: e.target.value }),
    [info, onChange]
  );

  const handleNoteChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...info, note: e.target.value }),
    [info, onChange]
  );

  return (
    <section id="customer" aria-labelledby="customer-heading">
      <div className="side-head">
        <h2 id="customer-heading">お名前と連絡先</h2>
      </div>
      <div className="fields">
        <div>
          <label className="input-label" htmlFor="customer-name">
            お名前
          </label>
          <input
            id="customer-name"
            name="name"
            className={`input-field ${errors.name ? "has-error" : ""}`}
            placeholder="山田 太郎"
            value={info.name}
            onChange={handleNameChange}
            autoComplete="name"
            maxLength={50}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          <div id="name-error" className="input-error" role="alert">
            {errors.name ?? ""}
          </div>
        </div>
        <div>
          <label className="input-label" htmlFor="customer-phone">
            電話番号
          </label>
          <input
            id="customer-phone"
            name="tel"
            className={`input-field ${errors.phone ? "has-error" : ""}`}
            type="tel"
            placeholder="090-1234-5678"
            value={info.phone}
            onChange={handlePhoneChange}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          <div id="phone-error" className="input-error" role="alert">
            {errors.phone ?? ""}
          </div>
        </div>
        <div>
          <label className="input-label" htmlFor="customer-note">
            備考（任意）
          </label>
          <input
            id="customer-note"
            name="note"
            className="input-field"
            placeholder="初めてです、前回と同じ感じで など"
            value={info.note}
            onChange={handleNoteChange}
            autoComplete="off"
            maxLength={500}
          />
        </div>
      </div>
    </section>
  );
});
