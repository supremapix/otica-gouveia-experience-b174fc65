import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import type { ComponentType } from 'react';
import ServicosPage from './pages/ServicosPage';
import OticaBarataCuritiba from './pages/OticaBarataCuritiba';
import OticaCentro from './pages/OticaCentro';
import LojaOculosPinheirinho from './pages/LojaOculosPinheirinho';
import OticaUmbara from './pages/OticaUmbara';
import OticaSitioCercado from './pages/OticaSitioCercado';
import OticaBatel from './pages/OticaBatel';
import OticaAguaVerde from './pages/OticaAguaVerde';
import OticaBoqueirao from './pages/OticaBoqueirao';
import OticaCIC from './pages/OticaCIC';
import OticaCajuru from './pages/OticaCajuru';
import OticaPortao from './pages/OticaPortao';
import OticaSantaFelicidade from './pages/OticaSantaFelicidade';
import OticaBacacheri from './pages/OticaBacacheri';
import OticaReboucas from './pages/OticaReboucas';
import OticaHauer from './pages/OticaHauer';
import OticaXaxim from './pages/OticaXaxim';
import OticasCentroCuritiba from './pages/OticasCentroCuritiba';
import BlogOculosOuLentes from './pages/BlogOculosOuLentes';
import BlogConsertoOculosCuritiba from './pages/BlogConsertoOculosCuritiba';
import BlogEscolherOculosGrauCuritiba from './pages/BlogEscolherOculosGrauCuritiba';
import Index from './pages/Index';
import OticaAraucaria from './pages/OticaAraucaria';
import OticaColombo from './pages/OticaColombo';
import OticaPinhais from './pages/OticaPinhais';
import OticaSaoJoseDosPinhais from './pages/OticaSaoJoseDosPinhais';
import OticaFazendaRioGrande from './pages/OticaFazendaRioGrande';
import FAQPage from './pages/FAQPage';
import ContatoPage from './pages/ContatoPage';
import EntregasSitioCercado from './pages/EntregasSitioCercado';
import ProdutosPage from './pages/ProdutosPage';
import SobrePage from './pages/SobrePage';
import MapaDoSite from './pages/MapaDoSite';
import OticaCapaoRaso from './pages/OticaCapaoRaso';
import OticaNovoMundo from './pages/OticaNovoMundo';
import OticaTatuquara from './pages/OticaTatuquara';
import OticaCampoComprido from './pages/OticaCampoComprido';
import OticaUberaba from './pages/OticaUberaba';
import OticaGanchinho from './pages/OticaGanchinho';
import OticaFazendinha from './pages/OticaFazendinha';
import OticaFanny from './pages/OticaFanny';
import OticaLindoia from './pages/OticaLindoia';
import OticaSantaQuiteria from './pages/OticaSantaQuiteria';
import OticaVilaIzabel from './pages/OticaVilaIzabel';
import OticaParolin from './pages/OticaParolin';
import OticaBigorrilho from './pages/OticaBigorrilho';
import OticaCristoRei from './pages/OticaCristoRei';
import OticaEcoville from './pages/OticaEcoville';
import OticaJardimBotanico from './pages/OticaJardimBotanico';
import OticaJuveve from './pages/OticaJuveve';
import OticaJardimDasAmericas from './pages/OticaJardimDasAmericas';
import OticaTaruma from './pages/OticaTaruma';
import OticaMerces from './pages/OticaMerces';
import OticaCabral from './pages/OticaCabral';
import OticaAltoDaXV from './pages/OticaAltoDaXV';
import OticaHugoLange from './pages/OticaHugoLange';
import OticaTingui from './pages/OticaTingui';
import OticaAbranches from './pages/OticaAbranches';
import OticaAltoDaGloria from './pages/OticaAltoDaGloria';
import OticaBairroAlto from './pages/OticaBairroAlto';
import OticaGuabirotuba from './pages/OticaGuabirotuba';
import OticaSaoLourenco from './pages/OticaSaoLourenco';
import OticaSeminario from './pages/OticaSeminario';
import OticaAdrianopolis from './pages/OticaAdrianopolis';
import OticaAgudosDoSul from './pages/OticaAgudosDoSul';
import OticaAlmiranteTamandare from './pages/OticaAlmiranteTamandare';
import OticaAtuba from './pages/OticaAtuba';
import OticaAugusta from './pages/OticaAugusta';
import OticaBalsaNova from './pages/OticaBalsaNova';
import OticaBarigui from './pages/OticaBarigui';
import OticaBarreirinha from './pages/OticaBarreirinha';
import OticaBoaVista from './pages/OticaBoaVista';
import OticaBocaiuvaDoSul from './pages/OticaBocaiuvaDoSul';
import OticaBomRetiro from './pages/OticaBomRetiro';
import OticaCampinaGrandeDoSul from './pages/OticaCampinaGrandeDoSul';
import OticaCampoDeSantana from './pages/OticaCampoDeSantana';
import OticaCampoDoTenente from './pages/OticaCampoDoTenente';
import OticaCampoLargo from './pages/OticaCampoLargo';
import OticaCampoMagro from './pages/OticaCampoMagro';
import OticaCapaoDaImbuia from './pages/OticaCapaoDaImbuia';
import OticaCascatinha from './pages/OticaCascatinha';
import OticaCentroCivico from './pages/OticaCentroCivico';
import OticaCerroAzul from './pages/OticaCerroAzul';
import OticaContenda from './pages/OticaContenda';
import OticaDoutorUlysses from './pages/OticaDoutorUlysses';
import OticaItaperucu from './pages/OticaItaperucu';
import OticaLapa from './pages/OticaLapa';
import OticaMandirituba from './pages/OticaMandirituba';
import OticaMossungue from './pages/OticaMossungue';
import OticaNeoVille from './pages/OticaNeoVille';
import OticaOrleans from './pages/OticaOrleans';
import OticaPien from './pages/OticaPien';
import OticaPilarzinho from './pages/OticaPilarzinho';
import OticaPiraquara from './pages/OticaPiraquara';
import OticaQuatroBarras from './pages/OticaQuatroBarras';
import OticaQuitandinha from './pages/OticaQuitandinha';
import OticaRioBrancoDoSul from './pages/OticaRioBrancoDoSul';
import OticaRioNegro from './pages/OticaRioNegro';
import OticaRiviera from './pages/OticaRiviera';
import OticaSantaCandida from './pages/OticaSantaCandida';
import OticaSantoInacio from './pages/OticaSantoInacio';
import OticaSaoFrancisco from './pages/OticaSaoFrancisco';
import OticaSaoJoao from './pages/OticaSaoJoao';
import TerminalSitioCercado from './pages/TerminalSitioCercado';
import OticaTijucasDoSul from './pages/OticaTijucasDoSul';
import OticaTunasDoParana from './pages/OticaTunasDoParana';
import OticaVilaFormosa from './pages/OticaVilaFormosa';
import OticaVilaGuaira from './pages/OticaVilaGuaira';
import OticaVilaSandra from './pages/OticaVilaSandra';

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

