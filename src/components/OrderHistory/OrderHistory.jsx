import './OrderHistory.css';

export function OrderHistory({ orders, lang, t, onRepeatOrder }) {
  if (orders.length === 0) {
    return (
      <section className="orders-empty">
        <h2>{t.ordersTitle}</h2>
        <p>{t.ordersEmpty}</p>
      </section>
    );
  }

  return (
    <section className="orders" aria-label={t.ordersTitle}>
      <h2 className="orders__title">{t.ordersTitle}</h2>

      <div className="orders__list">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <div className="order-card__head">
              <div>
                <span className="order-card__num">
                  {t.trackerOrderNum} #{order.id}
                </span>
                <span className="order-card__date">
                  {new Date(order.createdAt).toLocaleString(
                    lang === 'ua' ? 'uk-UA' : lang === 'ru' ? 'ru-RU' : 'en-US',
                    {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    }
                  )}
                </span>
              </div>
              <strong className="order-card__price">{order.totalPrice} ₴</strong>
            </div>

            <div className="order-card__meta">
              <span>{order.address}</span>
              <span>•</span>
              <span>{order.deliveryTime}</span>
              <span>•</span>
              <span>
                {order.paymentMethod === 'card'
                  ? t.ordersPayCard
                  : t.ordersPayCash}
              </span>
            </div>

            <ul className="order-card__items">
              {order.items.map((item) => {
                const itemName =
                  typeof item.name === 'object' ? item.name[lang] : item.name;
                return (
                  <li key={item.id}>
                    <span>
                      {itemName} × {item.quantity}
                    </span>
                    <span>{item.price * item.quantity} ₴</span>
                  </li>
                );
              })}
            </ul>

            <div className="order-card__footer">
              <button
                type="button"
                className="order-card__repeat"
                onClick={() => onRepeatOrder(order.items)}
              >
                {t.ordersRepeat}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
