/* ==========================================================================
   Destination de Rev' — Moteur Cinématique & Interactif
   Hero Mask-Wipe + Brume + Ken Burns + Parallaxe Nuages + Rail Orbital +
   Popovers Recherche/Calendrier/Voyageurs + Vol Shared-Element (#fly)
   ========================================================================== */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const WA_NUMBER = '2250142998961';
const waUrl = (txt) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(txt)}`;

const ICON = {
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>'
};

/* Résolution d'URL 100% compatible avec le proxy d'aperçu distant :
   lit l'attribut src déjà réécrit sur les balises <img> statiques de index.html */
function assetUrl(relPath) {
  if (!relPath) return '';
  const clean = relPath.split('?')[0];
  const manifestEl = document.querySelector(`#asset-manifest img[data-rel="${clean}"]`);
  if (manifestEl) {
    return manifestEl.getAttribute('src') || manifestEl.src;
  }
  const logoEl = document.querySelector('.brand__logo');
  if (logoEl) {
    const logoSrc = logoEl.getAttribute('src') || logoEl.src;
    const idx = logoSrc.indexOf('assets/logo.svg');
    if (idx !== -1) {
      const prefix = logoSrc.slice(0, idx);
      const qIdx = logoSrc.indexOf('?', idx);
      const suffix = qIdx !== -1 ? logoSrc.slice(qIdx) : '';
      return prefix + clean + suffix;
    }
  }
  return relPath;
}

const IMG = {
  logo: 'assets/logo.svg',
  dubai: 'assets/images/ddr/stay-dubai.jpg',
  dubaiGal1: 'assets/images/ddr/gal-dubai-1.jpg',
  dubaiGal2: 'assets/images/ddr/gal-dubai-2.jpg',
  nicemonaco: 'assets/images/ddr/stay-nice-monaco.jpg',
  nicemonaco2: 'assets/images/ddr/stay-nice-monaco-2.jpg',
  niceGal1: 'assets/images/ddr/gal-nice-1.jpg',
  niceGal2: 'assets/images/ddr/gal-nice-2.jpg',
  zanzibar: 'assets/images/ddr/stay-zanzibar.jpg',
  seychelles: 'assets/images/ddr/stay-seychelles.jpg',
  mauritius: 'assets/images/ddr/stay-maurice.jpg',
  heroDecouvrez: 'assets/images/ddr/hero-decouvrez.jpg',
  heroReves: 'assets/images/ddr/hero-reves.jpg',
  heroFetes: 'assets/images/ddr/hero-fetes.jpg',
  paris: 'assets/images/paris.jpg',
  newyork: 'assets/images/new-york.jpg',
  istanbul: 'assets/images/istanbul.jpg',
  london: 'assets/images/london.jpg',
  barcelona: 'assets/images/ddr/act-sagrada.jpg',
  rome: 'assets/images/rome.jpg',
  tokyo: 'assets/images/tokyo.jpg',
  casablanca: 'assets/images/casablanca.jpg',
  clouds: 'assets/images/clouds.jpg',
  srvFlight: 'assets/images/ddr/srv-billet.jpg',
  srvVisa: 'assets/images/ddr/srv-visa-dubai.jpg',
  srvVisaZanzibar: 'assets/images/ddr/srv-visa-zanzibar.jpg',
  srvAssurance: 'assets/images/ddr/srv-assurance.jpg',
  srvHotel: 'assets/images/ddr/srv-hotel.jpg',
  srvTransfert: 'assets/images/ddr/srv-transfert.jpg',
  srvPackage: 'assets/images/ddr/srv-package.jpg',
  agenceEquipe: 'assets/images/ddr/agence-equipe.jpg',
  agenceBureau: 'assets/images/ddr/agence-bureau.jpg',
  actLasVegas: 'assets/images/ddr/act-las-vegas.jpg',
  actMadrid: 'assets/images/ddr/act-madrid.jpg',
  actDubaiDesert: 'assets/images/ddr/act-dubai-desert.jpg',
  actDubaiYacht: 'assets/images/ddr/act-dubai-yacht.jpg',
  actDubaiShow: 'assets/images/ddr/act-laperle.jpg',
  actAinDubai: 'assets/images/ddr/act-aindubai.jpg',
  actAbuDhabi: 'assets/images/ddr/act-abudhabi.jpg',
  actSeine: 'assets/images/ddr/act-seine.jpg',
  actLouvre: 'assets/images/ddr/act-louvre.jpg',
  actVersailles: 'assets/images/ddr/act-versailles.jpg',
  actNotreDame: 'assets/images/ddr/act-notredame.jpg',
  actSagrada: 'assets/images/ddr/act-sagrada.jpg',
  actBahamas: 'assets/images/ddr/act-bahamas.jpg',
  actCapeTown: 'assets/images/ddr/act-capetown.jpg',
  actMasaiMara: 'assets/images/ddr/act-masaimara.jpg'
};

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('show'), 2900);
}

/* ---------- 1. Slides du Hero Orbital (Images officielles Destination de Rev') ---------- */
const SL = [
  {
    img: IMG.dubai,
    title: ['BIENVENUE À DUBAÏ'],
    thumb: 3,
    h: 'Dubaï • 7 nuitées',
    p: 'Musée du Futur, Sheikh Zayed Road, luxe et désert doré dès 1 375 000 F CFA au départ d’Abidjan.',
    pos: 'center 48%',
    destName: 'Dubaï'
  },
  {
    img: IMG.nicemonaco,
    title: ['NICE & MONACO'],
    thumb: 2,
    h: 'Nice & Monaco • 9 nuitées',
    p: 'Baie des Anges, Côte d’Azur et glamour princier dès 1 475 900 F CFA avec assistance Visa France.',
    pos: 'center 52%',
    destName: 'Nice et Monaco'
  },
  {
    img: IMG.seychelles,
    title: ['ÉVASION', 'AUX ÎLES'],
    thumb: 1,
    h: 'Zanzibar, Seychelles & Maurice',
    p: 'Lagons turquoise et séjours tout compris au départ d’Abidjan : Zanzibar, Seychelles et Île Maurice.',
    pos: 'center 50%',
    destName: 'Seychelles'
  },
  {
    img: IMG.actSeine,
    title: ['EXPLOREZ PARIS'],
    thumb: 0,
    h: 'Paris • Vols & Visites',
    p: 'Billets d’avion ABJ → Paris, Croisière sur la Seine, Louvre, Versailles et assistance Visa 25 000 F.',
    pos: 'center 52%',
    destName: 'Paris'
  }
];

const TH_IMGS = [IMG.actSeine, IMG.seychelles, IMG.nicemonaco, IMG.dubai];
const slidesEl = $('#slides');

if (!slidesEl.querySelector('.slide')) {
  SL.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'slide';
    d.dataset.i = i;
    const words = s.title
      .map((line) =>
        line
          .split(' ')
          .map((w) => `<span class="w"><span>${w}</span></span>`)
          .join(' ')
      )
      .join('<br>');
    d.innerHTML = `<div class="ph"><img src="${assetUrl(s.img)}" alt="${s.destName}" style="object-position:${s.pos}"></div><div class="tint"></div><div class="ttl">${words}</div>`;
    d.style.zIndex = i === 0 ? 2 : 0;
    d.style.visibility = i === 0 ? 'visible' : 'hidden';
    slidesEl.appendChild(d);
  });
}

