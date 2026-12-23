import './CartDrawer.css';

export function CartDrawer({
  isOpen,
  lang,
  t,
  items,
  totalPrice,
  user,
  onOpenAuth,
  onProceedToCheckout,
  onClose,
  onAdd,
  onRemove,
  onClear,
}) {
  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label={t.cartTitle}
      >
        <div className="cart-drawer__header">
          <h2>{t.cartTitle}</h2>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer__body">
          {!user && items.length > 0 && (
            <div className="cart-drawer__auth-hint">
              <span>{t.cartAuthHint}</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
              >
                {t.loginBtn}
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <p className="cart-drawer__empty">{t.cartEmpty}</p>
          ) : (
            <ul className="cart-drawer__list">
              {items.map((item) => {
                const itemName =
                  typeof item.name === 'object' ? item.name[lang] : item.name;
                return (
                  <li key={item.id} className="cart-drawer__item">
                    <img
                      src={item.image}
                      alt={itemName}
                      className="cart-drawer__item-img"
                    />
                    <div className="cart-drawer__item-info">
                      <div className="cart-drawer__item-name">{itemName}</div>
                      <div className="cart-drawer__item-price">
                        {item.price} ₴ × {item.quantity}
                      </div>
                    </div>
                    <div className="cart-drawer__controls">
                      <button type="button" onClick={() => onRemove(item.id)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onAdd(item)}>
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total">
              <span>{t.cartTotal}</span>
              <strong>{totalPrice} ₴</strong>
            </div>
            <div className="cart-drawer__actions">
              <button
                type="button"
                className="cart-drawer__clear"
                onClick={onClear}
              >
                {t.cartClear}
              </button>
              <button
                type="button"
                className="cart-drawer__submit"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
              >
                {t.cartCheckout}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
