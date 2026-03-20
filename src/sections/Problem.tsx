import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './Problem.css';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function Problem() {
  const { t } = useTranslation();
  const keys = ['control', 'workers', 'materials'] as const;

  return (
    <section className="problem" id="problem">
      <div className="section-inner">
        <div className="section-title">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {t('problem.title')}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t('problem.subtitle')}
          </motion.p>
        </div>
        <motion.div
          className="problem__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {keys.map((key) => (
            <motion.article key={key} className="problem__card" variants={item}>
              <div className="problem__icon">
                <ProblemIcon type={key} />
              </div>
              <h3 className="problem__title">{t(`problem.items.${key}.title`)}</h3>
              <p className="problem__desc">{t(`problem.items.${key}.desc`)}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProblemIcon({ type }: { type: 'control' | 'workers' | 'materials' }) {
  if (type === 'control') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M16 4v24M4 16h24M8 8l16 16M24 8L8 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'workers') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="10" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M8 26c0-4 4-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect x="6" y="8" width="12" height="16" rx="1" stroke="currentColor" strokeWidth="2" />
      <path d="M18 12h8v4h-8zM18 20h6v2h-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