$$('#clouds div').forEach((d) => {
  if (!d.querySelector('img')) {
    d.innerHTML = `<img src="${assetUrl(IMG.clouds)}" alt="">`;
  }
});
if (!$('#topcloud').querySelector('img')) {
  $('#topcloud').innerHTML = `<img src="${assetUrl(IMG.clouds)}" alt="">`;
}

const rail = $('#rail');
let thumbs = $$('#rail .thumb');
if (!thumbs.length) {
  thumbs = TH_IMGS.map((src, i) => {
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'thumb';
    t.innerHTML = `<img src="${assetUrl(src)}" alt="${SL.find((s) => s.thumb === i)?.destName || 'destination'}">`;
    t.dataset.i = i;
    t.setAttribute('aria-label', `Afficher ${SL.find((s) => s.thumb === i)?.destName || 'destination'}`);
    rail.appendChild(t);
    return t;
  });
}

let cur = 0;
let busy = false;
let timer = null;
const slideEls = $$('.slide');

function layoutRail(active, instant) {
  const W = innerWidth;
  const H = Math.max(innerHeight, 690);
  const B = Math.max(88, Math.min(W * 0.096, 156));
  const S = Math.max(42, Math.min(W * 0.044, 72));
  const gap = Math.max(8, W * 0.0075);
  const cx = W * 0.862;
  const top = 76 + H * 0.048;
  let y = top;
  const ti = SL[active].thumb;

  thumbs.forEach((t, i) => {
    const d = i === ti ? B : S;
    if (instant) t.style.transition = 'none';
    t.style.width = t.style.height = d + 'px';
    t.style.left = cx - d / 2 + 'px';
    t.style.top = y + 'px';
    t.classList.toggle('on', i === ti);
    if (i === ti) t._c = y + d / 2;
    y += d + gap;
    if (instant) {
      t.offsetWidth;
      t.style.transition = '';
    }
  });

  const cy = thumbs[ti]._c;
  [
    ['#r1', B * 0.5 + W * 0.046],
    ['#r2', B * 0.5 + W * 0.102]
  ].forEach(([sel, r]) => {
    const e = $(sel);
    e.style.width = e.style.height = 2 * r + 'px';
    e.style.left = cx - r + 'px';
    e.style.top = cy - r + 'px';
  });

  const cn = $('#conn');
  const L = Math.max(38, W * 0.045);
  cn.style.width = L + 'px';
  cn.style.left = cx - B / 2 - L - W * 0.008 + 'px';
  cn.style.top = cy - 1.5 + 'px';

  const cap = $('#cap');
  const bh = Math.max(82, W * 0.062);
  cap.querySelector('.bar').style.height = bh + 'px';
  cap.style.left = 'auto';
  cap.style.right = W - (cx - B / 2 - L - W * 0.008) + Math.max(16, W * 0.014) + 'px';
  cap.style.top = cy - bh * 0.42 + 'px';
}

