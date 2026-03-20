import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './Features.css';

const FEATURE_KEYS = ['tasks', 'materials', 'hierarchy', 'reports', 'mobile'] as const;

export function Features() {
  const { t } = useTranslation();

  return (
    <section className="features" id="features">
      <div className="section-inner">
        <div className="section-title">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {t('features.title')}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('features.subtitle')}
          </motion.p>
        </div>
        <motion.ul
          className="features__grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {FEATURE_KEYS.map((key) => (
            <motion.li
              key={key}
              className="features__item"
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            >
              <span className="features__dot" />
              <span>{t(`features.items.${key}`)}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
