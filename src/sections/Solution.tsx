import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './Solution.css';

const ROLES = ['rahbar', 'prorab', 'omborchi', 'usta', 'taminotchi'] as const;

export function Solution() {
  const { t } = useTranslation();

  return (
    <section className="solution" id="solution">
      <div className="section-inner">
        <div className="section-title">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {t('solution.title')}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('solution.subtitle')}
          </motion.p>
          <motion.p className="solution__tagline" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('solution.tagline')}
          </motion.p>
        </div>
        <motion.div
          className="solution__flow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="solution__center">BUILD MATION</div>
          <div className="solution__roles">
            {ROLES.map((role, i) => (
              <div key={role} className="solution__role" style={{ '--i': i } as React.CSSProperties}>
                <span>{t(`solution.roles.${role}`)}</span>
              </div>
            ))}
          </div>
          <div className="solution__arrows" aria-hidden>
            {ROLES.map((_, i) => (
              <div key={i} className="solution__arrow" style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