function setCap(i, show) {
  const cap = $('#cap');
  cap.classList.remove('show');
  cap.querySelector('.bar').style.transform = 'scaleY(0)';
  $('#conn').style.transform = 'scaleX(0)';
  setTimeout(() => {
    cap.querySelector('h3').textContent = SL[i].h;
    cap.querySelector('p').textContent = SL[i].p;
    $('#conn').style.transform = 'scaleX(1)';
    cap.querySelector('.bar').style.transform = 'scaleY(1)';
    setTimeout(() => cap.classList.add('show'), 180);
  }, show || 650);
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function mask(el, p) {
  const a = (p * 135 - 35).toFixed(2);
  const b = (p * 135).toFixed(2);
  const m = `linear-gradient(to left,#000 ${a}%,rgba(0,0,0,.6) ${((+a + +b) / 2).toFixed(2)}%,transparent ${b}%)`;
  el.style.webkitMaskImage = m;
  el.style.maskImage = m;
}

function go(n) {
  if (busy || n === cur || n < 0) return;
  busy = true;
  clearTimeout(timer);
  const A = slideEls[cur];
  const B = slideEls[n];
  B.style.visibility = 'visible';
  B.style.zIndex = 3;
  A.style.zIndex = 2;
  mask(B, 0);
  slideEls.forEach((s, i) => {
    if (i !== cur && i !== n) {
      s.style.visibility = 'hidden';
      s.style.zIndex = 0;
    }
  });
  const pa = A.querySelector('.ph');
  const pb = B.querySelector('.ph');
  const mist = $('#mist');

  B.querySelectorAll('.w>span').forEach((s) => {
    s.style.transition = 'none';
    s.style.transform = 'none';
  });

  layoutRail(n);
  setCap(n);

  const t0 = performance.now();
  const D = 1250;
  (function f() {
    const t = Math.min(1, (performance.now() - t0) / D);
    const e = ease(t);
    mask(B, e);
    pb.style.transform = `scale(${1.12 - 0.08 * e}) translateX(${(1 - e) * 2}%)`;
    pa.style.transform = `scale(${1.04 + 0.05 * e}) translateX(${-e * 2}%)`;
    const edge = 100 - (e * 135 - 17.5);
    mist.style.left = edge + '%';
    mist.style.opacity = (Math.sin(Math.PI * t) * 0.95).toFixed(3);
    if (t < 1) {
      requestAnimationFrame(f);
    } else {
      B.style.webkitMaskImage = B.style.maskImage = 'none';
      A.style.visibility = 'hidden';
      A.style.zIndex = 0;
      B.style.zIndex = 2;
      mist.style.opacity = 0;
      cur = n;
      busy = false;
      kb();
      sched();
    }
  })();
}

/* Ken Burns continu + Parallaxe souris en direct */
let px = 0;
let py = 0;
addEventListener('pointermove', (e) => {
  px = (e.clientX / innerWidth - 0.5) * 2;
  py = (e.clientY / innerHeight - 0.5) * 2;
});

function kb() {
  const ph = slideEls[cur].querySelector('.ph');
  const t0 = performance.now();
  const me = cur;
  (function f() {
    if (cur !== me || busy) return;
    const t = (performance.now() - t0) / 1000;
    ph.style.transform = `scale(${1.04 + Math.min(t, 12) * 0.0035}) translate(${px * -0.6}%,${py * -0.5}%)`;
    requestAnimationFrame(f);
  })();
}

function sched() {
  clearTimeout(timer);
  timer = setTimeout(() => go((cur + 1) % SL.length), 5400);
}

thumbs.forEach((t) =>
  t.addEventListener('click', () => {
    const n = SL.findIndex((s) => s.thumb === +t.dataset.i);
    if (n !== -1) {
      $('#destL').textContent = SL[n].destName;
      $('#destSub').textContent = 'Au départ d’Abidjan (ABJ)';
      go(n);
    }
  })
);

/* Séquence d'introduction cinématique */
layoutRail(0, true);
setTimeout(() => {
  const hero = $('#hero');
  slideEls[0].querySelectorAll('.w>span').forEach((s, i) => {
    s.style.transition = `transform 1.15s var(--out) ${i * 0.09}s`;
  });
  thumbs.forEach((t, i) => {
    t.style.transition += `, transform .9s var(--out) ${0.35 + i * 0.12}s`;
  });
  hero.classList.remove('intro');
  setTimeout(() => thumbs.forEach((t) => (t.style.transition = '')), 1600);
  setCap(0, 880);
  kb();
  sched();
}, 220);

/* Parallaxe au Scroll (Nuages, Slides, Rail & Navbar) */
const nav = $('#nav');
function onScroll() {
  const y = scrollY;
  const H = innerHeight;
  slidesEl.style.transform = `translateY(${y * 0.42}px)`;
  $('#clouds').style.transform = `translateY(${-y * 0.38}px) scale(${1 + (y / H) * 0.35})`;
  const tc = $('#topcloud');
  tc.style.opacity = Math.min(1, y / (H * 0.45)).toFixed(3);
  tc.style.transform = `scaleY(-1) translateY(${-y * 0.25}px)`;
  rail.style.transform = `translateY(${y * 0.2}px)`;
  rail.style.opacity = Math.max(0, 1 - y / (H * 0.5));
  nav.classList.toggle('solid', y > H * 0.28 || $('#detail').classList.contains('open'));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => {
  layoutRail(cur, true);
  onScroll();
});

/* ---------- 2. Catalogue Complet : Séjours Tout Compris & Villes Phares ---------- */
const STAYS = [
  {
    id: 'dubai',
    cat: 'sejour',
    badge: 'Séjour 7 nuitées',
    n: 'Dubaï — Luxe & Futur',
    l: 'Sheikh Zayed Road, Dubaï',
    p: '1 375 000 F CFA',
    unit: '/7 nuits',
    iata: 'ABJ ✈ DXB',
    rate: '4,9',
    revs: 142,
    img: IMG.dubai,
    gallery: [IMG.dubai, IMG.dubaiGal1, IMG.dubaiGal2],
    ab: 'Gratte-ciel futuristes, Musée du Futur, shopping démesuré et safari dans le désert doré : le dépaysement garanti au départ d’Abidjan. Notre agence s’occupe de votre billet d’avion, de votre hôtel sélectionné, des transferts et de votre visa Dubaï.'
  },
  {
    id: 'nice-monaco',
    cat: 'sejour',
    badge: 'Séjour 9 nuitées',
    n: 'Nice et Monaco Riviera',
    l: 'Baie des Anges, Côte d’Azur',
    p: '1 475 900 F CFA',
    unit: '/9 nuits',
    iata: 'ABJ ✈ NCE',
    rate: '4,9',
    revs: 98,
    img: IMG.nicemonaco,
    gallery: [IMG.nicemonaco, IMG.nicemonaco2, IMG.niceGal1],
    ab: 'Côte d’Azur chic, Méditerranée turquoise et glamour princier : de la Promenade des Anglais à Nice jusqu’au Rocher de Monaco, le charme français et le luxe réunis avec accompagnement Visa Schengen complet depuis Abidjan.'
  },
  {
    id: 'paris',
    cat: 'ville',
    badge: 'Ville Phare • Europe',
    n: 'Paris — Ville Lumière',
    l: 'Tour Eiffel & Seine, France',
    p: 'Vol + Visa',
    unit: ' dès 25 000 F',
    iata: 'ABJ ✈ PAR',
    rate: '4,9',
    revs: 215,
    img: IMG.actSeine,
    gallery: [IMG.actSeine, IMG.actLouvre, IMG.actVersailles],
    ab: 'Réservez vos billets d’avion directs au départ d’Abidjan vers Paris (Air Côte d’Ivoire, Air France, Corsair). Profitez de notre assistance Visa France à 25 000 F CFA, de nos hôtels centraux et des visites coupe-file (Louvre, Croisière sur la Seine, Château de Versailles).'
  },
  {
    id: 'zanzibar',
    cat: 'sejour',
    badge: 'Séjour 6 nuitées',
    n: 'Zanzibar Évasion Swahilie',
    l: 'Archipel de Zanzibar, Tanzanie',
    p: '1 835 400 F CFA',
    unit: '/6 nuits',
    iata: 'ABJ ✈ ZNZ',
    rate: '4,8',
    revs: 114,
    img: IMG.zanzibar,
    gallery: [IMG.zanzibar, IMG.srvVisaZanzibar, IMG.seychelles],
    ab: 'Plages paradisiaques d’un bleu cristallin, épices parfumées de Stone Town et charme swahili authentique. Destination de Rev’ vous guide pour l’e-Visa Tanzanie, l’assurance voyage obligatoire et vos transferts privés.'
  },
  {
    id: 'new-york',
    cat: 'ville',
    badge: 'Ville Phare • USA',
    n: 'New York — Manhattan',
    l: '5e Avenue & Broadway, USA',
    p: 'Devis Billet',
    unit: ' ABJ ✈ JFK',
    iata: 'ABJ ✈ JFK',
    rate: '4,9',
    revs: 136,
    img: IMG.newyork,
    gallery: [IMG.newyork, IMG.actLasVegas, IMG.actBahamas],
    ab: 'Vivez l’énergie mythique de Manhattan : Empire State Building, Times Square, Central Park et Statue de la Liberté. Comparaison multi-compagnies au meilleur tarif, vérification des bagages et E-SIM USA haut débit.'
  },
  {
    id: 'seychelles',
    cat: 'sejour',
    badge: 'Séjour 7 nuitées',
    n: 'Seychelles Éden Tropical',
    l: 'Mahé & Praslin, Seychelles',
    p: '2 672 300 F CFA',
    unit: '/7 nuits',
    iata: 'ABJ ✈ SEZ',
    rate: '5,0',
    revs: 87,
    img: IMG.seychelles,
    gallery: [IMG.seychelles, IMG.mauritius, IMG.zanzibar],
    ab: 'Plages de granit sculptées, lagons cristallins et nature préservée : un éden tropical hors du temps, idéal pour une lune de miel ou des vacances d’exception organisées clé en main depuis Abidjan.'
  },
  {
    id: 'maurice',
    cat: 'sejour',
    badge: 'Séjour 7 nuitées',
    n: 'Île Maurice Lagon & Morne',
    l: 'Le Morne, Île Maurice',
    p: '2 779 000 F CFA',
    unit: '/7 nuits',
    iata: 'ABJ ✈ MRU',
    rate: '4,9',
    revs: 109,
    img: IMG.mauritius,
    gallery: [IMG.mauritius, IMG.seychelles, IMG.srvPackage],
    ab: 'Plages de sable blanc, lagons turquoise en catamaran, nature volcanique spectaculaire et hospitalité créole au cœur de l’océan Indien. Séjour complet 7 nuitées avec suivi 24h/24 de notre équipe.'
  },
  {
    id: 'istanbul',
    cat: 'ville',
    badge: 'Ville Phare • Vols Directs',
    n: 'Istanbul — Rives du Bosphore',
    l: 'Galata & Sultanahmet, Turquie',
    p: 'Devis Billet',
    unit: ' ABJ ✈ IST',
    iata: 'ABJ ✈ IST',
    rate: '4,8',
    revs: 164,
    img: IMG.istanbul,
    gallery: [IMG.istanbul, IMG.dubai, IMG.srvFlight],
    ab: 'Trait d’union magique entre l’Europe et l’Asie accessible en vol direct depuis Abidjan avec Turkish Airlines : Sainte-Sophie, Mosquée Bleue, croisières au coucher du soleil sur le Bosphore et shopping.'
  },
  {
    id: 'london',
    cat: 'ville',
    badge: 'Ville Phare • Royaume-Uni',
    n: 'Londres — Westminster',
    l: 'Tamise & Mayfair, Londres',
    p: 'Devis Billet',
    unit: ' ABJ ✈ LHR',
    iata: 'ABJ ✈ LHR',
    rate: '4,8',
    revs: 92,
    img: IMG.london,
    gallery: [IMG.london, IMG.actSeine, IMG.srvAssurance],
    ab: 'Big Ben, Buckingham Palace, Oxford Street et grands musées londoniens : nous comparons les meilleures liaisons aériennes depuis Abidjan et vous conseillons sur vos formalités Visa UK et assurance.'
  },
  {
    id: 'barcelona',
    cat: 'ville',
    badge: 'Ville Phare • Espagne',
    n: 'Barcelone & Sagrada Família',
    l: 'Catalogne & Madrid, Espagne',
    p: 'Activités dès',
    unit: ' 25 000 F CFA',
    iata: 'ABJ ✈ BCN',
    rate: '4,9',
    revs: 118,
    img: IMG.actSagrada,
    gallery: [IMG.actSagrada, IMG.actMadrid, IMG.niceGal2],
    ab: 'Architecture flamboyante de Gaudí, plages méditerranéennes et escapades combinées avec Madrid (Visite guidée Sagrada Família à 65 000 F CFA, City Tour à 35 000 F CFA, Musée des Illusions à 25 000 F CFA).'
  },
  {
    id: 'rome',
    cat: 'ville',
    badge: 'Ville Phare • Italie',
    n: 'Rome — La Ville Éternelle',
    l: 'Colisée & Vatican, Italie',
    p: 'Devis Billet',
    unit: ' ABJ ✈ FCO',
    iata: 'ABJ ✈ FCO',
    rate: '4,9',
    revs: 84,
    img: IMG.rome,
    gallery: [IMG.rome, IMG.nicemonaco, IMG.actNotreDame],
    ab: 'Du Colisée illuminé à la Fontaine de Trevi et à la Cité du Vatican, savourez la dolce vita italienne avec billets d’avion, hôtels de charme et assistance dossier Visa Schengen à Cocody Angré.'
  },
  {
    id: 'tokyo',
    cat: 'ville',
    badge: 'Ville Phare • Asie & Maroc',
    n: 'Tokyo & Horizon Monde',
    l: 'Shibuya & Mont Fuji, Japon',
    p: 'Devis Billet',
    unit: ' ABJ ✈ TYO',
    iata: 'ABJ ✈ TYO',
    rate: '5,0',
    revs: 76,
    img: IMG.tokyo,
    gallery: [IMG.tokyo, IMG.casablanca, IMG.actMasaiMara],
    ab: 'Sanctuaires traditionnels face au Mont Fuji, technologie futuriste et gastronomie nippone — ou escale royale à Casablanca et Dakar. Nos conseillers construisent vos itinéraires long-courriers les plus fluides.'
  }
];

const favSet = new Set();
let activeStayCat = 'all';

function updateFavBadge() {
  const b = $('#fav-count');
  b.textContent = favSet.size;
  b.classList.toggle('show', favSet.size > 0);
}

function cardHTML(s, idx) {
  const liked = favSet.has(s.id) ? 'on' : '';
  return `<div class="card in" data-idx="${idx}" data-id="${s.id}">
    <div class="im"><img src="${assetUrl(s.img)}" alt="${s.n}"></div>
    <div class="sh2"></div>
    <span class="price">${s.p}<em>${s.unit}</em></span>
    <button class="heart ${liked}" type="button" aria-label="Ajouter aux favoris">${ICON.heart}</button>
    <div class="meta">
      <span class="meta-badge">${s.badge}</span>
      <h4>${s.n}</h4>
      <div class="loc">${ICON.pin}${s.l}</div>
      <div class="stars">${ICON.star.repeat(5)}<b>${s.rate}</b></div>
    </div>
  </div>`;
}

const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const c = e.target;
        c.style.transitionDelay = (+c.dataset.order % 4) * 0.08 + 's';
        c.classList.add('in');
        setTimeout(() => (c.style.transitionDelay = ''), 1200);
        io.unobserve(c);
      }
    }),
  { threshold: 0.1 }
);

