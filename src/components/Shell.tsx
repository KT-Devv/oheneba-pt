import { Suspense, useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navigation, Footer } from './Layout';
import { applyPageMeta } from '@/lib/seo';

/** React Router keeps the previous scroll position on navigation; reset it (or honour #hash links). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

/** App chrome: navigation, footer and per-page metadata. */
export default function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    applyPageMeta(pathname);
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      <Navigation />
      <main id="main-content">
        <Suspense fallback={<div aria-busy="true" className="wrap min-h-screen pt-40">Loading…</div>}>{children}</Suspense>
      </main>
      <Footer />
    </>
  );
}
