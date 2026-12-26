import fs from 'node:fs';
import { renderServicos, renderBarata, renderOticaCentro, renderLojaOculosPinheirinho, renderOticaUmbara, renderOticaSitioCercado, renderOticaBatel, renderOticaAguaVerde, renderOticaBoqueirao, renderOticaCIC, renderOticaCajuru, renderOticaPortao, renderOticaSantaFelicidade, renderOticaBacacheri, renderOticaReboucas, renderOticaHauer, renderOticaXaxim, renderOticasCentroCuritiba, renderBlogOculosOuLentes, renderHome, renderOticaAraucaria, renderOticaColombo, renderOticaPinhais, renderOticaSaoJoseDosPinhais, renderOticaFazendaRioGrande, renderFaq, renderContato, renderEntregasSitioCercado, renderProdutos, renderSobre, renderMapaDoSite, renderOticaCapaoRaso, renderOticaNovoMundo, renderOticaTatuquara, renderOticaCampoComprido, renderOticaUberaba, renderOticaGanchinho, renderBlogConsertoOculosCuritiba, renderBlogEscolherOculosGrauCuritiba, renderOticaFazendinha, renderOticaFanny, renderOticaLindoia, renderOticaSantaQuiteria, renderOticaVilaIzabel, renderOticaParolin, renderOticaBigorrilho, renderOticaCristoRei, renderOticaEcoville, renderOticaJardimBotanico, renderOticaJuveve, renderOticaJardimDasAmericas, renderOticaTaruma, renderOticaMerces, renderOticaCabral, renderOticaAltoDaXV, renderOticaHugoLange, renderOticaTingui, renderOticaAbranches, renderOticaAltoDaGloria, renderOticaBairroAlto, renderOticaGuabirotuba, renderOticaSaoLourenco, renderOticaSeminario, renderOticaAdrianopolis, renderOticaAgudosDoSul, renderOticaAlmiranteTamandare, renderOticaAtuba, renderOticaAugusta, renderOticaBalsaNova, renderOticaBarigui, renderOticaBarreirinha, renderOticaBoaVista, renderOticaBocaiuvaDoSul, renderOticaBomRetiro, renderOticaCampinaGrandeDoSul, renderOticaCampoDeSantana, renderOticaCampoDoTenente, renderOticaCampoLargo, renderOticaCampoMagro, renderOticaCapaoDaImbuia, renderOticaCascatinha, renderOticaCentroCivico, renderOticaCerroAzul, renderOticaContenda, renderOticaDoutorUlysses, renderOticaItaperucu, renderOticaLapa, renderOticaMandirituba, renderOticaMossungue, renderOticaNeoVille, renderOticaOrleans, renderOticaPien, renderOticaPilarzinho, renderOticaPiraquara, renderOticaQuatroBarras, renderOticaQuitandinha, renderOticaRioBrancoDoSul, renderOticaRioNegro, renderOticaRiviera, renderOticaSantaCandida, renderOticaSantoInacio, renderOticaSaoFrancisco, renderOticaSaoJoao, renderOticaTerminalSitioCercado, renderOticaTijucasDoSul, renderOticaTunasDoParana, renderOticaVilaFormosa, renderOticaVilaGuaira, renderOticaVilaSandra } from '../.prerender-pages/entry-pages.js';

