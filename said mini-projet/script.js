/* ==========================================================
   DISCOVER MOROCCO — script.js
   Vanilla JavaScript, no dependencies.

   Sections:
   1. Content data        (edit cities, monuments, nature and photos here)
   2. Helpers
   3. Rendering           (cards, heritage, nature, gallery)
   4. Interactive map
   5. Gallery lightbox
   6. Header, menu, back-to-top
   7. Animations          (reveal on scroll, counters, loader)
   8. Translations        (EN / FR / AR interface)
   9. Start-up
   ========================================================== */
'use strict';

/* ---------- 1. CONTENT DATA ---------- */

// lat/lng are used to place pins on the interactive map.
const CITIES = [
  { name: 'Marrakech', tag: 'The Red City', img: 'marrakech', lat: 31.63, lng: -7.99,
    text: 'Palm groves, ochre ramparts and one of the liveliest squares in Africa.',
    attractions: ['Jemaa el-Fnaa', 'Majorelle Garden', 'Medina souks'] },
  { name: 'Fes', tag: 'The Spiritual and Cultural Capital', img: 'fes', lat: 34.03, lng: -5.00,
    text: 'The oldest imperial city, where a living medieval medina still hums with craft.',
    attractions: ['Fes el-Bali', 'Chouara Tannery', 'Bou Inania Madrasa'] },
  { name: 'Chefchaouen', tag: 'The Blue Pearl', img: 'chefchaouen', lat: 35.17, lng: -5.27,
    text: 'A mountain town washed in blue, tucked into the foothills of the Rif.',
    attractions: ['Plaza Uta el-Hammam', 'Kasbah Museum', 'Ras El Maa'] },
  { name: 'Casablanca', tag: 'The Modern Metropolis', img: 'casablanca', lat: 33.57, lng: -7.59,
    text: 'The economic heart of the kingdom, with Art Deco avenues and an Atlantic corniche.',
    attractions: ['Hassan II Mosque', 'Corniche', 'Art Deco quarter'] },
  { name: 'Rabat', tag: 'The Capital of History', img: 'rabat', lat: 34.02, lng: -6.84,
    text: 'A calm royal capital on the Atlantic, with Almohad ruins and a sultan’s necropolis.',
    attractions: ['Hassan Tower', 'Kasbah of the Udayas', 'Chellah'] },
  { name: 'Tangier', tag: 'Where Two Worlds Meet', img: 'tangier', lat: 35.77, lng: -5.80,
    text: 'Where the Mediterranean meets the Atlantic, and European and African influences blend.',
    attractions: ['Kasbah Museum', 'Cap Spartel', 'Old medina'] },
  { name: 'Essaouira', tag: 'The Atlantic Jewel', img: 'essaouira', lat: 31.51, lng: -9.77,
    text: 'A whitewashed fortress town with windswept beaches and Portuguese-era bastions.',
    attractions: ['Skala du Port', 'Medina', 'Gnawa music'] },
  { name: 'Agadir', tag: 'The Coastal Paradise', img: 'agadir', lat: 30.42, lng: -9.60,
    text: 'Long golden sands, a sunny promenade and a rebuilt kasbah above the bay.',
    attractions: ['Agadir Beach', 'Kasbah Agadir', 'Souk El Had'] },
  { name: 'Meknes', tag: 'The Imperial City', img: 'meknes', lat: 33.89, lng: -5.55,
    text: 'Built by Sultan Moulay Ismail, its gates and granaries rival the grandeur of Versailles.',
    attractions: ['Bab Mansour', 'Heri es-Souani', 'Moulay Ismail Mausoleum'] },
  { name: 'Ouarzazate', tag: 'The Gateway to the Sahara', img: 'ouarzazate', lat: 30.93, lng: -6.91,
    text: 'A desert gateway known for its film studios and the kasbahs of the surrounding valleys.',
    attractions: ['Atlas Studios', 'Taourirt Kasbah', 'Ait Ben Haddou'] },
  { name: 'Tetouan', tag: 'The Andalusian Heritage', img: 'tetouan', lat: 35.57, lng: -5.37,
    text: 'A white medina shaped by Andalusian families, with tiled fountains and fine crafts.',
    attractions: ['White Medina', 'Royal Palace', 'Artisan souk'] },
  { name: 'Ifrane', tag: 'The Switzerland of Morocco', img: 'ifrane', lat: 33.53, lng: -5.11,
    text: 'An Alpine-style town high in the Middle Atlas, surrounded by cedar forests.',
    attractions: ['Cedar forests', 'Lake Dayet Aoua', 'Winter sports'] },
];

