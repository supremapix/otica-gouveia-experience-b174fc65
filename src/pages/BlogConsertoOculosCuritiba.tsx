import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import SEO from '../components/SEO';
import HealthTipsSection from '../components/HealthTipsSection';
import { Link } from 'react-router-dom';
import { createArticleSchema, createBreadcrumbSchema, createFAQSchema, createWebPageSchema, SITE_URL } from '../utils/schemas';

const path = '/blog/conserto-de-oculos-em-curitiba';
const image = '/images/conserto-de-oculos-otica-gouveia.svg';
const faqs = [
  {
    question: 'Onde fazer conserto de óculos em Curitiba?',
    answer:
      'Na Ótica Gouveia, na Rua Nicola Pellanda, 1286, no Pinheirinho, em Curitiba/PR, perto do Sítio Cercado e do Umbará. Fazemos ajuste de armação, troca de plaquetas e parafusos, solda em armações metálicas, limpeza ultrassônica e conserto de hastes. Telefone (41) 3114-0663 e WhatsApp (41) 99161-0663.',
  },
  {
    question: 'O ajuste de armação é gratuito?',
    answer:
      'Sim, o ajuste de armação é gratuito na Ótica Gouveia. Para outros reparos, como troca de peças ou solda, a equipe avalia a armação presencialmente e confirma as condições antes do serviço, sem compromisso.',
  },
  {
    question: 'Óculos quebrado tem conserto ou é melhor trocar?',
    answer:
      'Depende do tipo de quebra e do estado geral da armação e das lentes. Parafuso solto, plaqueta perdida e haste desalinhada costumam ter conserto simples. Já armação trincada, lente riscada ou grau desatualizado podem indicar a troca. Traga os óculos para avaliação na loja antes de decidir.',
  },
  {
    question: 'Vocês consertam óculos comprados em outra loja?',
    answer:
      'Traga seus óculos para avaliação na Rua Nicola Pellanda, 1286, no Pinheirinho, em Curitiba. A reposição de peças depende da compatibilidade e da disponibilidade para o seu modelo, e a equipe confirma o que é possível fazer no seu caso.',
  },
  {
    question: 'Qual o horário da Ótica Gouveia?',
    answer:
      'De segunda a sexta, das 09:00 às 18:00, e sábado, das 09:00 às 13:00. Fale pelo telefone (41) 3114-0663 ou pelo WhatsApp (41) 99161-0663 para confirmar o melhor momento de passar na loja.',
  },
];

