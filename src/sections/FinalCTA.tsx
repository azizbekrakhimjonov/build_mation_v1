import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './FinalCTA.css';

type FinalCTAProps = {
  onDemoClick: () => void;
};

export function FinalCTA({ onDemoClick }: FinalCTAProps) {
  const { t } = useTranslation();

  return (
    <section className="final-cta" id="final-cta">
      <div className="section-inner final-cta__inner">
        <motion.h2
          className="final-cta__title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t('finalCta.title')}
        </motion.h2>
        <motion.p
          className="final-cta__subtitle"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t('finalCta.subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <button type="button" className="final-cta__btn" onClick={onDemoClick}>
            {t('finalCta.cta')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
