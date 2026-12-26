import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { createArticleSchema, createOrganizationSchema, createBreadcrumbSchema, createFAQSchema, createWebPageSchema, SITE_URL } from '../utils/schemas';

const path = '/blog/como-escolher-oculos-de-grau-em-curitiba';
const image = '/images/como-escolher-oculos-de-grau-gouveia.jpg';
const title = 'Como escolher óculos de grau em Curitiba';
const description = 'Guia da Ótica Gouveia: como comparar armações, lentes, conforto, orçamento e ajustes. Saiba o que levar à loja no Pinheirinho, perto do Sítio Cercado e Umbará.';
const faqs = [
  { question: 'O que levar à ótica para comprar óculos de grau?', answer: 'Leve a receita do oftalmologista, seus óculos atuais, se tiver, e uma lista das atividades em que utiliza os óculos. Isso ajuda a equipe a apresentar opções compatíveis com a prescrição e o orçamento.' },
  { question: 'Como saber se a armação fica confortável?', answer: 'Experimente mais de um modelo. Observe o apoio no nariz, a posição das hastes, a estabilidade ao movimentar a cabeça e se a armação encosta nas bochechas. Peça ajuda para conferir o encaixe.' },
  { question: 'Como comparar o preço de dois óculos de grau?', answer: 'Solicite o orçamento completo, discriminando armação, lentes, tratamentos, prazo, condições de pagamento e o que está incluído nos ajustes e no pós-venda. Compare opções que atendam à mesma receita.' },
  { question: 'A Ótica Gouveia realiza exame de vista?', answer: 'Não. A ótica trabalha a partir da receita do oftalmologista. A avaliação da saúde dos olhos e a prescrição devem ser realizadas pelo profissional habilitado; a ótica orienta na escolha e na montagem dos óculos conforme a receita.' },
  { question: 'Onde fica a Ótica Gouveia em Curitiba?', answer: 'A loja fica na Rua Nicola Pellanda, 1286, Pinheirinho, perto do Sítio Cercado e do Umbará. Para consultar modelos, valores e horários, ligue para (41) 3114-0663 ou fale no WhatsApp (41) 99161-0663.' },
];