export default function BlogConsertoOculosCuritiba() {
  return (
    <>
      <Navbar />
      <SEO
        title="Conserto de óculos em Curitiba: quando vale consertar | Ótica Gouveia"
        description="Ótica em Curitiba: conserto de óculos no Pinheirinho — ajuste de armação grátis, plaquetas, parafusos, solda e limpeza ultrassônica. Guia da Ótica Gouveia."
        keywords="conserto de óculos em curitiba, conserto de óculos, ajuste de armação curitiba, solda óculos curitiba, troca de plaquetas, ótica em curitiba, ótica no pinheirinho, ótica no sítio cercado"
        canonicalUrl={path}
        ogType="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            createWebPageSchema({
              name: 'Conserto de óculos em Curitiba: quando vale consertar',
              description:
                'Guia para decidir entre consertar e trocar os óculos, com os serviços de ajuste e reparo da Ótica Gouveia em Curitiba.',
              url: SITE_URL + path,
              primaryTopic: 'Conserto de óculos em Curitiba',
            }),
            createArticleSchema({
              headline: 'Conserto de óculos em Curitiba: quando vale consertar',
              description:
                'Parafuso solto, plaqueta perdida, haste quebrada ou lente riscada: entenda quando o conserto resolve e quando a troca compensa, com a Ótica Gouveia no Pinheirinho, em Curitiba.',
              url: SITE_URL + path,
              image: SITE_URL + image,
              datePublished: '2026-12-12',
              dateModified: '2026-12-12',
              section: 'Guias',
            }),
            createFAQSchema(faqs),
            createBreadcrumbSchema([
              { name: 'Início', url: SITE_URL },
              { name: 'Blog', url: SITE_URL + '/blog/oculos-ou-lentes' },
              { name: 'Conserto de óculos em Curitiba', url: SITE_URL + path },
            ]),
          ],
        }}
      />
      <main className="pt-32">
        <article className="visit-guide">
          <div className="visit-heading">
            <span>GUIA DE CONSERTO E AJUSTE</span>
            <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
              Conserto de óculos em Curitiba: quando vale consertar
            </h1>
            <p data-speakable>
              Nem todo óculos quebrado precisa ser trocado. Na Ótica Gouveia, ótica em Curitiba no
              Pinheirinho, o ajuste de armação é gratuito e fazemos troca de plaquetas e parafusos,
              solda em armações metálicas, limpeza ultrassônica e conserto de hastes. Neste guia,
              você entende quais problemas costumam ter conserto simples e em quais casos a troca
              da armação ou das lentes compensa mais.
            </p>
          </div>

          <figure className="mt-8 mb-8">
            <img
              src={image}
              alt="Ajuste e conserto de óculos na Ótica Gouveia, ótica em Curitiba — WhatsApp (41) 99161-0663, Rua Nicola Pellanda, 1286, Pinheirinho"
              width={1200}
              height={700}
              loading="eager"
              style={{ width: '100%', height: 'auto', borderRadius: '16px' }}
            />
            <figcaption className="mt-3 text-sm">
              Conserto e ajuste de óculos na Ótica Gouveia, Rua Nicola Pellanda, 1286 — Pinheirinho,
              Curitiba/PR · WhatsApp (41) 99161-0663.
            </figcaption>
          </figure>

          <div className="visit-cards">
            <section>
              <h2 className="text-xl font-bold mb-3">Problemas com conserto simples</h2>
              <p>
                Parafuso solto ou perdido, plaqueta gasta ou quebrada, haste desalinhada e óculos
                escorregando no nariz são os casos mais comuns — e os que mais costumam se resolver
                no balcão. A reposição de peças depende da compatibilidade e da disponibilidade
                para o seu modelo, por isso vale trazer os óculos para a equipe olhar de perto.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold mb-3">Solda e reparos em armação metálica</h2>
              <p>
                Armações metálicas podem passar por solda em pontos de quebra, além de ajuste de
                haste e alinhamento. Depois do reparo, o ajuste fino no rosto faz diferença: óculos
                torto altera a posição das lentes diante dos olhos e pode gerar desconforto mesmo
                com o grau certo.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold mb-3">Limpeza profissional</h2>
              <p>
                A limpeza ultrassônica remove sujeira acumulada em dobradiças, plaquetas e bordas
                das lentes, onde o pano do dia a dia não alcança. É um cuidado simples que ajuda a
                conservar a armação e mantém a visão nítida por mais tempo.
              </p>
            </section>
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4">Quando a troca compensa mais que o conserto</h2>
          <p>
            Se a armação está trincada em pontos de esforço, se as lentes estão riscadas a ponto de
            atrapalhar a visão ou se a sua receita mudou, consertar pode ser só adiar a troca. Nesse
            caso, a equipe ajuda a comparar armações e lentes novas — trabalhamos com marcas como
            Essilor, Zeiss e Hoya e com medição digital Visioffice 3 para centrar as lentes com
            precisão. Lembrando: não realizamos exame de vista, trabalhamos com a receita do
            oftalmologista.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">Como funciona o atendimento</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              Traga os óculos até a Rua Nicola Pellanda, 1286, no Pinheirinho, em Curitiba — perto
              do Sítio Cercado e do Umbará.
            </li>
            <li>A equipe avalia armação, hastes, plaquetas, parafusos e lentes na sua frente.</li>
            <li>O ajuste de armação é gratuito; outros reparos são confirmados antes do serviço.</li>
            <li>
              Horário: segunda a sexta, das 09:00 às 18:00, e sábado, das 09:00 às 13:00. Telefone
              (41) 3114-0663 e WhatsApp (41) 99161-0663.
            </li>
            <li>
              Se preferir, mande uma foto do problema pelo WhatsApp (41) 99161-0663 para uma
              primeira orientação antes de sair de casa.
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
            Veja também a página de{' '}
            <Link to="/conserto-oculos-sitio-cercado">conserto de óculos no Sítio Cercado</Link>,
            nossos <Link to="/servicos">serviços de ótica em Curitiba</Link>, o guia{' '}
            <Link to="/blog/oculos-ou-lentes">óculos ou lentes de contato</Link> e como chegar à loja
            a partir do <Link to="/loja-de-oculos-no-pinheirinho">Pinheirinho</Link>, do{' '}
            <Link to="/otica-sitio-cercado">Sítio Cercado</Link> e do{' '}
            <Link to="/otica-umbara">Umbará</Link>.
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
