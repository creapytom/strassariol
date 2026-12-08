/* STRASSARIOL · BUILD
   Netlify lo esegue a ogni pubblicazione (vedi netlify.toml) e crea la cartella dist/ con:
   - la home in italiano (/) e in inglese (/en/)
   - una pagina per ogni mercatino (/mercatini/<id>/ e /en/markets/<id>/)
   - una pagina per ogni provincia (/provincia/<nome>/ e /en/province/<nome>/)
   - sitemap.xml e robots.txt per Google
   I dati vengono da dati.js e mappa.js: si modificano lì, le pagine si aggiornano da sole. */
const fs = require('fs'), path = require('path'), vm = require('vm');

const SITE = 'https://strassariol.netlify.app';
// Statistiche: codice GoatCounter (strassariol.goatcounter.com). Lascia vuoto per disattivarle.
const GOAT = 'strassariol';
const OUT = path.join(__dirname, 'dist');
const ASSETS = ['dati.js', 'mappa.js', 'sw.js', 'manifest.webmanifest', 'icona.svg', 'icona-192.png', 'icona-512.png', 'apple-touch-icon.png', 'anteprima.png'];

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'dati.js'), 'utf8') + ';this.D=D;this.MERCE=typeof MERCE!=="undefined"?MERCE:{};', ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'mappa.js'), 'utf8') + ';this.LL=typeof LL!=="undefined"?LL:{};', ctx);
const { D, MERCE } = ctx;

const PROV = { VR: 'Verona', VI: 'Vicenza', PD: 'Padova', VE: 'Venezia', TV: 'Treviso', BL: 'Belluno', RO: 'Rovigo' };
const PROV_EN = { VR: 'Verona', VI: 'Vicenza', PD: 'Padua', VE: 'Venice', TV: 'Treviso', BL: 'Belluno', RO: 'Rovigo' };
const slugP = p => PROV[p].toLowerCase();
const TIPO = { antiquariato: ["dell'antiquariato", 'antiques'], vintage: ['vintage', 'vintage'], usato: ["dell'usato", 'flea'] };

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
const nmEn = n => n.replace('(domenica)', '(Sunday)').replace('(sabato)', '(Saturday)');

const M = D.map(([id, comune, prov, luogo, q, r, orari, pp, ph, nota, x]) => ({
  id, nome: comune, prov, luogo, q, orari, nota: nota || '', tipo: (x && x.tipo) || 'antiquariato', dc: !!(x && x.dc), merce: MERCE[id] || null
}));

const U = {
  home: l => l === 'en' ? '/en/' : '/',
  m: (l, id) => l === 'en' ? `/en/markets/${id}/` : `/mercatini/${id}/`,
  p: (l, p) => l === 'en' ? `/en/province/${slugP(p)}/` : `/provincia/${slugP(p)}/`
};

const tpl = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

function directory(l) {
  const h = l === 'en' ? 'All markets by province' : 'Tutti i mercatini per provincia';
  const cols = Object.keys(PROV).map(p => {
    const ms = M.filter(m => m.prov === p).sort((a, b) => a.nome.localeCompare(b.nome, 'it'));
    return `<div><h3><a href="${U.p(l, p)}">${esc(l === 'en' ? PROV_EN[p] : PROV[p])}</a></h3><ul>${ms.map(m => `<li><a href="${U.m(l, m.id)}">${esc(l === 'en' ? nmEn(m.nome) : m.nome)}</a></li>`).join('')}</ul></div>`;
  }).join('');
  return `<section class="wrap dir" aria-label="${h}"><h2>${h}</h2><div class="dg">${cols}</div></section>`;
}

