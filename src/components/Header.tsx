import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Language } from '../i18n';
import appLogo from '../assets/app_logo.png';
import './Header.css';

const LANGS: { code: Language; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

type HeaderProps = {
  currentLang: Language;
  onDemoClick: () => void;
};

export function Header({ currentLang, onDemoClick }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <motion.header
      className="header"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="header__inner">
        <Link to={`/${currentLang}`} className="header__logo" aria-label="BUILD MATION">
          <img src={appLogo} alt="BUILD MATION" className="header__logo-img" />
        </Link>
        <nav className="header__nav">
          <div className="header__lang">
            {LANGS.map(({ code, label }) => (
              <Link
                key={code}
                to={`/${code}`}
                className={`header__lang-link ${currentLang === code ? 'header__lang-link--active' : ''}`}
                aria-current={currentLang === code ? 'true' : undefined}
              >
                {label}
              </Link>
            ))}
          </div>
          <button type="button" className="header__cta" onClick={onDemoClick}>
            {t('nav.demo')}
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
