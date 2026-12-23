import { memo } from "react";
import { DEFAULT_BUSINESS_HOURS } from "../constants/schedule";
import { STYLISTS } from "../constants/stylists";
import { formatBusinessHours } from "../utils/businessHours";

const CURRENT_YEAR = new Date().getFullYear();
const HOURS_LINES = formatBusinessHours(DEFAULT_BUSINESS_HOURS);

export const Footer = memo(function Footer() {
  return (
    <footer id="info" className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="display footer-logo">マル</p>
          <p>
            〒000-0000 東京都渋谷区○○ 1-2-3
            <br />
            木造ビル 2F
          </p>
          <p>
            <a href="tel:0120-000-000" aria-label="電話する: 0120-000-000">
              0120-000-000
            </a>
            <br />
            @maru_hair
          </p>
        </div>
        {STYLISTS.map((s) => (
          <section key={s.id} aria-labelledby={`stylist-${s.id}`}>
            <h2 id={`stylist-${s.id}`}>
              {s.name}
              <span>{s.role}</span>
            </h2>
            <p>{s.bio}</p>
            <p>得意なこと：{s.specialties.join("、")}</p>
          </section>
        ))}
        <section aria-labelledby="hours-heading">
          <h2 id="hours-heading">営業時間</h2>
          <ul>
            {HOURS_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
      <p className="wrap footer-copy">&copy; {CURRENT_YEAR} maru — DEMO SITE</p>
    </footer>
  );
});
