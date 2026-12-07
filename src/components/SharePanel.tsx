import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Copy, Download, Share2, X } from 'lucide-react';
import './SharePanel.css';

const HOST = 'https://www.gouveiacuritiba.com.br';
const IMAGE = '/og-otica-gouveia.jpg';
export const OPEN_GOUVEIA_SHARE = 'gouveia:open-share';

export default function SharePanel() {
  const { pathname, hash } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState('');
  const [title, setTitle] = useState('Ótica Gouveia');
  const [nativeShare, setNativeShare] = useState(false);
  const url = HOST + pathname + hash;
  const text = 'Confira na Ótica Gouveia: ' + title;
  const shareText = text + '\n' + url;
  const encoded = encodeURIComponent(url);
  const networks = [
    ['WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(shareText)],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encoded],
    ['Instagram (copiar)', ''],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded],
    ['Pinterest', 'https://pinterest.com/pin/create/button/?url=' + encoded + '&media=' + encodeURIComponent(HOST + IMAGE) + '&description=' + encodeURIComponent(text)],
    ['Threads', 'https://www.threads.net/intent/post?text=' + encodeURIComponent(shareText)],
    ['X', 'https://twitter.com/intent/tweet?url=' + encoded + '&text=' + encodeURIComponent(text)],
  ];

  useEffect(() => {
    setNativeShare(typeof navigator.share === 'function');
    const open = () => {
      const panel = dialog.current;
      if (!panel || panel.open) return;
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setTitle(document.title || 'Ótica Gouveia');
      setStatus('');
      panel.showModal();
      setVisible(true);
    };
    window.addEventListener(OPEN_GOUVEIA_SHARE, open);
    return () => window.removeEventListener(OPEN_GOUVEIA_SHARE, open);
  }, []);

  useEffect(() => { dialog.current?.close(); }, [pathname, hash]);

  const copy = async (forInstagram = false) => {
    try {
      await navigator.clipboard.writeText(shareText);
      setStatus(forInstagram ? 'Texto e link copiados. Cole em uma mensagem no Instagram.' : 'Texto e link copiados.');
    } catch {
      document.getElementById('gouveia-share-url')?.focus();
      setStatus('Selecione e copie o endereço abaixo.');
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title, text: 'Conheça a Ótica Gouveia.', url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setStatus('Use um dos botões abaixo para compartilhar.');
    }
  };

  return <>
    <button type="button" className="gouveia-share-float" aria-label="Compartilhar esta página"
      aria-haspopup="dialog" aria-controls="gouveia-share-panel" aria-expanded={visible}
      onClick={() => window.dispatchEvent(new Event(OPEN_GOUVEIA_SHARE))}>
      <Share2 size={21} aria-hidden="true" /><span>Compartilhar</span>
    </button>
    <dialog ref={dialog} id="gouveia-share-panel" className="gouveia-share-dialog"
      aria-labelledby="gouveia-share-title"
      onClose={() => { setVisible(false); opener.current?.focus(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) event.currentTarget.close();
      }}>
      <div className="gouveia-share-head">
        <h2 id="gouveia-share-title">Compartilhar página</h2>
        <button type="button" aria-label="Fechar compartilhamento" autoFocus onClick={() => dialog.current?.close()}><X size={24} aria-hidden="true" /></button>
      </div>
      <p>Envie o link desta página ou baixe a imagem da Ótica Gouveia.</p>
      {visible && <img src={IMAGE} width="1200" height="630" alt="Ótica Gouveia em Curitiba: óculos de sol e WhatsApp (41) 99161-0663" />}
      <div className="gouveia-share-grid">
        {networks.map(([name, href]) => href
          ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={'Compartilhar no ' + name + ' (abre nova aba)'}>{name}</a>
          : <button type="button" key={name} onClick={() => void copy(true)}>{name}</button>)}
        {nativeShare && <button type="button" onClick={() => void share()}>Mais opções</button>}
      </div>
      <div className="gouveia-share-grid gouveia-share-primary">
        <button type="button" onClick={() => void copy()}><Copy size={18} aria-hidden="true" />Copiar texto e link</button>
        <a href={IMAGE} download="otica-gouveia.jpg"><Download size={18} aria-hidden="true" />Baixar imagem</a>
      </div>
      <label htmlFor="gouveia-share-url">Link desta página</label>
      <input id="gouveia-share-url" readOnly value={url} onFocus={event => event.currentTarget.select()} />
      <div role="status" aria-live="polite">{status}</div>
    </dialog>
  </>;
}
