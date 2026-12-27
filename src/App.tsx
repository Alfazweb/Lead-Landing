import { useEffect, useState } from 'react';
import { GrowthryxSite } from './components/GrowthryxSite';
import { SeoAgentConsole } from './components/SeoAgentConsole';

export function App() {
  const [isSeoAdmin, setIsSeoAdmin] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#seo-admin',
  );

  useEffect(() => {
    const onHash = () => setIsSeoAdmin(window.location.hash === '#seo-admin');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (isSeoAdmin) {
    return (
      <SeoAgentConsole
        onExit={() => {
          window.location.hash = '';
          setIsSeoAdmin(false);
        }}
      />
    );
  }

  return <GrowthryxSite />;
}

export default App;