const HERITAGE = [
  { name: 'Hassan II Mosque', place: 'Casablanca', era: 'Completed 1993', img: 'hassan-ii',
    text: 'One of the largest mosques in the world, with a minaret of around 210 metres and a glass floor over the Atlantic.',
    significance: 'A modern landmark that combines traditional zellige and carved cedar with contemporary engineering.' },
  { name: 'Koutoubia Mosque', place: 'Marrakech', era: '12th century', img: 'koutoubia',
    text: 'Commissioned under the Almohads, its minaret is the visual model for the Giralda in Seville and the Hassan Tower in Rabat.',
    significance: 'The city’s most recognisable silhouette, visible from many points across the medina.' },
  { name: 'Al Quaraouiyine', place: 'Fes', era: 'Founded 859', img: 'quaraouiyine',
    text: 'Founded in 859, it is often cited as one of the oldest continuously operating universities in the world.',
    significance: 'A centre of Islamic learning that has shaped scholarship across North Africa and Europe.' },
  { name: 'Ait Ben Haddou', place: 'Near Ouarzazate', era: '11th–17th centuries', img: 'ait-ben-haddou',
    text: 'A fortified earthen village on the old caravan route between the Sahara and Marrakech.',
    significance: 'A UNESCO World Heritage Site and one of the most photographed kasbahs in the world.' },
  { name: 'Bahia Palace', place: 'Marrakech', era: 'Late 19th century', img: 'bahia',
    text: 'Built for Grand Vizier Si Moussa and expanded by his son, with cedar ceilings and courtyards of zellige.',
    significance: 'A showcase of Moroccan decorative arts, with gardens and rooms arranged around quiet courtyards.' },
  { name: 'Volubilis', place: 'Near Meknes', era: '3rd century BC onwards', img: 'volubilis',
    text: 'One of the best-preserved Roman sites in North Africa, with mosaics, columns and a triumphal arch.',
    significance: 'A window onto the Roman province of Mauretania Tingitana and the later Idrisid capital.' },
  { name: 'Hassan Tower', place: 'Rabat', era: 'Begun 1195', img: 'hassan-tower',
    text: 'An unfinished minaret started by the Almohad sultan Yaqub al-Mansur and left incomplete at his death.',
    significance: 'Together with its ruined mosque and rows of columns, it marks the scale of the planned capital.' },
  { name: 'Chellah', place: 'Rabat', era: 'Roman to Merinid', img: 'chellah',
    text: 'An ancient Phoenician and Roman town later turned into a royal necropolis, with storks nesting on its walls.',
    significance: 'Layers of history from several civilisations sit within a single green enclosure beside the river.' },
  { name: 'Saadian Tombs', place: 'Marrakech', era: '16th century', img: 'saadian',
    text: 'Built by Sultan Ahmad al-Mansur, famous for the Hall of Twelve Columns and its Carrara marble.',
    significance: 'A rare survival of Saadian-era architecture, restored and open to visitors.' },
  { name: 'Medina of Fes', place: 'Fes', era: 'Founded 9th century', img: 'fes-medina',
    text: 'A labyrinth of thousands of alleys, where donkeys still carry goods past tanneries, mosques and workshops.',
    significance: 'A UNESCO World Heritage Site and one of the largest car-free urban areas in the world.' },
];

