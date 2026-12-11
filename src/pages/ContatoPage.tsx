import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { MapPin, Phone, Clock, Instagram, MessageCircle, HelpCircle, Navigation } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SITE_URL, createWebPageSchema, createOpticianSchema, createBreadcrumbSchema, createFAQSchema } from '../utils/schemas';

const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=5541991610663&text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20%C3%93tica%20Gouveia%20e%20gostaria%20de%20atendimento.";

const businessHours = [
  { day: 'Segunda-feira', hours: '09:00–18:00', open: true },
  { day: 'Terça-feira', hours: '09:00–18:00', open: true },
  { day: 'Quarta-feira', hours: '09:00–18:00', open: true },
  { day: 'Quinta-feira', hours: '09:00–18:00', open: true },
  { day: 'Sexta-feira', hours: '09:00–18:00', open: true },
  { day: 'Sábado', hours: '09:00–13:00', open: true },
  { day: 'Domingo', hours: 'Fechado', open: false },
];

const channels = [
  { Icon: MessageCircle, label: 'WhatsApp', value: '(41) 99161-0663', href: WHATSAPP_URL, desc: 'Resposta rápida em minutos', external: true },
  { Icon: Phone, label: 'Telefone', value: '(41) 3114-0663', href: 'tel:+554131140663', desc: 'Atendimento Seg–Sex 9h–18h', external: false },
  { Icon: MapPin, label: 'Endereço', value: 'R. Nicola Pellanda, 1286', href: 'https://maps.app.goo.gl/GhqcM45P9vZA8jMN9', desc: 'Pinheirinho, Curitiba – PR', external: true },
  { Icon: Instagram, label: 'Instagram', value: '@oticagouveiacuritiba', href: 'https://www.instagram.com/oticagouveiacuritiba?igsh=ZnY0czFzcTlzM3Fp', desc: 'Novidades e promoções', external: true },
];

const faqs = [
  { q: 'Fazem exame de vista?', a: 'Não realizamos exames de vista. Para sua receita, consulte um oftalmologista. Com a receita em mãos, fabricamos suas lentes com precisão usando o Visioffice 3.' },
  { q: 'Qual o prazo para ficarem os óculos?', a: 'Após seu pedido feito, informaremos o tempo e daremos a data de entrega do seu óculos. O prazo de fabricação pode variar conforme o tipo de lente e tratamento escolhido.' },
  { q: 'Fazem entrega em domicílio?', a: 'Não fazemos entrega. A retirada é presencial na loja, na R. Nicola Pellanda, 1286 — Pinheirinho, Curitiba. Avisamos por WhatsApp assim que seus óculos estiverem prontos.' },
  { q: 'Aceitam plano de saúde?', a: 'Consultamos o reembolso do seu plano. Muitos planos cobrem parte do valor. Entre em contato e verificamos juntos!' },
];

