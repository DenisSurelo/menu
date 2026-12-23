import { useState, useEffect } from 'react';
import './CheckoutModal.css';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export function CheckoutModal({
  isOpen,
  t,
  user,
  totalPrice,
  onClose,
  onConfirmOrder,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(user?.name || '');
      setPhone(user?.phone || '');
      setDeliveryTime(t.checkoutTimeOptions[0]);
      setError('');
    }
  }, [isOpen, user, t]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError(t.checkoutErrFields);
      return;
    }

    if (paymentMethod === 'card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (
        cleanCard.length < 16 ||
        cardExpiry.length < 5 ||
        cardCvv.length < 3 ||
        !cardHolder.trim()
      ) {
        setError(t.checkoutErrCard);
        return;
      }
    }

    onConfirmOrder({
      id: Math.floor(1000 + Math.random() * 9000),
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      deliveryTime,
      paymentMethod,
      totalPrice,
    });
    onClose();
  };

  return (
    <div className="checkout-overlay" onClick={onClose}>
      <div
        className="checkout-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.checkoutTitle}
      >
        <div className="checkout-modal__header">
          <h2>{t.checkoutTitle}</h2>
          <button
            type="button"
            className="checkout-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form className="checkout-modal__form" onSubmit={handleSubmit}>
          <div className="checkout-modal__grid">
            <label className="checkout-modal__field">
              <span>{t.checkoutName}</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="checkout-modal__field">
              <span>{t.checkoutPhone}</span>
              <input
                type="tel"
                placeholder="+38 (067) 000-00-00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>

          <label className="checkout-modal__field">
            <span>{t.checkoutAddress}</span>
            <input
              type="text"
              placeholder={t.checkoutAddressPlaceholder}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </label>

          <label className="checkout-modal__field">
            <span>{t.checkoutTime}</span>
            <select
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
            >
              {t.checkoutTimeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <div className="checkout-modal__payment">
            <span className="checkout-modal__label">{t.checkoutPayment}</span>
            <div className="checkout-modal__pay-tabs">
              <button
                type="button"
                className={paymentMethod === 'card' ? 'is-active' : ''}
                onClick={() => setPaymentMethod('card')}
              >
                💳 {t.payCard}
              </button>
              <button
                type="button"
                className={paymentMethod === 'cash' ? 'is-active' : ''}
                onClick={() => setPaymentMethod('cash')}
              >
                💵 {t.payCash}
              </button>
            </div>
          </div>

          {paymentMethod === 'card' && (
            <div className="checkout-card-box">
              <label className="checkout-modal__field">
                <span>{t.cardNumber}</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="4149 0000 0000 0000"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                />
              </label>

              <div className="checkout-modal__grid">
                <label className="checkout-modal__field">
                  <span>{t.cardExpiry}</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="12/28"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  />
                </label>

                <label className="checkout-modal__field">
                  <span>{t.cardCvv}</span>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={3}
                    placeholder="123"
                    value={cardCvv}
                    onChange={(e) =>
                      setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))
                    }
                  />
                </label>
              </div>

              <label className="checkout-modal__field">
                <span>{t.cardHolder}</span>
                <input
                  type="text"
                  placeholder="OLENA KOVALENKO"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                />
              </label>
            </div>
          )}

          {error && <p className="checkout-modal__error">{error}</p>}

          <div className="checkout-modal__footer">
            <div className="checkout-modal__sum">
              <span>{t.cartTotal}</span>
              <strong>{totalPrice} ₴</strong>
            </div>
            <button type="submit" className="checkout-modal__submit">
              {t.checkoutSubmit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
