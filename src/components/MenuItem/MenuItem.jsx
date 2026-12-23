import './MenuItem.css';

export function MenuItem({ item, lang, t, onAdd }) {
  const name = item.name[lang];
  const description = item.description[lang];
  const weight = item.weight[lang];
  const tag = item.tag ? item.tag[lang] : null;

  return (
    <article className="menu-item">
      <div className="menu-item__media">
        <img
          src={item.image}
          alt={name}
          className="menu-item__img"
          loading="lazy"
        />
        {tag && <span className="menu-item__tag">{tag}</span>}
      </div>

      <div className="menu-item__body">
        <div className="menu-item__top">
          <h3 className="menu-item__title">{name}</h3>
          <span className="menu-item__weight">{weight}</span>
        </div>

        <p className="menu-item__desc">{description}</p>

        <div className="menu-item__bottom">
          <span className="menu-item__price">{item.price} ₴</span>
          <button
            type="button"
            className="menu-item__add"
            onClick={() => onAdd(item)}
          >
            {t.addBtn}
          </button>
        </div>
      </div>
    </article>
  );
}