function renderStays(cat = activeStayCat, searchFilter = '', forceRender = true) {
  activeStayCat = cat;
  const grid = $('#stays-grid');
  if (!forceRender && cat === 'all' && !searchFilter && grid.querySelectorAll('.card').length === STAYS.length) {
    $$('#stays-grid .card').forEach((c, order) => {
      c.dataset.order = order;
      c.classList.add('in');
    });
    return;
  }

  let list = STAYS.map((s, idx) => ({ s, idx }));
  if (cat === 'sejour') list = list.filter((x) => x.s.cat === 'sejour');
  else if (cat === 'ville') list = list.filter((x) => x.s.cat === 'ville');
  else if (cat === 'fav') list = list.filter((x) => favSet.has(x.s.id));

  if (searchFilter) {
    const q = searchFilter.toLowerCase();
    const matched = list.filter(
      (x) => x.s.n.toLowerCase().includes(q) || x.s.l.toLowerCase().includes(q)
    );
    if (matched.length) list = matched;
  }

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:36px;text-align:center;background:rgba(255,255,255,.7);border-radius:16px;">
      Cliquez sur l'icône ♥ d'une destination pour l'enregistrer dans vos favoris.
    </div>`;
    return;
  }

  grid.innerHTML = list.map((x) => cardHTML(x.s, x.idx)).join('');
  $$('#stays-grid .card').forEach((c, order) => {
    c.dataset.order = order;
    io.observe(c);
  });
}

renderStays('all', '', false);

$$('#stay-pills .see').forEach((btn) =>
  btn.addEventListener('click', () => {
    $$('#stay-pills .see').forEach((b) => b.classList.remove('on'));
    btn.classList.add('on');
    renderStays(btn.dataset.cat);
  })
);

$('#fav-filter-btn').addEventListener('click', () => {
  $$('#stay-pills .see').forEach((b) => b.classList.toggle('on', b.dataset.cat === 'fav'));
  renderStays('fav');
  scrollTo({ top: $('#stays').offsetTop - 90, behavior: 'smooth' });
});

/* Clic sur Coeur (Favoris) ou Ouverture Fiche Détaillée avec Vol #fly */
document.addEventListener('click', (e) => {
  const h = e.target.closest('.heart');
  if (h) {
    e.stopPropagation();
    const card = h.closest('[data-id]');
    const id = card ? card.dataset.id : h.dataset.id;
    h.classList.toggle('on');
    h.classList.remove('pop2');
    void h.offsetWidth;
    h.classList.add('pop2');
    if (id) {
      if (h.classList.contains('on')) {
        favSet.add(id);
        showToast('Destination enregistrée dans vos favoris ♥');
      } else {
        favSet.delete(id);
      }
      updateFavBadge();
    }
    return;
  }

  const c = e.target.closest('.card');
  if (c && c.dataset.idx !== undefined) {
    openDetail(+c.dataset.idx, c);
  }
});

/* ---------- 3. Popovers de la Barre de Recherche (Destination, Calendrier, Voyageurs) ---------- */
let selectedDest = 'Dubaï';
let ci = null;
let co = null;
let picking = 'in';
let month = new Date(2026, 11, 1);
let ga = 2;
let gc = 0;

const MN = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre'
];

const fmt = (d) =>
  d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short'
  });

function drawDestPop() {
  const opts = [
    { name: 'Toutes les destinations', sub: 'Séjours & Villes Phares', code: 'MONDE', img: IMG.actSeine, slide: -1 },
    { name: 'Dubaï', sub: 'Séjour 7 nuitées • 1 375 000 F CFA', code: 'ABJ ✈ DXB', img: IMG.dubai, slide: 0 },
    { name: 'Nice et Monaco', sub: 'Séjour 9 nuitées • 1 475 900 F CFA', code: 'ABJ ✈ NCE', img: IMG.nicemonaco, slide: 1 },
    { name: 'Seychelles', sub: 'Séjour 7 nuitées • 2 672 300 F CFA', code: 'ABJ ✈ SEZ', img: IMG.seychelles, slide: 2 },
    { name: 'Zanzibar', sub: 'Séjour 6 nuitées • 1 835 400 F CFA', code: 'ABJ ✈ ZNZ', img: IMG.zanzibar, slide: 2 },
    { name: 'Île Maurice', sub: 'Séjour 7 nuitées • 2 779 000 F CFA', code: 'ABJ ✈ MRU', img: IMG.mauritius, slide: 2 },
    { name: 'Paris', sub: 'Vols directs & Visa France (25 000 F)', code: 'ABJ ✈ PAR', img: IMG.actSeine, slide: 3 },
    { name: 'New York', sub: 'Manhattan & Broadway, USA', code: 'ABJ ✈ JFK', img: IMG.newyork, slide: -1 },
    { name: 'Istanbul', sub: 'Vols directs depuis Abidjan', code: 'ABJ ✈ IST', img: IMG.istanbul, slide: -1 },
    { name: 'Londres', sub: 'Westminster & Mayfair, UK', code: 'ABJ ✈ LHR', img: IMG.london, slide: -1 },
    { name: 'Barcelone', sub: 'Espagne & Sagrada Família', code: 'ABJ ✈ BCN', img: IMG.actSagrada, slide: -1 },
    { name: 'Rome', sub: 'Colisée & Dolce Vita, Italie', code: 'ABJ ✈ FCO', img: IMG.rome, slide: -1 },
    { name: 'Tokyo', sub: 'Japon & Asie long-courrier', code: 'ABJ ✈ TYO', img: IMG.tokyo, slide: -1 }
  ];

  $('#pDest').innerHTML =
    `<div class="dest-pop__title">Au départ d'Abidjan (ABJ)</div>` +
    opts
      .map(
        (o) => `<button type="button" class="dest-opt ${selectedDest === o.name ? 'sel' : ''}" data-dest="${o.name}" data-slide="${o.slide}">
        <span class="dest-opt__ph"><img src="${assetUrl(o.img)}" alt="${o.name}"></span>
        <span>
          <span class="dest-opt__name" style="display:block">${o.name}</span>
          <span class="dest-opt__sub">${o.sub}</span>
        </span>
        <span class="dest-opt__code">${o.code}</span>
      </button>`
      )
      .join('');
}
drawDestPop();

