import { memo } from "react";
import { DEFAULT_BUSINESS_HOURS } from "../constants/schedule";
import { formatBusinessHours } from "../utils/businessHours";
import { OwnerPortrait } from "./OwnerPortrait";

// Calls are taken during business hours, so both come from the same schedule
const PHONE_HOURS = formatBusinessHours(DEFAULT_BUSINESS_HOURS);

interface HeroProps {
  readonly onReserve: () => void;
}

export const Hero = memo(function Hero({ onReserve }: HeroProps) {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 className="display">マル</h1>
          <p className="hero-lead">
            木造ビルの2階で、
            <br />
            髭と長髪のゴロウが切っています。
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-round" onClick={onReserve}>
              予約する
            </button>
            <div className="hero-tel">
              <a href="tel:0120-000-000">
                <span>電話予約</span>
                <span className="display">0120-000-000</span>
              </a>
              <ul aria-label="電話の受付時間">
                {PHONE_HOURS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <OwnerPortrait />
      </div>
    </section>
  );
});