function writePage(renderFn, outFile) {
  const { body, head } = renderFn();
  let html = fs
    .readFileSync('dist/index.html', 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta[^>]*data-rh="true"[^>]*>/g, '')
    .replace(/<link[^>]*rel="canonical"[^>]*>/g, '');
  html = html
    .replace('</head>', head + '</head>')
    .replace('<div id="root"></div>', '<div id="root">' + body + '</div>');
  fs.mkdirSync(outFile.slice(0, outFile.lastIndexOf('/')), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log('Prerendered', outFile);
}

writePage(renderServicos, 'dist/servicos.html');
writePage(renderBarata, 'dist/otica-barata-curitiba.html');
writePage(renderOticaCentro, 'dist/otica-centro.html');
writePage(renderLojaOculosPinheirinho, 'dist/loja-de-oculos-no-pinheirinho.html');
writePage(renderOticaUmbara, 'dist/otica-umbara.html');
writePage(renderOticaSitioCercado, 'dist/otica-sitio-cercado.html');
writePage(renderOticaBatel, 'dist/otica-batel.html');
writePage(renderOticaAguaVerde, 'dist/otica-agua-verde.html');
writePage(renderOticaBoqueirao, 'dist/otica-boqueirao.html');
writePage(renderOticaCIC, 'dist/otica-cic.html');
writePage(renderOticaCajuru, 'dist/otica-cajuru.html');
writePage(renderOticaPortao, 'dist/otica-portao.html');
writePage(renderOticaSantaFelicidade, 'dist/otica-santa-felicidade.html');
writePage(renderOticaBacacheri, 'dist/otica-bacacheri.html');
writePage(renderOticaReboucas, 'dist/otica-reboucas.html');
writePage(renderOticaHauer, 'dist/otica-hauer.html');
writePage(renderOticaXaxim, 'dist/otica-xaxim.html');
writePage(renderOticasCentroCuritiba, 'dist/oticas-no-centro-de-curitiba.html');
writePage(renderBlogOculosOuLentes, 'dist/blog/oculos-ou-lentes.html');
writePage(renderBlogConsertoOculosCuritiba, 'dist/blog/conserto-de-oculos-em-curitiba.html');
writePage(renderBlogEscolherOculosGrauCuritiba, 'dist/blog/como-escolher-oculos-de-grau-em-curitiba.html');

writePage(renderOticaAraucaria, 'dist/otica-araucaria.html');
writePage(renderOticaColombo, 'dist/otica-colombo.html');
writePage(renderOticaPinhais, 'dist/otica-pinhais.html');
writePage(renderOticaSaoJoseDosPinhais, 'dist/otica-sao-jose-dos-pinhais.html');
writePage(renderOticaFazendaRioGrande, 'dist/otica-fazenda-rio-grande.html');
writePage(renderFaq, 'dist/faq.html');
writePage(renderContato, 'dist/contato.html');
writePage(renderEntregasSitioCercado, 'dist/entregas-sitio-cercado-curitiba.html');
writePage(renderProdutos, 'dist/produtos.html');
writePage(renderSobre, 'dist/sobre.html');
writePage(renderMapaDoSite, 'dist/mapa-do-site.html');
writePage(renderOticaCapaoRaso, 'dist/otica-capao-raso.html');
writePage(renderOticaNovoMundo, 'dist/otica-novo-mundo.html');
writePage(renderOticaTatuquara, 'dist/otica-tatuquara.html');
writePage(renderOticaCampoComprido, 'dist/otica-campo-comprido.html');
writePage(renderOticaUberaba, 'dist/otica-uberaba.html');
writePage(renderOticaGanchinho, 'dist/otica-ganchinho.html');
writePage(renderOticaFazendinha, 'dist/otica-fazendinha.html');
writePage(renderOticaFanny, 'dist/otica-fanny.html');
writePage(renderOticaLindoia, 'dist/otica-lindoia.html');
writePage(renderOticaSantaQuiteria, 'dist/otica-santa-quiteria.html');
writePage(renderOticaVilaIzabel, 'dist/otica-vila-izabel.html');
writePage(renderOticaParolin, 'dist/otica-parolin.html');
writePage(renderOticaBigorrilho, 'dist/otica-bigorrilho.html');
writePage(renderOticaCristoRei, 'dist/otica-cristo-rei.html');
writePage(renderOticaEcoville, 'dist/otica-ecoville.html');
writePage(renderOticaJardimBotanico, 'dist/otica-jardim-botanico.html');
writePage(renderOticaJuveve, 'dist/otica-juveve.html');
writePage(renderOticaJardimDasAmericas, 'dist/otica-jardim-das-americas.html');
writePage(renderOticaTaruma, 'dist/otica-taruma.html');
writePage(renderOticaMerces, 'dist/otica-merces.html');
writePage(renderOticaCabral, 'dist/otica-cabral.html');
writePage(renderOticaAltoDaXV, 'dist/otica-alto-da-xv.html');
writePage(renderOticaHugoLange, 'dist/otica-hugo-lange.html');
writePage(renderOticaTingui, 'dist/otica-tingui.html');
writePage(renderOticaAbranches, 'dist/otica-abranches.html');
writePage(renderOticaAltoDaGloria, 'dist/otica-alto-da-gloria.html');
writePage(renderOticaBairroAlto, 'dist/otica-bairro-alto.html');
writePage(renderOticaGuabirotuba, 'dist/otica-guabirotuba.html');
writePage(renderOticaSaoLourenco, 'dist/otica-sao-lourenco.html');
writePage(renderOticaSeminario, 'dist/otica-seminario.html');
// Home por último: writePage lê dist/index.html como template a cada chamada,
// então a home prerenderizada sobrescreve o shell SPA só depois das demais.
writePage(renderOticaAdrianopolis, 'dist/otica-adrianopolis.html');
writePage(renderOticaAgudosDoSul, 'dist/otica-agudos-do-sul.html');
writePage(renderOticaAlmiranteTamandare, 'dist/otica-almirante-tamandare.html');
writePage(renderOticaAtuba, 'dist/otica-atuba.html');
writePage(renderOticaAugusta, 'dist/otica-augusta.html');
writePage(renderOticaBalsaNova, 'dist/otica-balsa-nova.html');
writePage(renderOticaBarigui, 'dist/otica-barigui.html');
writePage(renderOticaBarreirinha, 'dist/otica-barreirinha.html');
writePage(renderOticaBoaVista, 'dist/otica-boa-vista.html');
writePage(renderOticaBocaiuvaDoSul, 'dist/otica-bocaiuva-do-sul.html');
writePage(renderOticaBomRetiro, 'dist/otica-bom-retiro.html');
writePage(renderOticaCampinaGrandeDoSul, 'dist/otica-campina-grande-do-sul.html');
writePage(renderOticaCampoDeSantana, 'dist/otica-campo-de-santana.html');
writePage(renderOticaCampoDoTenente, 'dist/otica-campo-do-tenente.html');
writePage(renderOticaCampoLargo, 'dist/otica-campo-largo.html');
writePage(renderOticaCampoMagro, 'dist/otica-campo-magro.html');
writePage(renderOticaCapaoDaImbuia, 'dist/otica-capao-da-imbuia.html');
writePage(renderOticaCascatinha, 'dist/otica-cascatinha.html');
writePage(renderOticaCentroCivico, 'dist/otica-centro-civico.html');
writePage(renderOticaCerroAzul, 'dist/otica-cerro-azul.html');
writePage(renderOticaContenda, 'dist/otica-contenda.html');
writePage(renderOticaDoutorUlysses, 'dist/otica-doutor-ulysses.html');
writePage(renderOticaItaperucu, 'dist/otica-itaperucu.html');
writePage(renderOticaLapa, 'dist/otica-lapa.html');
writePage(renderOticaMandirituba, 'dist/otica-mandirituba.html');
writePage(renderOticaMossungue, 'dist/otica-mossungue.html');
writePage(renderOticaNeoVille, 'dist/otica-neo-ville.html');
writePage(renderOticaOrleans, 'dist/otica-orleans.html');
writePage(renderOticaPien, 'dist/otica-pien.html');
writePage(renderOticaPilarzinho, 'dist/otica-pilarzinho.html');
writePage(renderOticaPiraquara, 'dist/otica-piraquara.html');
writePage(renderOticaQuatroBarras, 'dist/otica-quatro-barras.html');
writePage(renderOticaQuitandinha, 'dist/otica-quitandinha.html');
writePage(renderOticaRioBrancoDoSul, 'dist/otica-rio-branco-do-sul.html');
writePage(renderOticaRioNegro, 'dist/otica-rio-negro.html');
writePage(renderOticaRiviera, 'dist/otica-riviera.html');
writePage(renderOticaSantaCandida, 'dist/otica-santa-candida.html');
writePage(renderOticaSantoInacio, 'dist/otica-santo-inacio.html');
writePage(renderOticaSaoFrancisco, 'dist/otica-sao-francisco.html');
writePage(renderOticaSaoJoao, 'dist/otica-sao-joao.html');
writePage(renderOticaTerminalSitioCercado, 'dist/otica-terminal-sitio-cercado.html');
writePage(renderOticaTijucasDoSul, 'dist/otica-tijucas-do-sul.html');
writePage(renderOticaTunasDoParana, 'dist/otica-tunas-do-parana.html');
writePage(renderOticaVilaFormosa, 'dist/otica-vila-formosa.html');
writePage(renderOticaVilaGuaira, 'dist/otica-vila-guaira.html');
writePage(renderOticaVilaSandra, 'dist/otica-vila-sandra.html');
writePage(renderHome, 'dist/index.html');
