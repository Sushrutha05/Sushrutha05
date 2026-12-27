import { useEffect } from 'react';
import Portfolio from './site/Portfolio';

function getRedirectTarget(pathname, currentHash) {
  if (pathname === '/') return currentHash || '';
  if (pathname === '/projects' || pathname.startsWith('/projects/')) {
    return '#work';
  }
  if (pathname === '/contact' || pathname === '/contact/') {
    return '#contact';
  }
  return '';
}

export default function App() {
  useEffect(() => {
    const { pathname, hash } = window.location;
    let targetHash = hash;

    if (pathname !== '/') {
      targetHash = getRedirectTarget(pathname, hash);
      window.history.replaceState(null, '', `/${targetHash}`);
    }

    if (targetHash) {
      const id = targetHash.replace(/^#/, '');
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView();
        }
      });
    }
  }, []);

  return <Portfolio />;
}
