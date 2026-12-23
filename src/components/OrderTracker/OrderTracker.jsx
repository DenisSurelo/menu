import './OrderTracker.css';

export function OrderTracker({ order, stage, t, onNextStage, onClose }) {
  if (!order) return null;

  const progressPercent = (stage / 3) * 100;

  return (
    <section className="tracker" aria-label={t.trackerTitle}>
      <div className="tracker__head">
        <div>
          <span className="tracker__badge">
            {t.trackerOrderNum} #{order.id}
          </span>
          <h3 className="tracker__title">{t.trackerTitle}</h3>
          <p className="tracker__meta">
            <span>
              <strong>{t.trackerAddressLabel}</strong> {order.address}
            </span>
            <span>•</span>
            <span>{order.name}</span>
            <span>•</span>
            <span>{order.totalPrice} ₴</span>
          </p>
        </div>

        <div className="tracker__controls">
          {stage < 3 && (
            <button
              type="button"
              className="tracker__demo-btn"
              onClick={onNextStage}
            >
              {t.trackerNextBtn}
            </button>
          )}
          <button
            type="button"
            className="tracker__close-btn"
            onClick={onClose}
            aria-label="Close tracker"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="tracker__road-wrap">
        <div className="tracker__track">
          <div
            className="tracker__fill"
            style={{ width: `${progressPercent}%` }}
          />
          <div
            className="tracker__car"
            style={{ left: `${progressPercent}%` }}
            aria-hidden="true"
          >
            🚗
          </div>
        </div>

        <div className="tracker__steps">
          {t.trackerStages.map((label, idx) => {
            const isDone = idx < stage;
            const isCurrent = idx === stage;
            return (
              <div
                key={label}
                className={`tracker__step ${isDone ? 'is-done' : ''} ${
                  isCurrent ? 'is-current' : ''
                }`}
              >
                <span className="tracker__dot">{idx + 1}</span>
                <span className="tracker__step-label">{label}</span>
                {idx === 2 && isCurrent && (
                  <span className="tracker__eta">
                    {t.trackerEtaLabel} {t.trackerEtaValue}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {stage === 3 && (
        <p className="tracker__done-banner">{t.trackerDoneMsg}</p>
      )}
    </section>
  );
}
