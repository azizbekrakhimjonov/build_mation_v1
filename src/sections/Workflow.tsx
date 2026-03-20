import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './Workflow.css';

const STEPS = ['1', '2', '3', '4'] as const;

export function Workflow() {
  const { t } = useTranslation();

  return (
    <section className="workflow" id="workflow">
      <div className="section-inner">
        <div className="section-title">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {t('workflow.title')}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('workflow.subtitle')}
          </motion.p>
        </div>
        <motion.ol
          className="workflow__steps"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {STEPS.map((step) => (
            <motion.li
              key={step}
              className="workflow__step"
              variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
            >
              <span className="workflow__num">{step}</span>
              <span className="workflow__label">{t(`workflow.steps.${step}`)}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
