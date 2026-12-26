import EditorialHero from '../components/EditorialHero';
import VisitGuide from '../components/VisitGuide';
import { useState, useEffect, Suspense } from 'react';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import DesktopHeroSlider from '../components/DesktopHeroSlider';
import MarqueeBar from '../components/MarqueeBar';
import About from '../components/About';
import Services from '../components/Services';
import Products from '../components/Products';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Instagram from '../components/Instagram';
import Footer from '../components/Footer';

import SEO from '../components/SEO';
import InfiniteNeighborhoodSlider from '../components/InfiniteNeighborhoodSlider';
import VisiofficeSection from '../components/VisiofficeSection';
import PrescriptionNotice from '../components/PrescriptionNotice';
import NeighborhoodsSection from '../components/NeighborhoodsSection';
import TipsSection from '../components/HealthTipsSection';
import WhatsAppFloat from '../components/WhatsAppFloat';
import FloatingButtonsGroup from '../components/FloatingButtonsGroup';
import FAQCTASection from '../components/FAQCTASection';
import { createOrganizationSchema, createWebsiteSchema, createLocalBusinessSchema } from '../utils/schemas';

// Simple error boundary component
const ErrorBoundary = ({ children, fallback, componentName }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const errorHandler = (error) => {
      console.error(`Error in component ${componentName}:`, error);
      setHasError(true);
      return true;
    };

    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, [componentName]);

  if (hasError) {
    return fallback || <div className="p-4 text-destructive">Error loading {componentName}</div>;
  }

  return children;
};

// Component loader with error handling
const ComponentLoader = ({ component: Component, name }) => {
  return (
    <ErrorBoundary 
      componentName={name} 
      fallback={<div className="p-4 text-destructive">Error loading {name}</div>}
    >
      <Suspense fallback={<div className="p-4">Loading {name}...</div>}>
        <Component />
      </Suspense>
    </ErrorBoundary>
  );
};

