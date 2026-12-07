import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import type { ComponentType } from 'react';
import ServicosPage from './pages/ServicosPage';
import OticaBarataCuritiba from './pages/OticaBarataCuritiba';

function renderPage(Page: ComponentType, location: string) {
  const context: { helmet?: HelmetServerState } = {};
  const body = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={location}>
        <Page />
      </StaticRouter>
    </HelmetProvider>
  );
  const h = context.helmet;
  if (!h) throw new Error('Helmet SSR missing');
  return { body, head: h.title.toString() + h.meta.toString() + h.link.toString() + h.script.toString() };
}

export function renderServicos() {
  return renderPage(ServicosPage, '/servicos');
}

export function renderBarata() {
  return renderPage(OticaBarataCuritiba, '/otica-barata-curitiba');
}