export default function BlogEscolherOculosGrauCuritiba() {
  return <>
    <Navbar />
    <SEO title={`${title} | Ótica Gouveia`} description={description} canonicalUrl={path}
      ogType="article" ogImage={SITE_URL + image}
      keywords="óculos de grau em Curitiba, como escolher óculos de grau, armações de óculos, ótica Pinheirinho, ótica Sítio Cercado, Ótica Gouveia"
      structuredData={{ '@context': 'https://schema.org', '@graph': [
        createOrganizationSchema(),
        createWebPageSchema({ name: title, description, url: SITE_URL + path, primaryTopic: 'Escolha de óculos de grau em Curitiba' }),
        createArticleSchema({ headline: title, description, url: SITE_URL + path, image: SITE_URL + image, datePublished: '2026-12-25', section: 'Guias' }),
        createFAQSchema(faqs),
        createBreadcrumbSchema([{ name: 'Início', url: SITE_URL }, { name: 'Mapa do site', url: SITE_URL + '/mapa-do-site' }, { name: title, url: SITE_URL + path }]),
      ] }} />
    <main id="main-content" className="pt-32">
      <article className="visit-guide">
        <div className="visit-heading">
          <span>GUIA DE COMPRA · ÓTICA GOUVEIA</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{title}</h1>
          <p data-speakable>Para escolher óculos de grau em Curitiba, comece pela receita do oftalmologista, experimente armações que se ajustem ao seu rosto e compare o orçamento completo das lentes e da montagem. Na Ótica Gouveia, você pode conversar com a equipe na Rua Nicola Pellanda, 1286, no Pinheirinho, perto do Sítio Cercado e do Umbará.</p>
        </div>
        <figure className="mt-8 mb-8">
          <img src={image} alt="Guia de escolha de óculos de grau da Ótica Gouveia: armações e contato da loja em Curitiba" width={1200} height={630} loading="eager" style={{ width: '100%', height: 'auto', borderRadius: '16px' }} />
          <figcaption className="mt-3 text-sm">Ótica Gouveia · imagem editorial com fotografia do catálogo da loja. Modelos e disponibilidade devem ser consultados.</figcaption>
        </figure>
        <h2 className="text-2xl font-bold mt-10 mb-4">Comece com três perguntas</h2>
        <div className="visit-cards">
          <article><h3>Qual é a minha receita?</h3><p>Traga a prescrição e os óculos que já usa. A ótica não faz exame de vista. Se tiver dúvidas sobre a saúde ocular ou precisar atualizar o grau, converse com seu oftalmologista antes de comprar.</p></article>
          <article><h3>Como vou usar os óculos?</h3><p>Conte se precisa deles para leitura, trabalho, deslocamentos, estudos ou uso ao longo do dia. Explique o que incomoda no par atual, como peso, hastes apertadas ou armação que escorrega.</p></article>
          <article><h3>Quanto quero investir?</h3><p>Defina uma faixa de orçamento. Peça opções que respeitem a receita e compare o conjunto, não apenas o preço anunciado da armação. Confirme disponibilidade e prazo antes de decidir.</p></article>
        </div>
        <h2 className="text-2xl font-bold mt-10 mb-4">Como experimentar uma armação sem pressa</h2>
        <p>Olhe para frente e de lado no espelho. Verifique se as hastes repousam sem apertar e se a ponte fica firme sem machucar. Movimente a cabeça, sorria e experimente retirar e recolocar os óculos. Para quem usa aparelho auditivo, vale levar o aparelho à visita para verificar o espaço atrás das orelhas. Crianças e idosos podem se beneficiar de uma escolha com tempo e acompanhamento de alguém de confiança.</p>
        <p>O formato que combina com o rosto é uma decisão pessoal. Compare o tamanho, peso, material e cor. A equipe pode informar se a armação escolhida é compatível com as lentes indicadas na receita e mostrar alternativas quando necessário.</p>
        <h2 className="text-2xl font-bold mt-10 mb-4">Lentes: o que perguntar antes de fechar o pedido</h2>
        <p>Peça à equipe que explique as alternativas compatíveis com sua prescrição, a especificação das lentes, os tratamentos disponíveis e a diferença de preço entre cada opção. Se a receita indicar multifocais, pergunte como será feita a medição e a montagem. Não altere o grau por conta própria nem escolha um tipo de lente sem considerar a prescrição.</p>
        <ul className="list-disc pl-6 space-y-3">
          <li>Qual é o material e a especificação da lente orçada?</li>
          <li>Quais tratamentos estão incluídos? Quais são opcionais?</li>
          <li>Qual é o preço total da armação, das lentes e da montagem?</li>
          <li>Qual é a previsão de retirada e como funciona a avaliação de ajuste após a entrega?</li>
          <li>Quais condições de garantia e assistência se aplicam a esse pedido?</li>
        </ul>
        <h2 className="text-2xl font-bold mt-10 mb-4">Onde comprar óculos de grau no Pinheirinho, perto do Sítio Cercado e Umbará</h2>
        <p>A Ótica Gouveia atende na Rua Nicola Pellanda, 1286, Pinheirinho, Curitiba. Quem vem do Sítio Cercado, Umbará, Xaxim ou Capão Raso pode consultar a disponibilidade de modelos e planejar a visita antes de sair. O atendimento acontece na loja indicada, não em filiais nesses bairros.</p>
        <p>Confira o <Link to="/produtos">catálogo de armações e produtos</Link>, os <Link to="/servicos">serviços da ótica</Link> e <Link to="/contato">a localização e os contatos da loja</Link>. Horários publicados: segunda a sexta, 9h às 18h; sábado, 9h às 13h. Em feriados, confirme antes de sair.</p>
        <p><a href="tel:+554131140663">Ligar: (41) 3114-0663</a> · <a href="https://wa.me/5541991610663?text=Ol%C3%A1%21%20Li%20o%20guia%20de%20%C3%B3culos%20de%20grau%20e%20gostaria%20de%20consultar%20arma%C3%A7%C3%B5es%2C%20lentes%20e%20or%C3%A7amento." target="_blank" rel="noopener noreferrer">Consultar pelo WhatsApp</a></p>
        <h2 className="text-2xl font-bold mt-10 mb-4">Perguntas frequentes sobre óculos de grau</h2>
        <div className="space-y-5">{faqs.map(faq => <section key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></section>)}</div>
        <h2 className="text-2xl font-bold mt-10 mb-4">Continue explorando</h2>
        <p><Link to="/blog/conserto-de-oculos-em-curitiba">Quando vale consertar os óculos</Link> · <Link to="/blog/oculos-ou-lentes">Óculos ou lentes de contato: o que considerar</Link> · <Link to="/loja-de-oculos-no-pinheirinho">Loja de óculos no Pinheirinho</Link> · <Link to="/otica-sitio-cercado">Como chegar a partir do Sítio Cercado</Link>.</p>
      </article>
    </main>
    <Footer /><WhatsAppFloat />
  </>;
}
