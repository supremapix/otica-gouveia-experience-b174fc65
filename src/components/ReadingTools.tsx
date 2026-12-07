import { OPEN_GOUVEIA_SHARE } from './SharePanel';
import { useEffect, useState } from 'react';
export default function ReadingTools() {
  const [size, setSize] = useState(() => {
    try { return Math.min(200, Math.max(100, Number(localStorage.getItem('gouveia-text-size')) || 100)); } catch { return 100; }
  });
  useEffect(() => {
    document.documentElement.style.fontSize = `${size}%`;
    document.documentElement.dataset.largeText = String(size > 100);
    try { localStorage.setItem('gouveia-text-size', String(size)); } catch { /* Private browsing */ }
  }, [size]);
  return <section className="reading-tools" aria-label="Leitura e compartilhamento">
    <div><h2>Leia com conforto</h2><p>Ajuste o tamanho do texto deste site.</p></div>
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={() => setSize(s => Math.max(100, s - 25))} disabled={size === 100} aria-label="Diminuir texto">A−</button>
      <button type="button" onClick={() => setSize(s => Math.min(200, s + 25))} disabled={size === 200} aria-label="Ampliar texto">A+</button>
      <button type="button" onClick={() => setSize(100)}>Restaurar texto</button>
      <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_GOUVEIA_SHARE))}>Compartilhar página</button>
    </div>
    <p role="status">Texto: {size}%.</p>
  </section>;
}