export function renderOticaCentro() {
  return renderPage(OticaCentro, '/otica-centro');
}

export function renderLojaOculosPinheirinho() {
  return renderPage(LojaOculosPinheirinho, '/loja-de-oculos-no-pinheirinho');
}

export function renderOticaUmbara() {
  return renderPage(OticaUmbara, '/otica-umbara');
}

export function renderOticaSitioCercado() {
  return renderPage(OticaSitioCercado, '/otica-sitio-cercado');
}

export function renderOticaBatel() {
  return renderPage(OticaBatel, '/otica-batel');
}

export function renderOticaAguaVerde() {
  return renderPage(OticaAguaVerde, '/otica-agua-verde');
}

export function renderOticaBoqueirao() {
  return renderPage(OticaBoqueirao, '/otica-boqueirao');
}

export function renderOticaCIC() {
  return renderPage(OticaCIC, '/otica-cic');
}

export function renderOticaCajuru() {
  return renderPage(OticaCajuru, '/otica-cajuru');
}

export function renderOticaPortao() {
  return renderPage(OticaPortao, '/otica-portao');
}

export function renderOticaSantaFelicidade() {
  return renderPage(OticaSantaFelicidade, '/otica-santa-felicidade');
}

export function renderOticaBacacheri() {
  return renderPage(OticaBacacheri, '/otica-bacacheri');
}

