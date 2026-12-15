import { Link } from 'react-router-dom';
import GouveiaLensGallery from './GouveiaLensGallery';
import { ArrowUpRight, MapPin } from 'lucide-react';
export default function EditorialHero(){return <>
<div id="home" className="gv-home-opening">
<GouveiaLensGallery />
<section className="gv-hero gv-hero-after-gallery">
 <div className="gv-hero-copy"><p className="gv-eyebrow">ÓTICA GOUVEIA · CURITIBA</p><h1>Ótica em Curitiba:<br/>óculos para viver o <em>seu dia.</em></h1><p className="gv-hero-description">Seu estilo, sua rotina, suas escolhas. Conheça nossas armações e lentes e conte com a equipe para escolher com calma.</p><div className="gv-hero-actions"><Link className="gv-button" to="/produtos">Explore o catálogo <ArrowUpRight size={21}/></Link><a className="gv-text-link" href="https://wa.me/5541991610663" target="_blank" rel="noopener noreferrer">Converse com a equipe ↗</a></div><a className="gv-address-note" href="https://maps.app.goo.gl/GhqcM45P9vZA8jMN9" target="_blank" rel="noopener noreferrer"><MapPin size={20}/><span>Veja como chegar.<br/><strong>Rua Nicola Pellanda, 1286</strong></span></a></div>
</section>
</div>
<section className="gv-category-strip" aria-label="Explore nossas coleções"><div><span>ENCONTRE SEU PRÓXIMO PAR</span><p>Um estilo para cada momento.</p></div>{[['Óculos de grau','Para a sua rotina'],['Óculos de sol','Seu estilo ao ar livre'],['Linha infantil','Escolhas para os pequenos']].map(([title,desc],i)=><Link to="/produtos" key={title}><small>0{i+1}</small><span><strong>{title}</strong><span>{desc}</span></span><ArrowUpRight size={20}/></Link>)}</section>
</>;}