function drawCal() {
  const y = month.getFullYear();
  const m = month.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  let h =
    `<h4><button type="button" data-mv="-1">‹</button>${MN[m]} ${y}<button type="button" data-mv="1">›</button></h4><div class="g">` +
    ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'].map((d) => `<span>${d}</span>`).join('') +
    '<i></i>'.repeat(first);

  for (let d = 1; d <= days; d++) {
    const dt = new Date(y, m, d);
    const t = +dt;
    let c = '';
    if (ci && t === +ci) c = 's';
    else if (co && t === +co) c = 'e';
    else if (ci && co && t > +ci && t < +co) c = 'in';
    if (picking === 'out' && ci && t < +ci) c += ' x';
    h += `<button type="button" class="${c}" data-d="${t}">${d}</button>`;
  }
  $('#pCal').innerHTML = h + '</div>';
}

function closePops() {
  $$('.pop').forEach((p) => p.classList.remove('open'));
}

function selFld(p) {
  $$('.fld').forEach((f) => f.classList.toggle('act', f.dataset.p === p));
  if (p === 'out') $('#pCal').style.left = '44%';
}

$('#search').addEventListener('click', (e) => {
  const dOpt = e.target.closest('[data-dest]');
  if (dOpt) {
    e.stopPropagation();
    selectedDest = dOpt.dataset.dest;
    $('#destL').textContent = selectedDest === 'Toutes les destinations' ? 'Monde entier' : selectedDest;
    $('#destSub').textContent = 'Départ Abidjan (ABJ)';
    const slIdx = +dOpt.dataset.slide;
    if (slIdx >= 0) go(slIdx);
    drawDestPop();
    closePops();
    selFld('in');
    picking = 'in';
    drawCal();
    $('#pCal').style.left = '26%';
    $('#pCal').classList.add('open');
    return;
  }

  const mv = e.target.closest('[data-mv]');
  if (mv) {
    e.stopPropagation();
    month.setMonth(month.getMonth() + +mv.dataset.mv);
    drawCal();
    return;
  }

  const dd = e.target.closest('[data-d]');
  if (dd && e.target.closest('#pCal')) {
    e.stopPropagation();
    const d = new Date(+dd.dataset.d);
    if (picking === 'in') {
      ci = d;
      co = null;
      picking = 'out';
      $('#ciL').textContent = fmt(d);
      $('#coL').textContent = 'Ajouter une date';
      selFld('out');
    } else {
      co = d;
      $('#coL').textContent = fmt(d);
      picking = 'in';
      drawCal();
      setTimeout(() => {
        closePops();
        selFld('gst');
        $('#pGst').classList.add('open');
      }, 280);
      return;
    }
    drawCal();
    return;
  }

  const gb = e.target.closest('[data-g]');
  if (gb) {
    e.stopPropagation();
    if (gb.dataset.g === 'a') ga = Math.max(1, ga + +gb.dataset.d);
    else gc = Math.max(0, gc + +gb.dataset.d);
    $('#ga').textContent = ga;
    $('#gc').textContent = gc;
    const tot = ga + gc;
    $('#gL').textContent = `${tot} voyageur${tot > 1 ? 's' : ''}`;
    return;
  }

  if (e.target.closest('#pop-wa-quote')) {
    e.stopPropagation();
    const msg = `Bonjour Destination de Rev', je souhaite un devis au départ d'Abidjan :\n• Destination : ${selectedDest}\n• Départ : ${ci ? fmt(ci) : 'Flexible'}\n• Retour : ${co ? fmt(co) : 'Flexible'}\n• Voyageurs : ${ga} adulte(s)${gc ? `, ${gc} enfant(s)` : ''}`;
    window.open(waUrl(msg), '_blank', 'noopener');
    return;
  }

  if (e.target.closest('.pop')) return;

  if (e.target.closest('#send')) {
    closePops();
    const q = selectedDest === 'Toutes les destinations' ? '' : selectedDest;
    $$('#stay-pills .see').forEach((b) => b.classList.toggle('on', b.dataset.cat === 'all'));
    renderStays('all', q);
    scrollTo({ top: $('#stays').offsetTop - 90, behavior: 'smooth' });
    showToast(`Affichage des offres pour ${selectedDest}`);
    return;
  }

  const f = e.target.closest('.fld');
  if (!f) return;
  const p = f.dataset.p;
  const wasOpen = f.classList.contains('act') && $$('.pop.open').length;
  closePops();
  selFld(p);
  if (wasOpen) return;

  if (p === 'dest') {
    drawDestPop();
    $('#pDest').classList.add('open');
  } else if (p === 'in' || p === 'out') {
    picking = p === 'out' && ci ? 'out' : 'in';
    drawCal();
    $('#pCal').style.left = p === 'in' ? '26%' : '44%';
    $('#pCal').classList.add('open');
  } else if (p === 'gst') {
    $('#pGst').classList.add('open');
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#search')) closePops();
});

$('#dep-abj-btn').addEventListener('click', () => {
  scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => {
    closePops();
    selFld('dest');
    $('#pDest').classList.add('open');
  }, 260);
});