export function renderOticaReboucas() {
  return renderPage(OticaReboucas, '/otica-reboucas');
}

export function renderOticaHauer() {
  return renderPage(OticaHauer, '/otica-hauer');
}

export function renderOticaXaxim() {
  return renderPage(OticaXaxim, '/otica-xaxim');
}

export function renderOticasCentroCuritiba() {
  return renderPage(OticasCentroCuritiba, '/oticas-no-centro-de-curitiba');
}

export function renderBlogOculosOuLentes() {
  return renderPage(BlogOculosOuLentes, '/blog/oculos-ou-lentes');
}

export function renderHome() {
  return renderPage(Index, '/');
}

export function renderOticaAraucaria() {
  return renderPage(OticaAraucaria, '/otica-araucaria');
}

export function renderOticaColombo() {
  return renderPage(OticaColombo, '/otica-colombo');
}

export function renderOticaPinhais() {
  return renderPage(OticaPinhais, '/otica-pinhais');
}

export function renderOticaSaoJoseDosPinhais() {
  return renderPage(OticaSaoJoseDosPinhais, '/otica-sao-jose-dos-pinhais');
}

export function renderOticaFazendaRioGrande() {
  return renderPage(OticaFazendaRioGrande, '/otica-fazenda-rio-grande');
}

export function renderFaq() {
  return renderPage(FAQPage, '/faq');
}

export function renderContato() {
  return renderPage(ContatoPage, '/contato');
}

export function renderEntregasSitioCercado() {
  return renderPage(EntregasSitioCercado, '/entregas-sitio-cercado-curitiba');
}

export function renderProdutos() {
  return renderPage(ProdutosPage, '/produtos');
}

export function renderSobre() {
  return renderPage(SobrePage, '/sobre');
}

export function renderMapaDoSite() {
  return renderPage(MapaDoSite, '/mapa-do-site');
}

export function renderOticaCapaoRaso() {
  return renderPage(OticaCapaoRaso, '/otica-capao-raso');
}

export function renderOticaNovoMundo() {
  return renderPage(OticaNovoMundo, '/otica-novo-mundo');
}

export function renderOticaTatuquara() {
  return renderPage(OticaTatuquara, '/otica-tatuquara');
}

export function renderOticaCampoComprido() {
  return renderPage(OticaCampoComprido, '/otica-campo-comprido');
}

export function renderOticaUberaba() {
  return renderPage(OticaUberaba, '/otica-uberaba');
}

export function renderOticaGanchinho() {
  return renderPage(OticaGanchinho, '/otica-ganchinho');
}

export function renderOticaFazendinha() {
  return renderPage(OticaFazendinha, '/otica-fazendinha');
}
export function renderOticaFanny() {
  return renderPage(OticaFanny, '/otica-fanny');
}
export function renderOticaLindoia() {
  return renderPage(OticaLindoia, '/otica-lindoia');
}
export function renderOticaSantaQuiteria() {
  return renderPage(OticaSantaQuiteria, '/otica-santa-quiteria');
}
export function renderOticaVilaIzabel() {
  return renderPage(OticaVilaIzabel, '/otica-vila-izabel');
}
export function renderOticaParolin() {
  return renderPage(OticaParolin, '/otica-parolin');
}
export function renderBlogConsertoOculosCuritiba() {
  return renderPage(BlogConsertoOculosCuritiba, '/blog/conserto-de-oculos-em-curitiba');
}
export function renderOticaBigorrilho() {
  return renderPage(OticaBigorrilho, '/otica-bigorrilho');
}
export function renderOticaCristoRei() {
  return renderPage(OticaCristoRei, '/otica-cristo-rei');
}
export function renderOticaEcoville() {
  return renderPage(OticaEcoville, '/otica-ecoville');
}
export function renderOticaJardimBotanico() {
  return renderPage(OticaJardimBotanico, '/otica-jardim-botanico');
}
export function renderOticaJuveve() {
  return renderPage(OticaJuveve, '/otica-juveve');
}
export function renderOticaJardimDasAmericas() {
  return renderPage(OticaJardimDasAmericas, '/otica-jardim-das-americas');
}

