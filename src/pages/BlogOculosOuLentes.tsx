import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import SEO from '../components/SEO';
import HealthTipsSection from '../components/HealthTipsSection';
import { Link } from 'react-router-dom';
import { createArticleSchema, createBreadcrumbSchema, createFAQSchema, createWebPageSchema, SITE_URL } from '../utils/schemas';

const path = '/blog/oculos-ou-lentes';
const image = '/images/oculos-ou-lentes-otica-gouveia.svg';
const faqs = [
  {
    question: 'Óculos ou lentes de contato: qual é melhor?',
    answer:
      'Não existe uma opção universalmente melhor. A escolha depende da avaliação individual do profissional de saúde visual, da sua rotina, do conforto e dos cuidados que cada opção exige. Muitas pessoas usam as duas de forma complementar.',
  },
  {
    question: 'Posso usar a receita dos óculos para comprar lentes de contato?',
    answer:
      'Não converta a receita por conta própria. Lentes de contato exigem adaptação e parâmetros próprios, definidos em avaliação específica. Leve sua receita mais recente e siga a orientação do profissional que acompanha sua visão.',
  },
  {
    question: 'A Ótica Gouveia faz exame de vista?',
    answer:
      'Não realizamos exame de vista. Trabalhamos com a receita do oftalmologista: traga a receita atualizada para a loja na Rua Nicola Pellanda, 1286, no Umbará, em Curitiba, e nossa equipe ajuda na escolha de armações, lentes e tratamentos.',
  },
  {
    question: 'O que comparar no orçamento de óculos e lentes de contato?',
    answer:
      'Para óculos, compare armação, tipo de lente e tratamentos. Para lentes de contato, considere também a reposição e os produtos de cuidado quando indicados. Confirme sempre os valores e prazos atuais na loja ou pelo WhatsApp (41) 99161-0663.',
  },
  {
    question: 'Onde fica a Ótica Gouveia em Curitiba?',
    answer:
      'A Ótica Gouveia fica na Rua Nicola Pellanda, 1286, no Umbará, em Curitiba/PR, perto do Pinheirinho e do Sítio Cercado. Telefone (41) 3114-0663 e WhatsApp (41) 99161-0663, de segunda a sexta das 09:00 às 18:00 e sábado das 09:00 às 13:00.',
  },
];