function page({ l, url, alt, title, desc, page, art = '', intro = '' }) {
  const abs = SITE + url;
  const head = [
    `<link rel="canonical" href="${abs}">`,
    `<link rel="alternate" hreflang="it" href="${SITE + alt.it}">`,
    `<link rel="alternate" hreflang="en" href="${SITE + alt.en}">`,
    `<link rel="alternate" hreflang="x-default" href="${SITE + alt.it}">`,
    page ? `<script>window.PAGE=${JSON.stringify({ ...page, alt })}</script>` : ''
  ].join('\n');
  let s = tpl
    .replace('<html lang="it">', `<html lang="${l}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${abs}">`)
    .replace('<!--HEAD-->', head)
    .replace('<!--DIR-->', directory(l))
    .replace('<!--INTRO-->', intro)
    .replace('<!--ART-->', art)
    .replace('<!--GC-->', GOAT ? `<script data-goatcounter="https://${GOAT}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : '');
  const file = path.join(OUT, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, s);
  return abs;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const a of ASSETS) if (fs.existsSync(path.join(__dirname, a))) fs.copyFileSync(path.join(__dirname, a), path.join(OUT, a));

const urls = [];
const add = (alt) => urls.push(alt);

// Home
const homeAlt = { it: '/', en: '/en/' };
page({ l: 'it', url: '/', alt: homeAlt, title: "Strassariol · Mercatini dell'antiquariato in Veneto", desc: "Tutti i mercatini dell'antiquariato, vintage e usato del Veneto: prossime date, mappa, calendario, cosa trovi e consigli di chi li gira davvero.", page: {} });
page({ l: 'en', url: '/en/', alt: homeAlt, title: 'Strassariol · Antique and flea markets in Veneto', desc: "Every antiques, vintage and flea market in Veneto, Italy: next dates, map, calendar, what you'll find and tips from people who go.", page: { lang: 'en' } });
add(homeAlt);

// Mercatini
for (const m of M) {
  const alt = { it: U.m('it', m.id), en: U.m('en', m.id) };
  const [tIt, tEn] = TIPO[m.tipo];
  const pIt = PROV[m.prov], pEn = PROV_EN[m.prov];
  const mIt = m.merce ? m.merce[0] : '', mEn = m.merce ? m.merce[1] : '';
  page({
    l: 'it', url: alt.it, alt, page: { lang: 'it', m: m.id },
    title: `${m.nome} – mercatino ${tIt}: date, orari e cosa trovi | Strassariol`,
    desc: cut(`${m.nome} (${m.prov}): ${m.q}${m.orari ? ', ' + m.orari : ''}. ${mIt}`, 158),
    art: `<article class="art"><h1>${esc(m.nome)}: mercatino ${tIt}</h1><p>${esc(m.q)}${m.orari ? ' · ' + esc(m.orari) : ''}</p><p>${esc(m.luogo)}, provincia di ${esc(pIt)}</p>${mIt ? `<h2>Cosa trovi</h2><p>${esc(mIt)}</p>` : ''}${m.nota ? `<p>${esc(m.nota)}</p>` : ''}<p><a href="${U.p('it', m.prov)}">Altri mercatini in provincia di ${esc(pIt)}</a></p></article>`
  });
  page({
    l: 'en', url: alt.en, alt, page: { lang: 'en', m: m.id },
    title: `${nmEn(m.nome)} – ${tEn} market: dates, hours and what to find | Strassariol`,
    desc: cut(`${tEn[0].toUpperCase() + tEn.slice(1)} market in ${nmEn(m.nome)} (${pEn}, Veneto): next dates, opening hours and what you'll find. ${mEn}`, 158),
    art: `<article class="art"><h1>${esc(nmEn(m.nome))}: ${tEn} market</h1><p>${esc(m.luogo)}, province of ${esc(pEn)}</p>${mEn ? `<h2>What you'll find</h2><p>${esc(mEn)}</p>` : ''}<p><a href="${U.p('en', m.prov)}">More markets in the province of ${esc(pEn)}</a></p></article>`
  });
  add(alt);
}

// Province
for (const p of Object.keys(PROV)) {
  const alt = { it: U.p('it', p), en: U.p('en', p) };
  const n = M.filter(m => m.prov === p).length;
  page({
    l: 'it', url: alt.it, alt, page: { lang: 'it', prov: p },
    title: `Mercatini dell'antiquariato in provincia di ${PROV[p]}: date ${new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0)} | Strassariol`,
    desc: `I ${n} mercatini di antiquariato, vintage e usato in provincia di ${PROV[p]}: prossime date, orari, mappa e cosa trovi in ognuno.`,
    intro: `<div class="pin" id="pintro"><h1>Mercatini in provincia di ${esc(PROV[p])}</h1><p>${n} mercatini di antiquariato, vintage e usato: prossime date, orari e cosa trovi.</p></div>`
  });
  page({
    l: 'en', url: alt.en, alt, page: { lang: 'en', prov: p },
    title: `Antique and flea markets in the province of ${PROV_EN[p]} | Strassariol`,
    desc: `All ${n} antiques, vintage and flea markets in the province of ${PROV_EN[p]}, Veneto: next dates, hours, map and what you'll find.`,
    intro: `<div class="pin" id="pintro"><h1>Markets in the province of ${esc(PROV_EN[p])}</h1><p>${n} antiques, vintage and flea markets: next dates, hours and what you'll find.</p></div>`
  });
  add(alt);
}

// Sitemap e robots
const day = new Date().toISOString().slice(0, 10);
const sm = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  urls.flatMap(a => ['it', 'en'].map(l => `<url><loc>${SITE + a[l]}</loc><lastmod>${day}</lastmod><xhtml:link rel="alternate" hreflang="it" href="${SITE + a.it}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE + a.en}"/></url>`)).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sm);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Strassariol: ${urls.length * 2} pagine create in dist/`);
