import { memo, useState, useMemo } from "react";
import { MenuItem, CategoryFilter } from "../types";
import { MENU, CATEGORIES, CATEGORY_LABELS } from "../constants/menu";
import { BALD, HAIRSTYLES } from "../constants/hairstyles";
import { HairFace } from "./HairFace";

const MAX_MENU_ITEMS = 4;

interface MenuSectionProps {
  readonly selectedItems: readonly MenuItem[];
  readonly onToggle: (item: MenuItem) => void;
}

export const MenuSection = memo(function MenuSection({
  selectedItems,
  onToggle,
}: MenuSectionProps) {
  const [cat, setCat] = useState<CategoryFilter>("ALL");

  const filtered = useMemo(
    () => (cat === "ALL" ? MENU : MENU.filter((m) => m.category === cat)),
    [cat]
  );

  const isAtLimit = selectedItems.length >= MAX_MENU_ITEMS;

  return (
    <section id="menu" className="wrap menu" aria-labelledby="menu-heading">
      <div className="section-head">
        <h2 id="menu-heading" className="display">
          どんな頭にする？
        </h2>
        <p aria-live="polite">
          {MAX_MENU_ITEMS}つまで組み合わせられます
          {selectedItems.length > 0 && `（いま${selectedItems.length}つ）`}
        </p>
      </div>

      <div className="cat-tabs" role="group" aria-label="メニューカテゴリで絞り込む">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className="cat-tab"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
          >
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      <div
        className="menu-grid"
        role="group"
        aria-label={`メニュー一覧（最大${MAX_MENU_ITEMS}つまで選択）`}
      >
        {filtered.map((item) => {
          const isSelected = selectedItems.some((s) => s.id === item.id);
          return (
            <button
              key={item.id}
              type="button"
              className="menu-item"
              onClick={() => onToggle(item)}
              disabled={isAtLimit && !isSelected}
              aria-pressed={isSelected}
            >
              <HairFace hairstyle={HAIRSTYLES[item.id] ?? BALD} />
              <span className="menu-text">
                <span className="menu-name">{item.name}</span>
                <span className="menu-desc">{item.description}</span>
              </span>
              <span className="menu-price">
                ¥{item.price.toLocaleString()}
                <span className="menu-min">{item.duration}分</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
