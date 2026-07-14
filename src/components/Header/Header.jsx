import { useState, useEffect } from 'react';
import { navLinks, personalInfo } from '../../data/resume';
import './Header.scss';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [generatingDocx, setGeneratingDocx] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  // Библиотеки генерации docx/PDF довольно тяжёлые — подгружаем их
  // отдельным чанком только по клику, чтобы не увеличивать основной бандл.
  const handleDownloadDocx = async () => {
    if (generatingDocx) return;
    setGeneratingDocx(true);
    try {
      const { downloadResumeDocx } = await import('../../utils/generateResumeDocx');
      await downloadResumeDocx();
    } finally {
      setGeneratingDocx(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      const { downloadResumePdf } = await import('../../utils/generateResumePdf');
      await downloadResumePdf();
    } finally {
      setGeneratingPdf(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#" className="header__logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <span className="header__logo-mark">БТ</span>
          <span className="header__logo-text">{personalInfo.name.split(' ')[0]}</span>
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button className="header__nav-link" onClick={() => handleNavClick(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__downloads no-print">
          <button
            type="button"
            className="header__download-btn"
            onClick={handleDownloadPdf}
            disabled={generatingPdf}
            aria-label="Скачать резюме в PDF"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{generatingPdf ? '…' : 'PDF'}</span>
          </button>

          <button
            type="button"
            className="header__download-btn"
            onClick={handleDownloadDocx}
            disabled={generatingDocx}
            aria-label="Скачать резюме в Word"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 2v6h6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 13l1.5 6L11 14l1.5 5L14 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{generatingDocx ? '…' : 'Word'}</span>
          </button>
        </div>

        <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="header__cta">
          Связаться
        </a>

        <button
          className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