/* ---------- 4. Fiche Détaillée Plein Écran avec Vol Shared-Element (#fly) ---------- */
const AM = [
  [
    'Billet d’avion ABJ',
    '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2l-.6.8L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3.8-.5z"/>'
  ],
  [
    'Assistance Visa',
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>'
  ],
  [
    'Assurance Voyage',
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'
  ],
  [
    'Hôtel Sélectionné',
    '<path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/>'
  ],
  [
    'Transfert Privé',
    '<rect x="1" y="6" width="15" height="10" rx="2"/><path d="M16 9h4l3 3v4h-7V9z"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/>'
  ],
  [
    'E-SIM Data Monde',
    '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01M9 8a4.5 4.5 0 0 1 6 0"/>'
  ]
];

let currentDetailStay = null;

function openDetail(i, cardEl) {
  const s = STAYS[i];
  currentDetailStay = s;
  const sims = STAYS.filter((_, j) => j !== i).slice(0, 4);
  const liked = favSet.has(s.id) ? 'on' : '';

  $('#dwrap').innerHTML = `
    <div class="dtop-bar">
      <div class="crumb">
        <a href="#" data-home>Accueil</a><i>›</i>
        <span>${s.cat === 'sejour' ? 'Séjours Tout Compris' : 'Villes Phares du Monde'}</span><i>›</i>
        <span>${s.iata}</span><i>›</i>
        <span>${s.n}</span>
      </div>
      <button type="button" class="back-pill" data-home>← Retour aux destinations</button>
    </div>

    <div class="dgrid">
      <div>
        <div class="dmain">
          <div class="im" id="dmain-im"><img src="${assetUrl(s.img)}" alt="${s.n}"></div>
          <button class="heart ${liked}" data-id="${s.id}" type="button" style="right:14px;top:14px">${ICON.heart}</button>
        </div>
        <div class="thumbs3">
          ${s.gallery
            .map(
              (g, gi) =>
                `<div class="${gi === 0 ? 'act-th' : ''} ${gi === 2 ? 'more' : ''}" data-gsrc="${assetUrl(g)}"><img src="${assetUrl(g)}" alt="${s.n} photo ${gi + 1}"></div>`
            )
            .join('')}
        </div>
      </div>

      <div class="dinfo">
        <h1>${s.n}</h1>
        <div class="host">
          Proposé par <span class="av"><img src="${assetUrl(IMG.logo)}" alt="Destination de Rev'"></span>
          <b>Destination de Rev' • Abidjan Cocody Angré</b>
        </div>
        <h2>À propos de cette destination</h2>
        <p class="ab">${s.ab}</p>

        <div class="book">
          <div class="pr">${s.p}<em>${s.unit}</em></div>
          <div class="bx">
            <div>
              <svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>
              <span><small>Départ d'Abidjan</small>${ci ? fmt(ci) + ' 2027' : 'Dates flexibles'}</span>
            </div>
            <div>
              <svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>
              <span><small>Retour</small>${co ? fmt(co) + ' 2027' : 'Selon votre durée'}</span>
            </div>
            <div class="gsel">
              <span style="display:flex;gap:12px">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.8 3.7-6 7-6s6 2.2 7 6"/></svg>
                <span><small>Voyageurs</small><span id="dg">${ga + gc} voyageur${ga + gc > 1 ? 's' : ''}</span></span>
              </span>
              <span class="stp">
                <button type="button" data-dg="-1">−</button>
                <button type="button" data-dg="1">+</button>
              </span>
            </div>
          </div>
          <div class="b-actions">
            <button type="button" class="bnow" id="bnow">Réserver maintenant</button>
            <a
              class="bwa"
              id="detail-wa-link"
              href="${waUrl(`Bonjour Destination de Rev', je souhaite réserver / obtenir un devis pour : ${s.n} (${s.iata}) — Tarif affiché : ${s.p}${s.unit} pour ${ga + gc} voyageur(s).`)}"
              target="_blank"
              rel="noopener"
            >
              Devis WhatsApp direct ↗
            </a>
          </div>
        </div>

        <div class="rate">
          <div>
            <div class="num">${s.rate}<sup>(${s.revs} avis clients)</sup></div>
            <div class="st">${ICON.star.repeat(5)}</div>
          </div>
          <div style="font-size:12.5px;color:#5c5156;max-width:210px;">
            « Service de qualité, bon accueil et prise en charge. » — <b>Franck P.</b>
          </div>
          <button type="button" class="rnow" id="rate-btn">Noter ★</button>
        </div>

        <div class="am">
          <h2>Services Destination de Rev'</h2>
          <div class="amg">
            ${AM.map((a) => `<div><svg viewBox="0 0 24 24">${a[1]}</svg>${a[0]}</div>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="sim">
      <div class="sh">
        <h2 style="font-family:'Gilda Display',Georgia,serif;font-weight:400;font-size:clamp(24px,2.2vw,32px)">
          Autres destinations à explorer
        </h2>
      </div>
      <div class="grid">
        ${sims.map((x) => cardHTML(x, STAYS.indexOf(x))).join('')}
      </div>
    </div>
  `;

  const D = $('#detail');
  D.scrollTop = 0;
  const from = cardEl.getBoundingClientRect();
  const cardImgEl = cardEl.querySelector('.im img');
  const resolvedMainSrc = cardImgEl ? cardImgEl.src : assetUrl(s.img);
  D.classList.add('open');
  nav.classList.add('solid');
  const main = D.querySelector('.dmain');
  main.style.opacity = '0';

  requestAnimationFrame(() => {
    const to = main.getBoundingClientRect();
    const fly = $('#fly');
    fly.innerHTML = `<img src="${resolvedMainSrc}" alt="">`;
    fly.style.display = 'block';
    const t0 = performance.now();
    const Dur = 880;
    (function f() {
      const t = Math.min(1, (performance.now() - t0) / Dur);
      const e = ease(t);
      fly.style.left = from.left + (to.left - from.left) * e + 'px';
      fly.style.top = from.top + (to.top - from.top) * e + 'px';
      fly.style.width = from.width + (to.width - from.width) * e + 'px';
      fly.style.height = from.height + (to.height - from.height) * e + 'px';
      fly.style.borderRadius = 14 - 2 * e + 'px';
      if (t < 1) {
        requestAnimationFrame(f);
      } else {
        main.style.opacity = '1';
        fly.style.display = 'none';
      }
    })();
  });

  $$('#detail .thumbs3 div,#detail .dinfo>*,#detail .sim').forEach((el, k) => {
    el.animate(
      [
        { transform: 'translateY(26px)', opacity: 0 },
        { transform: 'none', opacity: 1 }
      ],
      {
        duration: 880,
        delay: 220 + k * 65,
        easing: 'cubic-bezier(.16,1,.3,1)',
        fill: 'backwards'
      }
    );
  });
}

function closeDetail() {
  $('#detail').classList.remove('open');
  onScroll();
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-home]')) {
    e.preventDefault();
    if ($('#detail').classList.contains('open')) closeDetail();
    else scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const th = e.target.closest('[data-gsrc]');
  if (th) {
    $$('#detail .thumbs3 div').forEach((d) => d.classList.remove('act-th'));
    th.classList.add('act-th');
    const thImg = th.querySelector('img');
    const mainImg = $('#dmain-im img');
    const nextSrc = thImg ? thImg.src : th.dataset.gsrc;
    if (mainImg) mainImg.src = nextSrc;
    else $('#dmain-im').innerHTML = `<img src="${nextSrc}" alt="">`;
    return;
  }

  const dg = e.target.closest('[data-dg]');
  if (dg) {
    ga = Math.max(1, ga + +dg.dataset.dg);
    const tot = ga + gc;
    $('#dg').textContent = `${tot} voyageur${tot > 1 ? 's' : ''}`;
    $('#ga').textContent = ga;
    $('#gL').textContent = `${tot} voyageur${tot > 1 ? 's' : ''}`;
    if (currentDetailStay) {
      $('#detail-wa-link').href = waUrl(
        `Bonjour Destination de Rev', je souhaite réserver / obtenir un devis pour : ${currentDetailStay.n} (${currentDetailStay.iata}) — ${tot} voyageur(s).`
      );
    }
    return;
  }

  if (e.target.closest('#bnow')) {
    const b = $('#bnow');
    b.classList.add('done');
    b.textContent = 'Pré-réservé ✓ — Confirmer sur WhatsApp';
    showToast('Demande prête ! Ouverture de WhatsApp avec votre conseiller...');
    if (currentDetailStay) {
      setTimeout(() => {
        window.open(
          waUrl(
            `Bonjour Destination de Rev', je souhaite confirmer ma réservation pour ${currentDetailStay.n} (${currentDetailStay.p}${currentDetailStay.unit}) pour ${ga + gc} voyageur(s).`
          ),
          '_blank',
          'noopener'
        );
      }, 450);
    }
    return;
  }

  if (e.target.closest('#rate-btn')) {
    const rb = $('#rate-btn');
    rb.textContent = 'Merci ★★★★★';
    showToast('Merci pour votre évaluation 5 étoiles !');
  }
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePops();
    if ($('#detail').classList.contains('open')) closeDetail();
  }
});

