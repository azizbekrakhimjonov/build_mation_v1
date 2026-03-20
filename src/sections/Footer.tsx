import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Footer.css';

type FooterProps = {
  currentLang: string;
};

export function Footer({ currentLang }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="section-inner footer__inner">
        <Link to={`/${currentLang}`} className="footer__logo">
          BUILD MATION
        </Link>
        <p className="footer__tagline">{t('footer.tagline')}</p>
        <p className="footer__contact">{t('footer.contact')}</p>
        <p className="footer__rights">{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
