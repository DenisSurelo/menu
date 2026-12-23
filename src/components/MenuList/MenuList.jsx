import { MenuItem } from '../MenuItem/MenuItem';
import './MenuList.css';

export function MenuList({ items, lang, t, onAdd }) {
  if (items.length === 0) {
    return <p className="menu-list__empty">{t.emptyMenu}</p>;
  }

  return (
    <section className="menu-list" aria-label="Menu items">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} lang={lang} t={t} onAdd={onAdd} />
      ))}
    </section>
  );
}
