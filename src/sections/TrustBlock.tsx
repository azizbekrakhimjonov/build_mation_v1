import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './TrustBlock.css';

const BENEFIT_KEYS = ['one', 'two', 'three', 'four'] as const;

export function TrustBlock() {
  const { t } = useTranslation();

  return (
    <section className="trust" id="trust">
      <div className="section-inner">
        <div className="section-title">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {t('trust.title')}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('trust.tagline')}
          </motion.p>
        </div>
        <motion.ul
          className="trust__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {BENEFIT_KEYS.map((key) => (
            <motion.li
              key={key}
              className="trust__item"
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            >
              <span className="trust__check">✓</span>
              <span>{t(`trust.benefits.${key}`)}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