// lat/lng are optional. Places without coordinates appear in the cards only.
const NATURE = [
  { name: 'Sahara Desert', region: 'Southeast Morocco', img: 'sahara',
    text: 'Endless ergs of copper sand, where caravans still move under vast, star-filled skies.' },
  { name: 'Atlas Mountains', region: 'High Atlas', img: 'atlas', lat: 31.13, lng: -7.92,
    text: 'Snow-capped peaks, Berber villages and valleys shaped over millennia.' },
  { name: 'Ouzoud Waterfalls', region: 'Azilal Province', img: 'ouzoud', lat: 32.01, lng: -6.72,
    text: 'Among the highest cascades in North Africa, plunging into pools where Barbary macaques roam.' },
  { name: 'Todra Gorges', region: 'Tinghir', img: 'todra', lat: 31.56, lng: -5.59,
    text: 'Walls of rose-coloured limestone rise several hundred metres above a narrow river.' },
  { name: 'Dades Valley', region: 'The Road of a Thousand Kasbahs', img: 'dades', lat: 31.45, lng: -5.98,
    text: 'The road winds past terraced fields, kasbahs and dramatic rock formations.' },
  { name: 'Legzira Beach', region: 'Sidi Ifni Coast', img: 'legzira', lat: 29.42, lng: -9.98,
    text: 'Sea arches carved into red sandstone stand above the Atlantic surf at sunset.' },
  { name: 'Akchour Waterfalls', region: 'Talassemtane National Park', img: 'akchour', lat: 35.12, lng: -5.15,
    text: 'Turquoise pools and natural rock bridges in the forested Rif Mountains.' },
  { name: 'Merzouga Dunes', region: 'Erg Chebbi', img: 'merzouga', lat: 31.10, lng: -4.01,
    text: 'Golden dunes that rise above 150 metres, best seen by camel at dusk.' },
];

// Photos in the lightbox gallery. cat is used by the filter buttons.
const GALLERY = [
  { file: 'marrakech',      alt: 'Marrakech rooftops and the Koutoubia minaret', cat: 'cities' },
  { file: 'chefchaouen',    alt: 'Blue lanes of Chefchaouen',                    cat: 'cities' },
  { file: 'essaouira',      alt: 'Essaouira ramparts above the Atlantic',        cat: 'cities' },
  { file: 'fes-medina',     alt: 'Fes medina rooftops at dusk',                  cat: 'heritage' },
  { file: 'ait-ben-haddou', alt: 'Ait Ben Haddou kasbah',                        cat: 'heritage' },
  { file: 'volubilis',      alt: 'Mosaics at Volubilis',                         cat: 'heritage' },
  { file: 'sahara',         alt: 'Sahara dunes at sunrise',                      cat: 'nature' },
  { file: 'atlas',          alt: 'Village in the Atlas Mountains',               cat: 'nature' },
  { file: 'ouzoud',         alt: 'Ouzoud Waterfalls',                            cat: 'nature' },
  { file: 'zellige',        alt: 'Hand-cut zellige tilework',                    cat: 'culture' },
  { file: 'souk',           alt: 'Lanterns in a traditional souk',               cat: 'culture' },
  { file: 'mint-tea',       alt: 'Mint tea being poured from height',            cat: 'culture' },
];

// Map projection bounds (degrees). The stage is sized to match this box.
const BOX = { minLng: -13.5, maxLng: -1.0, minLat: 27.5, maxLat: 36.2 };

// Simplified outline of Morocco as [lat, lng] pairs for the map silhouette.
const OUTLINE = [
  [35.9, -5.9], [35.1, -2.0], [32.2, -1.3], [31.0, -2.6], [29.6, -4.0], [28.3, -6.0],
  [27.7, -8.7], [27.7, -13.2], [28.5, -10.0], [29.9, -9.8], [31.6, -9.5], [33.2, -9.0],
  [33.7, -8.5], [33.6, -7.5], [33.9, -6.8], [34.2, -6.2], [35.2, -6.1],
];


