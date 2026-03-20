import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './Hero.css';

type HeroProps = {
  onDemoClick: () => void;
};

export function Hero({ onDemoClick }: HeroProps) {
  const { t } = useTranslation();

  return (
    <section className="hero" id="hero">
      <div className="hero__bg" aria-hidden>
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__blob hero__blob--3" />
      </div>
      <div className="section-inner hero__inner">
        <motion.span
          className="hero__badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {t('hero.badge')}
        </motion.span>
        <motion.h1
          className="hero__headline"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          {t('hero.headline')}
        </motion.h1>
        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {t('hero.tagline')}
        </motion.p>
        <motion.p
          className="hero__subheadline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          {t('hero.subheadline')}
        </motion.p>
        <motion.div
          className="hero__cta-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          <button type="button" className="hero__cta" onClick={onDemoClick}>
            <span>{t('hero.cta')}</span>
            <svg className="hero__cta-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
