import { useCallback } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { PageMeta } from './components/PageMeta';
import { Hero } from './sections/Hero';
import { Problem } from './sections/Problem';
import { Solution } from './sections/Solution';
import { Features } from './sections/Features';
import { Workflow } from './sections/Workflow';
import { DemoForm } from './sections/DemoForm';
import { TrustBlock } from './sections/TrustBlock';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './sections/Footer';
import { useLanguageFromPath } from './hooks/useLanguageFromPath';
const VALID_LANGS = ['uz', 'ru', 'en'];

function Landing() {
  const currentLang = useLanguageFromPath();
  const scrollToDemo = useCallback(() => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <PageMeta />
      <Header currentLang={currentLang} onDemoClick={scrollToDemo} />
      <main>
        <Hero onDemoClick={scrollToDemo} />
        <Problem />
        <Solution />
        <Features />
        <Workflow />
        <DemoForm />
        <TrustBlock />
        <FinalCTA onDemoClick={scrollToDemo} />
      </main>
      <Footer currentLang={currentLang} />
    </>
  );
}

function LangRoute() {
  const { lang } = useParams<{ lang: string }>();
  if (lang && VALID_LANGS.includes(lang)) {
    return <Landing />;
  }
  return <Navigate to="/uz" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/uz" replace />} />
      <Route path="/:lang" element={<LangRoute />} />
      <Route path="*" element={<Navigate to="/uz" replace />} />
    </Routes>
  );
}
