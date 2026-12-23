import './CategoryFilter.css';

export function CategoryFilter({ categories, lang, activeCategory, onSelect }) {
  return (
    <nav className="category-filter" aria-label="Menu categories">
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`category-filter__btn ${
            activeCategory === cat.id ? 'category-filter__btn--active' : ''
          }`}
          onClick={() => onSelect(cat.id)}
        >
          {cat.label[lang]}
        </button>
      ))}
    </nav>
  );
}
