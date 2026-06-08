import { personalInfo } from '../../data/resume';
import './Footer.scss';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">БТ</span>
          <span>{personalInfo.name}</span>
        </div>
        <p className="footer__copy">
          © {year} {personalInfo.name}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
