import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import './gouveia-lens-gallery.css';

const slides = [
  { photo: '354f71c7-bae6-44ac-ac04-89d830bbdff7', alt: 'Óculos de sol Ray-Ban Aviator com estojo', title: 'Ray-Ban Aviator', category: 'Óculos de sol', w: 800, h: 800 },
  { photo: 'd3ddb8a3-b37c-478e-a768-7517a36330e5', alt: 'Armações da coleção Ana Hickmann ao lado do estojo rosa', title: 'Ana Hickmann Collection', category: 'Armações', w: 1080, h: 1350 },
  { photo: '93936557-38ff-45d9-9298-fca9a24ce61d', alt: 'Óculos infantis da linha Disney Pixar Kids', title: 'Disney Pixar Kids', category: 'Linha infantil', w: 1080, h: 1080 },
  { photo: '593e7657-b084-4527-afc6-3be7b4cf974c', alt: 'Armações da linha HB Switch Clip-On vistas de perto', title: 'HB Switch Clip-On', category: 'Clip-On', w: 1440, h: 1664 },
];
const period = 7000;

export default function GouveiaLensGallery() {
  const [frame, setFrame] = useState({ current: 0, previous: -1, version: 0, forward: true });
  const [ready, setReady] = useState(() => new Set([0]));
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const rotating = motion && !paused && !hover && !hidden;
  const slide = slides[frame.current];

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChanged = () => setMotion(!preference.matches);
    const visibilityChanged = () => setHidden(document.hidden);
    motionChanged();
    visibilityChanged();
    preference.addEventListener('change', motionChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
    return () => {
      preference.removeEventListener('change', motionChanged);
      document.removeEventListener('visibilitychange', visibilityChanged);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      setFrame(({ current, version }) => ({ previous: current, current: (current + 1) % slides.length, version: version + 1, forward: true }));
    }, period);
    return () => window.clearTimeout(timer);
  }, [rotating, frame.version]);

  function select(index: number, forward?: boolean) {
    setPaused(true);
    setFrame((last) => last.current === index ? last : ({
      previous: last.current, current: index, version: last.version + 1, forward: forward ?? index > last.current,
    }));
  }

  function step(direction: number) {
    select((frame.current + direction + slides.length) % slides.length, direction > 0);
  }

  return <section className="gv-lens-gallery" aria-label="Vitrine da Ótica Gouveia" aria-roledescription="carrossel"
    onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    onFocusCapture={(event) => { if (!(event.target instanceof Element) || !event.target.closest('[data-lens-rotation]')) setPaused(true); }}
    onKeyDown={(event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }}
  >
    <div className="gv-lens-stage" data-direction={frame.forward ? 'next' : 'previous'}
      onTouchStart={(event) => { const p = event.touches[0]; touch.current = { x: p.clientX, y: p.clientY }; }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={(event) => {
        const first = touch.current;
        const last = event.changedTouches[0];
        touch.current = null;
        if (!first || !last) return;
        const dx = last.clientX - first.x;
        if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(last.clientY - first.y) * 1.3) step(dx < 0 ? 1 : -1);
      }}
    >
      {slides.map((item, i) => {
        const active = i === frame.current;
        return <div key={item.photo} className="gv-lens-frame" aria-hidden={!active} data-active={active}
          data-previous={i === frame.previous} data-ready={ready.has(i)} data-reveal={active && frame.version > 0}>
          <img src={`/lovable-uploads/${item.photo}.webp`} alt={item.alt} width={item.w} height={item.h}
            loading={active ? 'eager' : 'lazy'} decoding="async" fetchPriority={i === 0 ? 'high' : 'low'}
            onLoad={() => setReady((known) => known.has(i) ? known : new Set([...known, i]))} />
        </div>;
      })}
    </div>
    <div className="gv-lens-bar">
      <div className="gv-lens-caption" aria-live={rotating ? 'off' : 'polite'}>
        <span>{slide.category}</span>
        <Link to="/produtos" aria-label={`${slide.title}. Explorar o catálogo`}>{slide.title}<ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="gv-lens-controls" role="group" aria-label="Controles da vitrine">
        {motion && <button type="button" data-lens-rotation aria-label={paused ? 'Reproduzir a vitrine' : 'Pausar a vitrine'} onClick={() => setPaused((value) => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>}
        <button type="button" aria-label="Foto anterior" onClick={() => step(-1)}><ChevronLeft size={21} aria-hidden="true" /></button>
        <button type="button" aria-label="Próxima foto" onClick={() => step(1)}><ChevronRight size={21} aria-hidden="true" /></button>
      </div>
      <div className="gv-lens-scenes" role="group" aria-label="Escolher coleção">
        {slides.map((item, i) => <button key={item.photo} type="button" aria-label={`Mostrar ${item.category}`} aria-pressed={i === frame.current} onClick={() => select(i)}>
          <span className="gv-lens-track" aria-hidden="true">{i === frame.current && <i key={`${frame.version}-${rotating}`} data-running={rotating} />}</span>
          <span>{item.category}</span>
        </button>)}
      </div>
    </div>
  </section>;
}