const ContatoPage = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Ol%C3%A1!%20Meu%20nome%20%C3%A9%20${encodeURIComponent(formData.name)}.%20${encodeURIComponent(formData.message)}%20Meu%20telefone%3A%20${encodeURIComponent(formData.phone)}`;
    window.open(`https://api.whatsapp.com/send?phone=5541991610663&text=${msg}`, '_blank');
  };

  const url = `${SITE_URL}/contato`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      createWebPageSchema({
        name: 'Contato da Ótica Gouveia em Curitiba',
        description:
          'Endereço, telefone, WhatsApp e horários de atendimento da Ótica Gouveia no Pinheirinho, Curitiba.',
        url,
        primaryTopic: 'Contato de ótica em Curitiba',
      }),
      createOpticianSchema('Umbará'),
      createFAQSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
      createBreadcrumbSchema([
        { name: 'Início', url: SITE_URL },
        { name: 'Contato', url },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
         title="Contato | Ótica em Curitiba — Ótica Gouveia, WhatsApp e Endereço"
         description="Ótica em Curitiba: entre em contato com a Ótica Gouveia no Pinheirinho. WhatsApp (41) 99161-0663, telefone (41) 3114-0663. Rua Nicola Pellanda, 1286. Seg–Sex 9h–18h, Sáb 9h–13h."
         keywords="contato ótica gouveia, telefone ótica gouveia, whatsapp ótica gouveia, endereço ótica umbará curitiba"
        canonicalUrl="/contato"
        structuredData={structuredData}
      />

      <Navbar />

      {/* Hero */}
      <PageHero
        BadgeIcon={Phone}
        badgeText="Fale Conosco"
        title="Entre em"
        highlight="Contato"
        description="Estamos prontos para atender você! Escolha o canal que preferir."
      />

      {/* Canais de Contato */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {channels.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="group p-6 rounded-2xl border border-border/50 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: 'hsla(0,75%,42%,0.1)' }}>
                    <c.Icon className="w-7 h-7" style={{ color: 'hsl(0,75%,42%)' }} />
                  </div>
                </div>
                <div className="font-bold text-foreground mb-1">{c.label}</div>
                <div className="font-semibold text-sm mb-2" style={{ color: 'hsl(0,75%,42%)' }}>{c.value}</div>
                <div className="text-muted-foreground text-xs">{c.desc}</div>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div className="min-w-0">
              <h2 className="text-2xl font-black text-foreground mb-6">Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-foreground mb-2">Seu nome *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    className="min-w-0 max-w-full w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:ring-2 text-foreground"
                    style={{ '--tw-ring-color': 'hsl(0,75%,42%)' } as React.CSSProperties}
                    placeholder="João Silva"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-foreground mb-2">WhatsApp / Telefone *</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                    className="min-w-0 max-w-full w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:ring-2 text-foreground"
                    placeholder="(41) 99999-9999"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-foreground mb-2">Mensagem *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="min-w-0 max-w-full w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:ring-2 text-foreground resize-none"
                    placeholder="Como podemos ajudar você?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-4 rounded-full font-bold text-base leading-normal transition-colors shadow-lg inline-flex flex-wrap items-center justify-center gap-2"
                  style={{ backgroundColor: '#ffffff', color: 'hsl(0,75%,42%)' }}
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" /> <span className="min-w-0 [overflow-wrap:anywhere]">Enviar pelo WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Horário + Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-border/50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5" style={{ color: 'hsl(0,75%,42%)' }} />
                  <h3 className="text-lg font-bold text-foreground">Horário de Funcionamento</h3>
                </div>
                <ul className="space-y-2">
                  {businessHours.map((h, i) => (
                    <li key={i} className="flex justify-between py-2 border-b border-border/30 last:border-0">
                      <span className="text-muted-foreground text-sm">{h.day}</span>
                      <span className={`font-bold text-sm ${h.open ? '' : 'text-destructive'}`}
                        style={h.open ? { color: 'hsl(0,75%,42%)' } : {}}>
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl p-6" style={{ backgroundColor: 'hsla(0,75%,42%,0.06)', border: '1px solid hsla(0,75%,42%,0.2)' }}>
                <MapPin className="w-6 h-6 mb-3" style={{ color: 'hsl(0,75%,42%)' }} />
                <h3 className="font-bold text-foreground mb-1">Nossa Loja</h3>
                <p className="text-muted-foreground text-sm mb-3">R. Nicola Pellanda, 1286 — Pinheirinho, Curitiba – PR, 81880-000</p>
                <a
                  href="https://maps.app.goo.gl/GhqcM45P9vZA8jMN9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold hover:underline inline-flex items-center gap-1"
                  style={{ color: 'hsl(0,75%,42%)' }}
                >
                  <Navigation className="w-4 h-4" /> Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="px-4 pb-0 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="h-80 rounded-2xl overflow-hidden shadow-lg border border-border/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.2486917075837!2d-49.292339524408596!3d-25.500941637619383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dcfbd13da9c8b1%3A0x5a6cf2204b045a1c!2sR.%20Nicola%20Pellanda%2C%201286%20-%20Pinheirinho%2C%20Curitiba%20-%20PR%2C%2081880-000!5e0!3m2!1spt-BR!2sbr!4v1695655841619!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Ótica Gouveia"
            />
          </div>
        </div>
      </section>

      {/* FAQ rápido */}
      <section className="py-20 px-4" style={{ backgroundColor: 'hsl(0,0%,98%)' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-foreground">Perguntas Frequentes</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-border/50">
                <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'hsl(0,75%,42%)' }} />
                  {f.q}
                </h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
              style={{ backgroundColor: 'hsl(142,70%,49%)', color: 'white' }}
            >
              <MessageCircle className="w-5 h-5" /> Ainda tem dúvidas? Fale conosco
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
      
    </div>
  );
};

export default ContatoPage;
