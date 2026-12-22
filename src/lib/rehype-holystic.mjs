// Transforma bloques especiales del texto de las noticias (los que inserta el gestor de contenidos)
// en HTML de la web. Sin dependencias: recorre el árbol HTML (hast) que genera Astro.
//
//   <div data-embed="URL"></div>        → Instagram, X/Twitter o YouTube. Se muestra una tarjeta y el
//                                         contenido de la red solo se carga si el lector pulsa (así la web
//                                         sigue sin cookies ni rastreadores de terceros).
//   <div data-galeria> <img src alt> … </div> → galería en carrusel; el alt de cada foto es su pie.
//   <div data-fila="pie"> <img> <img> </div> → dos fotos en fila con un pie común.
//   ![texto](foto.jpg "Pie de foto")    → foto con pie de foto (el «título» de la imagen es el pie).

const el = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const txt = (value) => ({ type: 'text', value });

export function tipoEmbed(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  const h = u.hostname.replace(/^www\.|^m\./, '');
  if (h === 'youtu.be') return { red: 'youtube', id: u.pathname.slice(1, 12) };
  if (h.endsWith('youtube.com') || h === 'youtube-nocookie.com') {
    const id = u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1];
    return id ? { red: 'youtube', id } : null;
  }
  if (h === 'instagram.com') {
    const m = u.pathname.match(/^\/(p|reel|tv)\/([\w-]+)/);
    return m ? { red: 'instagram', url: `https://www.instagram.com/${m[1]}/${m[2]}/` } : null;
  }
  if (h === 'twitter.com' || h === 'x.com') {
    const m = u.pathname.match(/^\/(\w+)\/status\/(\d+)/);
    return m ? { red: 'x', url: `https://twitter.com/${m[1]}/status/${m[2]}`, cuenta: m[1] } : null;
  }
  return null;
}

function embed(url) {
  const t = tipoEmbed(url);
  if (!t) return el('p', {}, [el('a', { href: url, rel: 'noopener', target: '_blank' }, [txt(url)])]);
  if (t.red === 'youtube') {
    return el('div', { className: ['embed', 'embed--video'], dataYoutube: t.id }, [
      el('button', { type: 'button', className: ['embed__boton'], ariaLabel: 'Reproducir el vídeo (se carga desde YouTube)' }, [
        el('img', { src: `https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`, alt: '', loading: 'lazy', width: 480, height: 360 }),
        el('span', { className: ['embed__play'], ariaHidden: 'true' }, [txt('▶')]),
      ]),
      el('p', { className: ['embed__nota'] }, [txt('Al reproducir, el vídeo se carga desde YouTube. '),
        el('a', { href: `https://www.youtube.com/watch?v=${t.id}`, rel: 'noopener', target: '_blank' }, [txt('Verlo en YouTube')])]),
    ]);
  }
  const nombre = t.red === 'instagram' ? 'Instagram' : 'X (Twitter)';
  return el('div', { className: ['embed', 'embed--red', `embed--${t.red}`], dataRed: t.red, dataUrl: t.url }, [
    el('p', { className: ['embed__titulo'] }, [txt(`Publicación en ${nombre}`)]),
    el('div', { className: ['embed__acciones'] }, [
      el('button', { type: 'button', className: ['boton'] }, [txt('Ver aquí')]),
      el('a', { className: ['boton', 'boton--linea'], href: t.url, rel: 'noopener', target: '_blank' }, [txt(`Abrir en ${nombre}`)]),
    ]),
    el('p', { className: ['embed__nota'] }, [txt(`Al pulsar «Ver aquí» se carga contenido de ${nombre}, que puede usar sus propias cookies.`)]),
  ]);
}

function galeria(node) {
  const fotos = [];
  const recoger = (n) => {
    if (n.type === 'element' && n.tagName === 'img') fotos.push({ src: n.properties.src, pie: n.properties.alt || '' });
    (n.children || []).forEach(recoger);
  };
  recoger(node);
  if (!fotos.length) return null;
  return el('figure', { className: ['galeria'], dataGaleria: '' }, [
    el('div', { className: ['galeria__pista'], tabIndex: 0, ariaLabel: `Galería de ${fotos.length} fotos` },
      fotos.map((f, i) => el('figure', { className: ['galeria__foto'] }, [
        el('img', { src: f.src, alt: f.pie, loading: i < 2 ? 'eager' : 'lazy' }),
        ...(f.pie ? [el('figcaption', {}, [txt(f.pie)])] : []),
      ]))),
    el('div', { className: ['galeria__controles'] }, [
      el('button', { type: 'button', className: ['galeria__ant'], ariaLabel: 'Foto anterior' }, [txt('←')]),
      el('span', { className: ['galeria__cuenta'] }, [txt(`1 / ${fotos.length}`)]),
      el('button', { type: 'button', className: ['galeria__sig'], ariaLabel: 'Foto siguiente' }, [txt('→')]),
    ]),
  ]);
}

function fila(node, pie) {
  const fotos = [];
  const recoger = (n) => { if (n.type === 'element' && n.tagName === 'img') fotos.push(n.properties.src); (n.children || []).forEach(recoger); };
  recoger(node);
  return el('figure', { className: ['fila'] }, [
    el('div', { className: ['fila__fotos'] }, fotos.map((src) => el('img', { src, alt: '', loading: 'lazy' }))),
    ...(pie ? [el('figcaption', {}, [txt(pie)])] : []),
  ]);
}

// Astro deja el HTML escrito en el Markdown como nodos «raw»: se leen con expresiones regulares.
const attr = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function imgsRaw(v) {
  return [...v.matchAll(/<img\s+src="([^"]*)"(?:\s+alt="([^"]*)")?\s*\/?>/g)]
    .map((m) => el('img', { src: attr(m[1]), alt: attr(m[2] || '') }));
}
function desdeRaw(n) {
  const v = n.value.trim();
  let m = v.match(/^<div data-embed="([^"]*)"><\/div>$/);
  if (m) return embed(attr(m[1]));
  m = v.match(/^<div data-galeria>([\s\S]*)<\/div>$/);
  if (m) return galeria(el('div', {}, imgsRaw(m[1]))) || n;
  m = v.match(/^<div data-fila="([^"]*)">([\s\S]*)<\/div>$/);
  if (m) return fila(el('div', {}, imgsRaw(m[2])), attr(m[1]));
  return n;
}

export default function rehypeHolystic() {
  return (tree) => {
    const visitar = (padre) => {
      if (!padre.children) return;
      padre.children = padre.children.map((n) => {
        if (n.type === 'raw') return desdeRaw(n);
        if (n.type !== 'element') return n;
        const p = n.properties || {};
        if (n.tagName === 'div' && p.dataEmbed) return embed(String(p.dataEmbed));
        if (n.tagName === 'div' && p.dataGaleria !== undefined) return galeria(n) || n;
        if (n.tagName === 'div' && p.dataFila !== undefined) return fila(n, String(p.dataFila || ''));
        // Párrafo que solo contiene una imagen con título → figura con pie de foto
        if (n.tagName === 'p') {
          const hijos = n.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
          if (hijos.length === 1 && hijos[0].tagName === 'img' && hijos[0].properties.title) {
            const img = hijos[0];
            const pie = String(img.properties.title);
            delete img.properties.title;
            img.properties.loading = 'lazy';
            return el('figure', { className: ['foto'] }, [img, el('figcaption', {}, [txt(pie)])]);
          }
        }
        visitar(n);
        return n;
      });
    };
    visitar(tree);
  };
}
