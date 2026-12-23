import './Footer.css';

export function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>© {new Date().getFullYear()} La Tavola</span>
        <span>{t.footerHours}</span>
      </div>
    </footer>
  );
}