export function renderOticaTaruma() {
  return renderPage(OticaTaruma, '/otica-taruma');
}

export function renderOticaMerces() {
  return renderPage(OticaMerces, '/otica-merces');
}

export function renderOticaCabral() {
  return renderPage(OticaCabral, '/otica-cabral');
}

export function renderOticaAltoDaXV() {
  return renderPage(OticaAltoDaXV, '/otica-alto-da-xv');
}

export function renderOticaHugoLange() {
  return renderPage(OticaHugoLange, '/otica-hugo-lange');
}

export function renderOticaTingui() {
  return renderPage(OticaTingui, '/otica-tingui');
}

export function renderOticaAbranches() {
  return renderPage(OticaAbranches, '/otica-abranches');
}

export function renderOticaAltoDaGloria() {
  return renderPage(OticaAltoDaGloria, '/otica-alto-da-gloria');
}

export function renderOticaBairroAlto() {
  return renderPage(OticaBairroAlto, '/otica-bairro-alto');
}

export function renderOticaGuabirotuba() {
  return renderPage(OticaGuabirotuba, '/otica-guabirotuba');
}

export function renderOticaSaoLourenco() {
  return renderPage(OticaSaoLourenco, '/otica-sao-lourenco');
}

export function renderOticaSeminario() {
  return renderPage(OticaSeminario, '/otica-seminario');
}

export function renderOticaAdrianopolis() {
  return renderPage(OticaAdrianopolis, '/otica-adrianopolis');
}

export function renderOticaAgudosDoSul() {
  return renderPage(OticaAgudosDoSul, '/otica-agudos-do-sul');
}

export function renderOticaAlmiranteTamandare() {
  return renderPage(OticaAlmiranteTamandare, '/otica-almirante-tamandare');
}

export function renderOticaAtuba() {
  return renderPage(OticaAtuba, '/otica-atuba');
}

export function renderOticaAugusta() {
  return renderPage(OticaAugusta, '/otica-augusta');
}

export function renderOticaBalsaNova() {
  return renderPage(OticaBalsaNova, '/otica-balsa-nova');
}

export function renderOticaBarigui() {
  return renderPage(OticaBarigui, '/otica-barigui');
}

export function renderOticaBarreirinha() {
  return renderPage(OticaBarreirinha, '/otica-barreirinha');
}

export function renderOticaBoaVista() {
  return renderPage(OticaBoaVista, '/otica-boa-vista');
}

export function renderOticaBocaiuvaDoSul() {
  return renderPage(OticaBocaiuvaDoSul, '/otica-bocaiuva-do-sul');
}

export function renderOticaBomRetiro() {
  return renderPage(OticaBomRetiro, '/otica-bom-retiro');
}

export function renderOticaCampinaGrandeDoSul() {
  return renderPage(OticaCampinaGrandeDoSul, '/otica-campina-grande-do-sul');
}

export function renderOticaCampoDeSantana() {
  return renderPage(OticaCampoDeSantana, '/otica-campo-de-santana');
}

export function renderOticaCampoDoTenente() {
  return renderPage(OticaCampoDoTenente, '/otica-campo-do-tenente');
}

export function renderOticaCampoLargo() {
  return renderPage(OticaCampoLargo, '/otica-campo-largo');
}

