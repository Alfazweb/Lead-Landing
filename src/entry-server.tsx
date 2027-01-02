import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { GrowthryxSite } from './components/GrowthryxSite';
import { matchRoute, renderHeadTags, SEO_ROUTES } from './data/seoRoutes';

export { SEO_ROUTES };

export function renderRoute(pathname: string): { html: string; head: string } {
  const meta = matchRoute(pathname);
  const html = renderToString(
    <StrictMode>
      <GrowthryxSite initialPath={meta.path} />
    </StrictMode>,
  );
  const head = renderHeadTags(meta);
  return { html, head };
}
