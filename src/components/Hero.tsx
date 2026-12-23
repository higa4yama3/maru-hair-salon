import { memo } from "react";
import { OwnerPortrait } from "./OwnerPortrait";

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
            <a className="hero-tel" href="tel:0120-000-000">
              <span>電話予約 10:00–19:00（火曜除く）</span>
              <span className="display">0120-000-000</span>
            </a>
          </div>
        </div>
        <OwnerPortrait />
      </div>
    </section>
  );
});