export function renderOticaCampoMagro() {
  return renderPage(OticaCampoMagro, '/otica-campo-magro');
}

export function renderOticaCapaoDaImbuia() {
  return renderPage(OticaCapaoDaImbuia, '/otica-capao-da-imbuia');
}

export function renderOticaCascatinha() {
  return renderPage(OticaCascatinha, '/otica-cascatinha');
}

export function renderOticaCentroCivico() {
  return renderPage(OticaCentroCivico, '/otica-centro-civico');
}

export function renderOticaCerroAzul() {
  return renderPage(OticaCerroAzul, '/otica-cerro-azul');
}

export function renderOticaContenda() {
  return renderPage(OticaContenda, '/otica-contenda');
}

export function renderOticaDoutorUlysses() {
  return renderPage(OticaDoutorUlysses, '/otica-doutor-ulysses');
}

export function renderOticaItaperucu() {
  return renderPage(OticaItaperucu, '/otica-itaperucu');
}

export function renderOticaLapa() {
  return renderPage(OticaLapa, '/otica-lapa');
}
export function renderOticaMandirituba() {
  return renderPage(OticaMandirituba, '/otica-mandirituba');
}

export function renderOticaMossungue() {
  return renderPage(OticaMossungue, '/otica-mossungue');
}

export function renderOticaNeoVille() {
  return renderPage(OticaNeoVille, '/otica-neo-ville');
}

export function renderOticaOrleans() {
  return renderPage(OticaOrleans, '/otica-orleans');
}

export function renderOticaPien() {
  return renderPage(OticaPien, '/otica-pien');
}

export function renderOticaPilarzinho() {
  return renderPage(OticaPilarzinho, '/otica-pilarzinho');
}

export function renderOticaPiraquara() {
  return renderPage(OticaPiraquara, '/otica-piraquara');
}

export function renderOticaQuatroBarras() {
  return renderPage(OticaQuatroBarras, '/otica-quatro-barras');
}

export function renderOticaQuitandinha() {
  return renderPage(OticaQuitandinha, '/otica-quitandinha');
}

export function renderOticaRioBrancoDoSul() {
  return renderPage(OticaRioBrancoDoSul, '/otica-rio-branco-do-sul');
}

export function renderOticaRioNegro() {
  return renderPage(OticaRioNegro, '/otica-rio-negro');
}

export function renderOticaRiviera() {
  return renderPage(OticaRiviera, '/otica-riviera');
}


export function renderOticaSantaCandida() {
  return renderPage(OticaSantaCandida, '/otica-santa-candida');
}

export function renderOticaSantoInacio() {
  return renderPage(OticaSantoInacio, '/otica-santo-inacio');
}

export function renderOticaSaoFrancisco() {
  return renderPage(OticaSaoFrancisco, '/otica-sao-francisco');
}

export function renderOticaSaoJoao() {
  return renderPage(OticaSaoJoao, '/otica-sao-joao');
}

export function renderOticaTerminalSitioCercado() {
  return renderPage(TerminalSitioCercado, '/otica-terminal-sitio-cercado');
}

export function renderOticaTijucasDoSul() {
  return renderPage(OticaTijucasDoSul, '/otica-tijucas-do-sul');
}

export function renderOticaTunasDoParana() {
  return renderPage(OticaTunasDoParana, '/otica-tunas-do-parana');
}

export function renderOticaVilaFormosa() {
  return renderPage(OticaVilaFormosa, '/otica-vila-formosa');
}

export function renderOticaVilaGuaira() {
  return renderPage(OticaVilaGuaira, '/otica-vila-guaira');
}

export function renderOticaVilaSandra() {
  return renderPage(OticaVilaSandra, '/otica-vila-sandra');
}

export function renderBlogEscolherOculosGrauCuritiba() {
  return renderPage(BlogEscolherOculosGrauCuritiba, '/blog/como-escolher-oculos-de-grau-em-curitiba');
}
