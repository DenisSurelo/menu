import { LANGUAGES } from '../../i18n/translations';
import './Header.css';

export function Header({
  lang,
  onChangeLang,
  t,
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  user,
  onOpenAuth,
  onLogout,
}) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <button
            type="button"
            className="header__brand"
            onClick={() => onNavigate('home')}
          >
            <span className="header__title">La Tavola</span>
            <span className="header__subtitle">{t.brandSubtitle}</span>
          </button>

          <nav className="header__nav" aria-label="Main navigation">
            <button
              type="button"
              className={`header__nav-btn ${activePage === 'home' ? 'is-active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              {t.navHome}
            </button>
            <button
              type="button"
              className={`header__nav-btn ${activePage === 'menu' ? 'is-active' : ''}`}
              onClick={() => onNavigate('menu')}
            >
              {t.navMenu}
            </button>
            <button
              type="button"
              className={`header__nav-btn ${activePage === 'orders' ? 'is-active' : ''}`}
              onClick={() => onNavigate('orders')}
            >
              {t.navOrders}
            </button>
          </nav>
        </div>

        <div className="header__actions">
          <div className="header__lang" role="group" aria-label="Language">
            {LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                className={`header__lang-btn ${lang === code ? 'is-active' : ''}`}
                onClick={() => onChangeLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="header__search"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (activePage !== 'menu') onNavigate('menu');
            }}
            aria-label={t.searchPlaceholder}
          />

          {user ? (
            <div className="header__user">
              <span className="header__user-name" title={user.email}>
                {user.name}
              </span>
              <button
                type="button"
                className="header__logout-btn"
                onClick={onLogout}
              >
                {t.logoutBtn}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="header__auth-btn"
              onClick={onOpenAuth}
            >
              {t.loginBtn}
            </button>
          )}

          <button type="button" className="header__cart-btn" onClick={onOpenCart}>
            {t.cartBtn}{' '}
            {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