/* ---------- 2. HELPERS ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const imgTag = (file, alt) =>
  `<img src="assets/images/${file}.jpg" alt="${alt}" loading="lazy" decoding="async">`;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal-on-scroll observer. Elements get .is-visible once they enter the viewport.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

function observeReveals(root = document) {
  $$('.reveal:not(.is-visible)', root).forEach((el) => revealObserver.observe(el));
}

// Stagger delay for grids, so cards rise in sequence.
const stagger = (i, step = 90) => `--d:${(i % 3) * step}ms`;


/* ---------- 3. RENDERING ---------- */

function renderCities() {
  $('#cities-grid').innerHTML = CITIES.map((c, i) => `
    <article class="city-card reveal" style="${stagger(i)}">
      <div class="city-card__media">${imgTag(c.img, c.name)}</div>
      <div class="city-card__body">
        <h3 class="city-card__name">${c.name}</h3>
        <p class="city-card__tag">${c.tag}</p>
        <p class="city-card__text">${c.text}</p>
        <ul class="city-card__attractions" aria-label="Main attractions">
          ${c.attractions.map((a) => `<li>${a}</li>`).join('')}
        </ul>
        <button class="btn btn--line" type="button" data-city="${c.name}">Discover More</button>
      </div>
    </article>`).join('');
}

function renderHeritage() {
  $('#heritage-list').innerHTML = HERITAGE.map((h, i) => `
    <article class="heritage-item reveal${i % 2 ? ' is-reverse' : ''}">
      <div class="heritage-item__media">${imgTag(h.img, h.name)}</div>
      <div class="heritage-item__text">
        <h3>${h.name}</h3>
        <p class="heritage-item__meta">${h.place}, ${h.era}</p>
        <p>${h.text}</p>
        <p class="significance">${h.significance}</p>
      </div>
    </article>`).join('');
}

function renderNature() {
  $('#nature-grid').innerHTML = NATURE.map((n, i) => `
    <article class="nature-card reveal" style="${stagger(i, 70)}">
      ${imgTag(n.img, n.name)}
      <div class="nature-card__body">
        <h3>${n.name}</h3>
        <p class="nature-card__region">${n.region}</p>
        <p class="nature-card__text">${n.text}</p>
      </div>
    </article>`).join('');
}

function renderGallery() {
  $('#gallery-grid').innerHTML = GALLERY.map((g, i) => `
    <button class="gallery-item reveal" type="button" data-index="${i}" data-cat="${g.cat}"
            aria-label="Open photo: ${g.alt}" style="${stagger(i, 60)}">
      ${imgTag(g.file, g.alt)}
      <span class="gallery-item__cap">${g.alt}</span>
    </button>`).join('');
}


/* ---------- 4. INTERACTIVE MAP ---------- */

// Convert latitude/longitude to percentage positions inside the stage.
function toPercent(lat, lng) {
  return {
    x: ((lng - BOX.minLng) / (BOX.maxLng - BOX.minLng)) * 100,
    y: ((BOX.maxLat - lat) / (BOX.maxLat - BOX.minLat)) * 100,
  };
}

