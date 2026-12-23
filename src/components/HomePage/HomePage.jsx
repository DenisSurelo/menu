import { RESTAURANT_INFO } from '../../data/menuData';
import { MenuItem } from '../MenuItem/MenuItem';
import './HomePage.css';

export function HomePage({ lang, t, featuredItems, onAdd, onGoToMenu }) {
  return (
    <div className="home">
      <section className="hero">
        <img
          src={RESTAURANT_INFO.heroImage}
          alt={RESTAURANT_INFO.name}
          className="hero__bg"
        />
        <div className="hero__overlay" />
        <div className="hero__content">
          <span className="hero__eyebrow">{t.heroEyebrow}</span>
          <h2 className="hero__title">{RESTAURANT_INFO.name}</h2>
          <p className="hero__subtitle">{t.heroTagline}</p>
          <div className="hero__actions">
            <button type="button" className="hero__cta" onClick={onGoToMenu}>
              {t.heroCta}
            </button>
          </div>
          <div className="hero__meta">
            <span>{t.heroAddress}</span>
            <span>•</span>
            <span>{t.heroHours}</span>
            <span>•</span>
            <span>{RESTAURANT_INFO.phone}</span>
          </div>
        </div>
      </section>

      <section className="home__section">
        <div className="home__section-head">
          <div>
            <h3 className="home__section-title">{t.featuredTitle}</h3>
            <p className="home__section-sub">{t.featuredSub}</p>
          </div>
          <button type="button" className="home__link-btn" onClick={onGoToMenu}>
            {t.allMenuBtn}
          </button>
        </div>

        <div className="home__featured-grid">
          {featuredItems.map((item) => (
            <MenuItem key={item.id} item={item} lang={lang} t={t} onAdd={onAdd} />
          ))}
        </div>
      </section>

      <section className="home__highlights">
        {t.highlights.map((block) => (
          <div key={block.title} className="home__highlight-card">
            <h4>{block.title}</h4>
            <p>{block.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
