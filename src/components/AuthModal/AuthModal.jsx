import { useState } from 'react';
import './AuthModal.css';

export function AuthModal({ isOpen, t, onClose, onRegister, onLogin }) {
  const [mode, setMode] = useState('register');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError(t.authErrRequired);
      return;
    }

    if (mode === 'register') {
      if (!name.trim() || !phone.trim()) {
        setError(t.authErrNamePhone);
        return;
      }
      if (password.length < 4) {
        setError(t.authErrPassLen);
        return;
      }
      const res = onRegister({ name, email, phone, password });
      if (!res.ok) {
        setError(t.authErrExists);
        return;
      }
    } else {
      const res = onLogin({ email, password });
      if (!res.ok) {
        setError(t.authErrInvalid);
        return;
      }
    }

    resetForm();
    onClose();
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'register' ? t.authRegisterTitle : t.authLoginTitle}
      >
        <div className="auth-modal__header">
          <h2>{mode === 'register' ? t.authRegisterTitle : t.authLoginTitle}</h2>
          <button
            type="button"
            className="auth-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="auth-modal__tabs">
          <button
            type="button"
            className={mode === 'register' ? 'is-active' : ''}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            {t.authRegisterTab}
          </button>
          <button
            type="button"
            className={mode === 'login' ? 'is-active' : ''}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            {t.authLoginTab}
          </button>
        </div>

        <form className="auth-modal__form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <label className="auth-modal__field">
                <span>{t.authName}</span>
                <input
                  type="text"
                  placeholder="Олена"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="auth-modal__field">
                <span>{t.authPhone}</span>
                <input
                  type="tel"
                  placeholder="+38 (067) 000-00-00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </>
          )}

          <label className="auth-modal__field">
            <span>{t.authEmail}</span>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="auth-modal__field">
            <span>{t.authPassword}</span>
            <input
              type="password"
              placeholder={t.authPasswordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <p className="auth-modal__error">{error}</p>}

          <button type="submit" className="auth-modal__submit">
            {mode === 'register' ? t.authCreateBtn : t.authEnterBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