const Index = () => {
  const [pageError, setPageError] = useState(null);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationSchema(),
      createWebsiteSchema(),
      createLocalBusinessSchema("Pinheirinho")
    ]
  };

  // Observação: o viewport não é sobrescrito aqui de propósito.
  // Bloquear o zoom (`user-scalable=no`) prejudica a acessibilidade do
  // público da melhor idade e penaliza a nota de acessibilidade/SEO.


  useEffect(() => {
    const handleGlobalError = (event) => {
      console.error("Global error:", event.error);
      setPageError(event.error?.message || "Unknown error occurred");
      event.preventDefault();
    };

    window.addEventListener('error', handleGlobalError);
    return () => window.removeEventListener('error', handleGlobalError);
  }, []);

  if (pageError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center p-8 max-w-md">
          <h2 className="text-2xl font-bold text-destructive mb-4">Oops! Algo deu errado.</h2>
          <p className="text-muted-foreground mb-6">{pageError}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-all"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO 
         title="Ótica em Curitiba | Ótica Gouveia — Óculos de Grau, Sol e Lentes"
         description="Ótica em Curitiba na Rua Nicola Pellanda, 1286, no Pinheirinho: óculos de grau, óculos de sol e lentes de contato. Atendemos o Pinheirinho, o Sítio Cercado, o Xaxim e região."
         keywords="ótica em curitiba, ótica gouveia, ótica umbará, ótica pinheirinho, óculos grau curitiba, óculos sol curitiba, lentes contato curitiba"
         canonicalUrl="/"
        structuredData={combinedSchema}
        ogType="website"
      />
      
      <Navbar />

      
      <main id="main-content" className="gv-home">
      <EditorialHero />
      <section id="products">
        <ErrorBoundary componentName="Products" fallback={<div className="p-4">Error</div>}>
          <Products />
        </ErrorBoundary>
      </section>
      <section id="about">
        <ErrorBoundary componentName="About" fallback={<div className="p-4">Error</div>}>
          <About />
        </ErrorBoundary>
      </section>
      
      <section id="services">
        <ErrorBoundary componentName="Services" fallback={<div className="p-4">Error</div>}>
          <Services />
        </ErrorBoundary>
      </section>

      <ErrorBoundary componentName="VisiofficeSection" fallback={<div className="p-4">Error</div>}>
        <VisiofficeSection />
      </ErrorBoundary>

      <PrescriptionNotice />
      


      
      <VisitGuide eyebrow="LOJA NA RUA NICOLA PELLANDA" />
      <InfiniteNeighborhoodSlider />
      
      <ErrorBoundary componentName="Testimonials" fallback={<div className="p-4">Error</div>}>
        <Testimonials />
      </ErrorBoundary>

      <ErrorBoundary componentName="TipsSection" fallback={<div className="p-4">Error</div>}>
        <TipsSection />
      </ErrorBoundary>

      <ErrorBoundary componentName="FAQCTASection" fallback={<div className="p-4">Error</div>}>
        <FAQCTASection />
      </ErrorBoundary>
      
      <section id="contact">
        <ErrorBoundary componentName="Contact" fallback={<div className="p-4">Error</div>}>
          <Contact />
        </ErrorBoundary>
      </section>
      
      <ErrorBoundary componentName="Instagram" fallback={<div className="p-4">Error</div>}>
        <Instagram />
      </ErrorBoundary>
      
      <details className="gv-archive"><summary>Veja também as imagens de apresentação da Gouveia</summary><DesktopHeroSlider /><div className="gouveia-hero-mobile"><HeroSlider /></div><MarqueeBar /></details>

      <section aria-labelledby="outras-pesquisas" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 id="outras-pesquisas" className="text-2xl md:text-3xl font-bold text-foreground mb-3">Outras pessoas pesquisaram</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            A Ótica Gouveia fica na Rua Nicola Pellanda, 1286, no Pinheirinho, em Curitiba, e atende
            óculos de grau, óculos de sol, lentes de contato, conserto e ajuste de óculos e entregas
            na região. Veja as páginas mais procuradas por quem busca uma ótica em Curitiba e na
            Região Metropolitana:
          </p>
          <nav aria-label="Páginas mais pesquisadas" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ['/otica-barata-curitiba', 'Ótica barata em Curitiba'],
              ['/conserto-oculos-sitio-cercado', 'Conserto de óculos no Sítio Cercado'],
              ['/servicos', 'Serviços: Visioffice 3, lentes e ajustes'],
              ['/loja-de-oculos-no-pinheirinho', 'Loja de óculos no Pinheirinho'],
              ['/oticas-no-centro-de-curitiba', 'Óticas no Centro de Curitiba'],
              ['/entregas-sitio-cercado-curitiba', 'Entregas no Sítio Cercado e região'],
              ['/blog/oculos-ou-lentes', 'Óculos ou lentes de contato: o que considerar'],
              ['/blog/conserto-de-oculos-em-curitiba', 'Conserto de óculos em Curitiba: quando vale consertar'],
              ['/blog/como-escolher-oculos-de-grau-em-curitiba', 'Como escolher óculos de grau em Curitiba'],
              ['/faq', 'Perguntas frequentes'],
              ['/otica-sao-jose-dos-pinhais', 'Ótica em São José dos Pinhais'],
              ['/otica-colombo', 'Ótica em Colombo'],
              ['/otica-pinhais', 'Ótica em Pinhais'],
              ['/otica-araucaria', 'Ótica em Araucária'],
              ['/otica-fazenda-rio-grande', 'Ótica em Fazenda Rio Grande'],
              ['/otica-umbara', 'Ótica no Umbará'],
              ['/mapa-do-site', 'Mapa do site'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="block rounded-xl border border-border bg-card px-4 py-3 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>
      </main>
      <Footer />
      

      <FloatingButtonsGroup />
      
    </div>
  );
};

export default Index;