/* ---------- 5. Activités Touristiques Officielles (Images destinationderev.net en F CFA) ---------- */
const ACTIVITIES = [
  { c: 'USA', city: 'Las Vegas', t: 'Michael Jackson ONE – Cirque du Soleil', p: '22 000 F CFA', img: IMG.actLasVegas, d: 'Hommage acrobatique spectaculaire du Cirque du Soleil au Roi de la Pop à Las Vegas.' },
  { c: 'Espagne', city: 'Madrid', t: 'Musée des Illusions – Madrid', p: '25 000 F CFA', img: IMG.actMadrid, d: 'Parcours immersif et ludique d’illusions d’optique au cœur de Madrid, idéal en famille.' },
  { c: 'Émirats', city: 'Dubaï', t: 'Safari dans le désert de Dubaï', p: '30 000 F CFA', img: IMG.actDubaiDesert, d: 'Traversée des dunes dorées en quad/4x4 au coucher du soleil et soirée bédouine.' },
  { c: 'Émirats', city: 'Dubaï Marina', t: 'Balade en yacht à Dubaï', p: '30 000 F CFA', img: IMG.actDubaiYacht, d: 'Croisière de prestige devant la skyline de Dubaï Marina, Ain Dubaï et Palm Jumeirah.' },
  { c: 'France', city: 'Paris', t: 'Croisière sur la Seine', p: '30 000 F CFA', img: IMG.actSeine, d: 'Découvrez la Tour Eiffel, Notre-Dame et les ponts illuminés de Paris au fil de l’eau.' },
  { c: 'France', city: 'Paris', t: 'Entrée prioritaire Louvre & La Joconde', p: '70 000 F CFA', img: IMG.actLouvre, d: 'Accès coupe-file au Musée du Louvre avec accompagnement jusqu’aux chefs-d’œuvre.' },
  { c: 'France', city: 'Versailles', t: 'Excursion au Château de Versailles', p: '75 000 F CFA', img: IMG.actVersailles, d: 'Visite de la Galerie des Glaces, des Grands Appartements royaux et des jardins.' },
  { c: 'Espagne', city: 'Barcelone', t: 'Visite guidée de la Sagrada Família', p: '65 000 F CFA', img: IMG.actSagrada, d: 'Accès coupe-file avec guide au chef-d’œuvre architectural d’Antoni Gaudí.' },
  { c: 'Émirats', city: 'Dubaï', t: 'Spectacle « La Perle by Dragone »', p: '60 000 F CFA', img: IMG.actDubaiShow, d: 'Le grand spectacle aquatique et aérien permanent incontournable de Dubaï.' },
  { c: 'Émirats', city: 'Abu Dhabi', t: 'Grande Mosquée Sheikh Zayed', p: '61 000 F CFA', img: IMG.actAbuDhabi, d: 'Excursion d’une journée complète depuis Dubaï vers le joyau d’Abu Dhabi.' },
  { c: 'USA', city: 'Miami', t: 'Escapade aux Bahamas depuis Miami', p: '205 000 F CFA', img: IMG.actBahamas, d: 'Évasion d’une journée vers les eaux turquoise des Bahamas au départ de la Floride.' },
  { c: 'Afrique', city: 'Le Cap & Masai Mara', t: 'Cap de Bonne-Espérance & Montgolfière', p: 'Dès 25 000 F CFA', img: IMG.actCapeTown, d: 'Excursions au Cap & Bo-Kaap (25 000 F CFA) ou vol en montgolfière à Masai Mara (320 000 F CFA).' }
];