export default function BlogOculosOuLentes() {
  return (
    <>
      <Navbar />
      <SEO
        title="Óculos ou lentes de contato em Curitiba: o que considerar | Ótica Gouveia"
        description="Ótica em Curitiba: compare óculos de grau e lentes de contato — rotina, cuidados, adaptação e orçamento completo. Guia da Ótica Gouveia no Umbará, sem prescrição."
        keywords="óculos ou lentes de contato, lentes de contato em curitiba, óculos de grau em curitiba, ótica em curitiba, ótica no umbará, ótica no pinheirinho"
        canonicalUrl={path}
        ogType="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            createWebPageSchema({
              name: 'Óculos ou lentes de contato: o que considerar',
              description:
                'Orientação geral para preparar sua conversa com o profissional de saúde sobre óculos e lentes de contato em Curitiba.',
              url: SITE_URL + path,
              primaryTopic: 'Óculos ou lentes de contato',
            }),
            createArticleSchema({
              headline: 'Óculos ou lentes de contato: o que considerar',
              description:
                'Compare rotina, cuidados, adaptação e orçamento ao decidir entre óculos de grau e lentes de contato, com orientação da Ótica Gouveia em Curitiba.',
              url: SITE_URL + path,
              image: SITE_URL + image,
              datePublished: '2026-12-08',
              dateModified: '2026-12-08',
              section: 'Guias',
            }),
            createFAQSchema(faqs),
            createBreadcrumbSchema([
              { name: 'Início', url: SITE_URL },
              { name: 'Blog', url: SITE_URL + '/blog/oculos-ou-lentes' },
              { name: 'Óculos ou lentes', url: SITE_URL + path },
            ]),
          ],
        }}
      />
      <main className="pt-32">
        <article className="visit-guide">
          <div className="visit-heading">
            <span>GUIA PARA SUA CONVERSA</span>
            <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
              Óculos ou lentes de contato: o que considerar
            </h1>
            <p data-speakable>
              A escolha entre óculos de grau e lentes de contato depende de avaliação individual.
              Nenhuma opção é universalmente melhor, e a receita dos óculos não deve ser convertida
              em lentes de contato por conta própria. Este guia da Ótica Gouveia, ótica em Curitiba
              no Umbará, ajuda você a preparar a conversa com o profissional de saúde visual e a
              comparar as duas opções com calma.
            </p>
          </div>

          <figure className="mt-8 mb-8">
            <img
              src={image}
              alt="Óculos de grau e estojo de lentes de contato no balcão da Ótica Gouveia, ótica em Curitiba — WhatsApp (41) 99161-0663, Rua Nicola Pellanda, 1286, Umbará"
              width={1200}
              height={700}
              loading="eager"
              style={{ width: '100%', height: 'auto', borderRadius: '16px' }}
            />
            <figcaption className="mt-3 text-sm">
              Óculos ou lentes de contato? Compare rotina, cuidados e orçamento na Ótica Gouveia,
              Rua Nicola Pellanda, 1286 — Umbará, Curitiba/PR · WhatsApp (41) 99161-0663.
            </figcaption>
          </figure>

          <div className="visit-cards">
            <section>
              <h2 className="text-xl font-bold mb-3">Sua rotina</h2>
              <p>
                Explique ao profissional como são seu trabalho, leitura, lazer, esporte e outras
                atividades. Quem passa muitas horas em frente a telas, dirige à noite ou pratica
                atividades físicas pode ter necessidades diferentes. Leve dúvidas sobre conforto e
                manuseio, sem supor que um produto resolverá um sintoma.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold mb-3">Cuidados e acompanhamento</h2>
              <p>
                Óculos precisam de conservação, limpeza adequada e ajustes periódicos — na Ótica
                Gouveia o ajuste e o conserto de óculos fazem parte do atendimento. Lentes de
                contato exigem adaptação e instruções específicas de uso, higiene e tempo de uso.
                Siga a orientação recebida e as instruções do fabricante, sem reutilizar ou
                compartilhar lentes.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold mb-3">Orçamento completo</h2>
              <p>
                Compare os itens do orçamento, não só o preço inicial. Para óculos, pergunte sobre
                armação, tipo de lente (visão simples, multifocal, antirreflexo, fotossensível) e
                tratamentos. Para lentes de contato, considere reposição e produtos de cuidado
                quando indicados. Confirme os valores e prazos atuais na loja ou pelo WhatsApp
                (41) 99161-0663 — sem compromisso.
              </p>
            </section>
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4">Quando os óculos costumam ser a base</h2>
          <p>
            Os óculos de grau são a opção mais simples de manter no dia a dia: não exigem contato
            com os olhos, funcionam como proteção contra poeira e vento e permitem tratamentos como
            antirreflexo e proteção contra luz azul. Também são indispensáveis como reserva para
            quem usa lentes de contato, nos dias de descanso dos olhos ou quando as lentes não
            podem ser usadas. Na loja, você experimenta armações femininas, masculinas e infantis e
            conta com medição digital Visioffice 3 para centrar as lentes com precisão.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">Quando as lentes de contato entram na conversa</h2>
          <p>
            As lentes de contato podem ser consideradas por quem busca campo de visão livre da
            armação, pratica esporte ou prefere não usar óculos em determinadas situações. Elas
            exigem, porém, adaptação supervisionada, higiene rigorosa das mãos e do estojo e
            respeito ao prazo de troca. Sinais como vermelhidão, dor ou alteração da visão pedem
            interrupção do uso e atendimento de saúde — nunca insista por conta própria.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">Antes de comprar</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>Leve sua receita mais recente e relate dúvidas ao profissional que acompanha sua visão.</li>
            <li>Não use este guia para diagnosticar sintomas ou escolher grau e tempo de uso.</li>
            <li>Ao perceber alteração na visão, procure atendimento de saúde.</li>
            <li>
              A Ótica Gouveia não realiza exame de vista: trabalhamos com a receita do
              oftalmologista e ajudamos na escolha de armações, lentes e tratamentos.
            </li>
            <li>
              Confirme modelos, valores e etapas presenciais na Rua Nicola Pellanda, 1286, no
              Umbará, em Curitiba — perto do Pinheirinho e do Sítio Cercado — ou pelo telefone
              (41) 3114-0663 e WhatsApp (41) 99161-0663.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4">Perguntas frequentes</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4">Continue explorando</h2>
          <p>
            Veja também nossos <Link to="/servicos">serviços de ótica em Curitiba</Link>, a página
            de <Link to="/otica-barata-curitiba">ótica barata em Curitiba</Link>, o{' '}
            <Link to="/conserto-oculos-sitio-cercado">conserto de óculos no Sítio Cercado</Link> e
            como chegar à loja a partir do <Link to="/otica-umbara">Umbará</Link>, do{' '}
            <Link to="/loja-de-oculos-no-pinheirinho">Pinheirinho</Link> e do{' '}
            <Link to="/otica-sitio-cercado">Sítio Cercado</Link>.
          </p>
          <p className="mt-6">
            <Link to="/produtos">Consultar catálogo →</Link> ·{' '}
            <Link to="/contato">Falar com a loja →</Link>
          </p>
        </article>
        <HealthTipsSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
