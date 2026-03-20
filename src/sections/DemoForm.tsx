import { useState } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import './DemoForm.css';

const ROLE_KEYS = ['director', 'foreman', 'storekeeper', 'master', 'supplier', 'other'] as const;

export function DemoForm() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/.netlify/functions/submit-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          company: company.trim() || undefined,
          role: role || undefined,
          date: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Submit failed');
      setStatus('success');
      setName('');
      setPhone('');
      setCompany('');
      setRole('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="demo-section" id="demo">
      <div className="section-inner demo-section__inner">
        <motion.div
          className="demo-section__header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="demo-section__title">{t('demo.title')}</h2>
          <p className="demo-section__subtitle">{t('demo.subtitle')}</p>
        </motion.div>
        <motion.div
          className="demo-form-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {status === 'success' ? (
            <div className="demo-form-success" role="alert">
              {t('demo.success')}
            </div>
          ) : (
            <form className="demo-form" onSubmit={handleSubmit}>
              <label className="demo-form__label">
                <span>{t('demo.form.name')}</span>
                <input
                  type="text"
                  className="demo-form__input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
              </label>
              <label className="demo-form__label">
                <span>{t('demo.form.phone')}</span>
                <input
                  type="tel"
                  className="demo-form__input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoComplete="tel"
                />
              </label>
              <label className="demo-form__label">
                <span>{t('demo.form.company')}</span>
                <input
                  type="text"
                  className="demo-form__input"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  autoComplete="organization"
                />
              </label>
              <label className="demo-form__label">
                <span>{t('demo.form.role')}</span>
                <select
                  className="demo-form__input demo-form__select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">{t('demo.form.rolePlaceholder')}</option>
                  {ROLE_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t(`roles.${key}`)}
                    </option>
                  ))}
                </select>
              </label>
              {status === 'error' && (
                <p className="demo-form__error" role="alert">
                  {t('demo.error')}
                </p>
              )}
              <button type="submit" className="demo-form__submit" disabled={status === 'loading'}>
                {status === 'loading' ? '...' : t('demo.form.submit')}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