function renderActivities(country = 'all', forceRender = true) {
  const grid = $('#act-grid');
  if (!forceRender && country === 'all' && grid.querySelectorAll('.act-card').length === ACTIVITIES.length) {
    return;
  }
  const list = country === 'all' ? ACTIVITIES : ACTIVITIES.filter((a) => a.c === country);
  grid.innerHTML = list
    .map(
      (a) => `<article class="act-card">
      <div class="act-media">
        <img class="act-media__im" src="${assetUrl(a.img)}" alt="${a.t}">
        <div class="act-media__shade"></div>
        <span class="act-media__tag">${a.c}</span>
      </div>
      <div class="act-body">
        <div>
          <div class="act-top"><span>${a.c}</span><span>${a.city}</span></div>
          <h3>${a.t}</h3>
          <p>${a.d}</p>
        </div>
        <div class="act-foot">
          <div class="act-price"><small>À partir de</small>${a.p}</div>
          <a class="act-btn" href="${waUrl(`Bonjour Destination de Rev', je souhaite réserver l'activité : ${a.t} (${a.city}) à ${a.p}.`)}" target="_blank" rel="noopener">Réserver</a>
        </div>
      </div>
    </article>`
    )
    .join('');
}
renderActivities('all', false);

$$('#act-pills .see').forEach((btn) =>
  btn.addEventListener('click', () => {
    $$('#act-pills .see').forEach((b) => b.classList.remove('on'));
    btn.classList.add('on');
    renderActivities(btn.dataset.ac);
  })
);

/* ---------- 6. Bandeau des 17 Compagnies Partenaires (Logos Officiels) & FAQ ---------- */
const AIRLINES = [
  { n: "Air Côte d'Ivoire", l: 'assets/images/airlines/air-cote-divoire.png' },
  { n: 'Air France', l: 'assets/images/airlines/air-france.png' },
  { n: 'Emirates', l: 'assets/images/airlines/emirates.png' },
  { n: 'Qatar Airways', l: 'assets/images/airlines/qatar-airways.png' },
  { n: 'Turkish Airlines', l: 'assets/images/airlines/turkish-airlines.png' },
  { n: 'Royal Air Maroc', l: 'assets/images/airlines/royal-air-maroc.png' },
  { n: 'Corsair', l: 'assets/images/airlines/corsair.png' },
  { n: 'Ethiopian Airlines', l: 'assets/images/airlines/ethiopian.png' },
  { n: 'Brussels Airlines', l: 'assets/images/airlines/brussels-airlines.png' },
  { n: 'Air Sénégal', l: 'assets/images/airlines/air-senegal.png' },
  { n: 'EgyptAir', l: 'assets/images/airlines/egyptair.png' },
  { n: 'Air Algérie', l: 'assets/images/airlines/air-algerie.png' },
  { n: 'RwandAir', l: 'assets/images/airlines/rwandair.png' },
  { n: 'Tunisair', l: 'assets/images/airlines/tunisair.png' },
  { n: 'South African Airways', l: 'assets/images/airlines/south-african.png' },
  { n: 'Air Burkina', l: 'assets/images/airlines/air-burkina.png' },
  { n: 'easyJet', l: 'assets/images/airlines/easyjet.png' }
];
if (!$('#airlines-marquee').querySelector('.air-pill')) {
  $('#airlines-marquee').innerHTML = [...AIRLINES, ...AIRLINES]
    .map((a) => `<span class="air-pill"><img src="${assetUrl(a.l)}" alt="${a.n}"><span>${a.n}</span></span>`)
    .join('');
}

const FAQS = [
  {
    q: "Quels services propose Destination de Rev' à Abidjan ?",
    a: "Vente de billets d'avion toutes destinations, séjours tout compris (Dubaï, Nice & Monaco, Zanzibar, Seychelles, Île Maurice), assistance Visa (France/Schengen, Dubaï, Zanzibar), assurance voyage, réservation d'hôtels, croisières, lunes de miel, visites touristiques, transferts et E-SIM."
  },
  {
    q: "Comment obtenir un devis billet d'avion rapidement ?",
    a: "Choisissez votre destination et vos dates dans la barre de recherche en haut de page ou écrivez-nous sur WhatsApp (+225 01 42 998 961). Nous comparons plusieurs compagnies, vérifions les bagages inclus et vous envoyons votre billet électronique par WhatsApp ou e-mail."
  },
  {
    q: "Que comprend l'assistance Visa France à 25 000 F CFA ?",
    a: "La prise de rendez-vous, le remplissage du formulaire officiel Schengen, les pré-réservations nécessaires au dossier et la vérification complète de vos pièces justificatives avant dépôt."
  },
  {
    q: "Où se trouve votre agence et quels sont vos numéros officiels ?",
    a: "À Abidjan, Cocody Angré, 9e Tranche, au rez-de-chaussée de l'Immeuble CGK. Nos seuls numéros officiels sont le +225 01 42 998 961, le +225 01 41 008 037 et le +225 07 17 769 845."
  }
];

$('#faq-box').innerHTML = FAQS.map(
  (f, idx) => `<div class="faq-it ${idx === 0 ? 'open' : ''}">
    <button type="button" class="faq-q"><span>${f.q}</span><i>+</i></button>
    <div class="faq-a" style="${idx === 0 ? 'max-height:180px' : ''}"><p>${f.a}</p></div>
  </div>`
).join('');

$$('.faq-it').forEach((it) => {
  it.querySelector('.faq-q').addEventListener('click', () => {
    const was = it.classList.contains('open');
    $$('.faq-it').forEach((x) => {
      x.classList.remove('open');
      x.querySelector('.faq-a').style.maxHeight = '0px';
    });
    if (!was) {
      it.classList.add('open');
      const ans = it.querySelector('.faq-a');
      ans.style.maxHeight = ans.scrollHeight + 16 + 'px';
    }
  });
});

/* ---------- 7. Curseur personnalisé fluide (#cur) ---------- */
const C = $('#cur');
addEventListener('pointermove', (e) => {
  C.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  C.classList.toggle(
    'hov',
    !!e.target.closest('button,a,.card,.thumb,.fld,.act-card,.srv-card,[data-gsrc]')
  );
});
addEventListener('pointerdown', () => C.classList.add('down'));
addEventListener('pointerup', () => C.classList.remove('down'));