function initMap() {
  const stage = $('#map-stage');
  const info  = $('#map-info');

  // Silhouette: the SVG uses the same 0–100 space as the pin percentages.
  const points = OUTLINE
    .map(([lat, lng]) => { const p = toPercent(lat, lng); return `${p.x.toFixed(2)},${p.y.toFixed(2)}`; })
    .join(' ');
  stage.insertAdjacentHTML('beforeend',
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
       <polygon class="map-land" points="${points}"></polygon>
     </svg>`);

  const places = [
    ...CITIES.map((c) => ({ ...c, kind: 'city', tag: c.tag })),
    ...NATURE.filter((n) => n.lat).map((n) => ({ ...n, kind: 'nature', tag: n.region })),
  ];

  places.forEach((place) => {
    const { x, y } = toPercent(place.lat, place.lng);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'map-pin' + (place.kind === 'nature' ? ' map-pin--nature' : '');
    pin.style.left = `${x}%`;
    pin.style.top = `${y}%`;
    pin.setAttribute('aria-label', place.name);
    pin.innerHTML = `<span class="map-pin__label">${place.name}</span>`;
    pin.addEventListener('click', () => selectPin(place, pin));
    stage.appendChild(pin);
  });

  function selectPin(place, pin) {
    $$('.map-pin', stage).forEach((p) => p.classList.remove('is-active'));
    pin.classList.add('is-active');
    info.innerHTML = `
      <h3>${place.name}</h3>
      <p class="map-info__tag">${place.tag}</p>
      <p>${place.text || 'Explore this destination and plan your route through the kingdom.'}</p>`;
  }

  // Lets the "Discover More" buttons on city cards highlight the matching pin.
  window.focusPlaceOnMap = (name) => {
    const pin = $$('.map-pin', stage).find((p) => p.getAttribute('aria-label') === name);
    if (pin) pin.click();
  };
}


/* ---------- 5. GALLERY FILTERS & LIGHTBOX ---------- */
const lightbox = $('#lightbox');
const lbImg    = $('#lb-img');
const lbFig    = $('#lb-figure');
const lbCap    = $('#lb-cap');
let lbItems = [];
let lbIndex = 0;
let lastFocused = null;

function initGallery() {
  // Filters hide or show items without re-rendering.
  $$('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const cat = btn.dataset.filter;
      $$('.gallery-item').forEach((item) => {
        item.classList.toggle('is-hidden', cat !== 'all' && item.dataset.cat !== cat);
      });
    });
  });

  $('#gallery-grid').addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    const visible = $$('.gallery-item:not(.is-hidden)');
    lbItems = visible.map((el) => GALLERY[+el.dataset.index]);
    openLightbox(lbItems.indexOf(GALLERY[+item.dataset.index]));
  });
}

function openLightbox(index) {
  lastFocused = document.activeElement;
  lbIndex = index;
  renderLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.lightbox__close').focus();
}

function renderLightbox() {
  const g = lbItems[lbIndex];
  lbFig.classList.remove('is-missing');
  lbImg.style.opacity = 0;
  lbImg.onload = () => { lbImg.style.opacity = 1; };
  lbImg.src = `assets/images/${g.file}.jpg`;
  lbImg.alt = g.alt;
  lbCap.textContent = `${g.alt}  ·  ${lbIndex + 1} / ${lbItems.length}`;
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

function stepLightbox(dir) {
  lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
  renderLightbox();
}

function initLightbox() {
  $('.lightbox__close').addEventListener('click', closeLightbox);
  $('.lightbox__prev').addEventListener('click', () => stepLightbox(-1));
  $('.lightbox__next').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'Tab') {                       // keep focus inside the dialog
      const focusable = $$('button', lightbox);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}


/* ---------- 6. HEADER, MENU, BACK-TO-TOP ---------- */
function initHeader() {
  const header = $('.site-header');
  const nav    = $('#nav');
  const toggle = $('.nav-toggle');
  const toTop  = $('#to-top');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Header background and back-to-top visibility follow scroll position.
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    toTop.classList.toggle('is-visible', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // City "Discover More" buttons jump to the map and select that city.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-city]');
    if (!btn) return;
    document.getElementById('map').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    setTimeout(() => window.focusPlaceOnMap(btn.dataset.city), 500);
  });
}


/* ---------- 7. ANIMATIONS ---------- */

// Counters animate once, when the stats block enters the viewport.
function animateCount(el) {
  const target = Number(el.dataset.count);
  if (prefersReducedMotion()) { el.textContent = target.toLocaleString('en-US'); return; }
  const duration = 1600;
  const start = performance.now();
  const frame = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function initCounters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => io.observe(el));
}

// Loader hides once the page has loaded (with a safety timeout).
function initLoader() {
  const loader = $('#loader');
  const hide = () => loader.classList.add('is-done');
  window.addEventListener('load', () => setTimeout(hide, 700));
  setTimeout(hide, 3000);
}

// If an image fails to load, mark its parent so CSS shows a branded fallback.
function initImageFallback() {
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img instanceof HTMLImageElement && img.parentElement) {
      img.parentElement.classList.add('is-missing');
    }
  }, true);   // capture phase: image errors do not bubble
}


/* ---------- 8. TRANSLATIONS (interface only) ---------- */
const I18N = {
  en: {
    'nav.home': 'Home', 'nav.destinations': 'Destinations', 'nav.heritage': 'Heritage',
    'nav.experiences': 'Experiences', 'nav.gallery': 'Gallery', 'nav.about': 'About Morocco',
    'hero.t1': 'Discover the Magic', 'hero.t2': 'of Morocco',
    'hero.sub': 'A Journey Through Culture, History and Timeless Beauty',
    'hero.explore': 'Explore Destinations', 'hero.discover': 'Discover More',
    'sec.destinations': 'Twelve Cities, Twelve Characters', 'sec.heritage': 'Monuments That Outlast Empires',
    'sec.natural': 'Wild Morocco', 'sec.experiences': 'Living the Culture',
    'sec.map': 'The Kingdom on a Map', 'sec.gallery': 'Gallery', 'sec.about': 'Where Continents Meet',
  },
  fr: {
    'nav.home': 'Accueil', 'nav.destinations': 'Destinations', 'nav.heritage': 'Patrimoine',
    'nav.experiences': 'Expériences', 'nav.gallery': 'Galerie', 'nav.about': 'Le Maroc',
    'hero.t1': 'Découvrez la magie', 'hero.t2': 'du Maroc',
    'hero.sub': 'Un voyage à travers la culture, l’histoire et une beauté intemporelle',
    'hero.explore': 'Explorer les destinations', 'hero.discover': 'En savoir plus',
    'sec.destinations': 'Douze villes, douze caractères', 'sec.heritage': 'Des monuments qui traversent les empires',
    'sec.natural': 'Le Maroc sauvage', 'sec.experiences': 'Vivre la culture',
    'sec.map': 'Le royaume sur la carte', 'sec.gallery': 'Galerie', 'sec.about': 'Où les continents se rencontrent',
  },
  ar: {
    'nav.home': 'الرئيسية', 'nav.destinations': 'الوجهات', 'nav.heritage': 'التراث',
    'nav.experiences': 'التجارب', 'nav.gallery': 'المعرض', 'nav.about': 'عن المغرب',
    'hero.t1': 'اكتشف سحر', 'hero.t2': 'المغرب',
    'hero.sub': 'رحلة عبر الثقافة والتاريخ والجمال الخالد',
    'hero.explore': 'استكشف الوجهات', 'hero.discover': 'اكتشف المزيد',
    'sec.destinations': 'اثنتا عشرة مدينة، اثنتا عشرة شخصية', 'sec.heritage': 'معالم تتجاوز الإمبراطوريات',
    'sec.natural': 'مغرب البرية', 'sec.experiences': 'عش الثقافة',
    'sec.map': 'المملكة على الخريطة', 'sec.gallery': 'المعرض', 'sec.about': 'حيث تلتقي القارات',
  },
};

function setLanguage(lang) {
  const dict = I18N[lang];
  if (!dict) return;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  $$('[data-i18n]').forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value) el.textContent = value;
  });
  $$('[data-lang]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  localStorage.setItem('dm-lang', lang);
}

function initLanguage() {
  $('.lang').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (btn) setLanguage(btn.dataset.lang);
  });
  setLanguage(localStorage.getItem('dm-lang') || 'en');
}


/* ---------- 9. START-UP ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderCities();
  renderHeritage();
  renderNature();
  renderGallery();

  initMap();
  initGallery();
  initLightbox();
  initHeader();
  initCounters();
  initLoader();
  initImageFallback();
  initLanguage();

  observeReveals();
});
