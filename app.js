/* ==========================================================================
   Estudio Visual · Mesa Comunión de Lucía (2,20 × 1,00 m)
   Lógica de plano a escala real, galería de recreaciones, asistente Gemini
   gratis (3 pasos) y sincronización en vivo entre Tamara y Lucía.
   ========================================================================== */

const TABLE_WIDTH_CM = 220;
const TABLE_DEPTH_CM = 100;
const ARCH_LEFT_CM = 42;
const ARCH_RIGHT_CM = 178;
const BASE_IMAGE_PATH = 'assets/mesa-base.jpg';
const OFFICIAL_RENDERS = [
  {
    id: 'official_v1',
    src: 'assets/mesa-recreacion-v1.jpg',
    label: 'Recreación 1 (6 elem.)',
    subtitle: 'Caldero con humo, 12 pociones, Hedwig en libros, grajeas 3 pisos, tarro Honeydukes y ranas',
    createdAt: '12/12 · v1',
    itemCount: 6,
    isOfficial: true
  },
  {
    id: 'official_v2',
    src: 'assets/mesa-recreacion-v2.jpg',
    label: 'Recreación 2 (10 elem.)',
    subtitle: '+ Caldero en caja madera, 12 mini calderos, Libro Monstruoso, brochetas Hogwarts y cesta Snitches',
    createdAt: '12/12 · v2',
    itemCount: 10,
    isOfficial: true
  },
  {
    id: 'official_v3',
    src: 'assets/mesa-recreacion-v3.jpg',
    label: 'Recreación 3 (Reajuste izq.)',
    subtitle: 'Botellitas de pociones junto al caldero y mini calderos delante · Hueco centro-izq. libre',
    createdAt: '12/12 · v3',
    itemCount: 10,
    isOfficial: true
  },
  {
    id: 'official_v4',
    src: 'assets/mesa-recreacion-v4.jpg',
    label: 'Recreación 4 (12 elem.)',
    subtitle: 'Hedwig centro-izq., Cofre de Gringotts con monedas y Donetes Mandrágora en centro-frente',
    createdAt: '12/12 · Oficial',
    itemCount: 12,
    isOfficial: true
  }
];

const STORAGE_KEY = 'mesa_comunion_lucia_estudio_v3';
const API_KEY_STORAGE = 'hp_comunion_lucia_gemini_api_key';
const NTFY_TOPIC = 'mesa_comunion_lucia_estudio_v3_10p2BGynhsPss';
const NTFY_URL = `https://ntfy.sh/${NTFY_TOPIC}`;

const ICON_OPTIONS = [
  '🍬', '🧁', '🍫', '🧪', '🕯️', '🪧', '🎁', '💐', '🦉', '⚡', '🌵', '🎀', '📚', '👑', '🎈', '🍰'
];

const BASE_ITEMS = [
  {
    id: 'base-mantel',
    icon: '🟥',
    name: 'Mantel de terciopelo rojo (para mesa de 2,20 × 1,00 m)',
    detail: 'Cubre toda la mesa cayendo hasta el suelo',
    search: 'mantel terciopelo rojo largo rectangular mesa eventos'
  },
  {
    id: 'base-camino',
    icon: '✨',
    name: 'Camino de mesa longitudinal de tela dorada',
    detail: 'Colocado a lo largo de los 2,20 m (de extremo a extremo)',
    search: 'camino de mesa dorado satin tela largo 3 metros'
  },
  {
    id: 'base-arco',
    icon: '🎈',
    name: 'Arco de globos (negro, rojo, dorado y blanco perla) anclado a la mesa',
    detail: 'Con pinzas/soporte de mesa, centrado (~136 cm) sin llegar a las puntas',
    search: 'arco globos mesa abrazadera negro rojo dorado blanco perla'
  }
];

const QUICK_PRESETS = [
  {
    name: 'Cartel «Comunión de Lucía»',
    description: 'Letrero elegante en dorado y negro o pergamino con tipografía bonita que ponga «Comunión de Lucía» elevado en el centro bajo el arco',
    icon: '🪧',
    xCm: 110, yCm: 25, widthCm: 48, depthCm: 15, heightLevel: 'alto', qty: 1, price: 8
  },
  {
    name: 'Torre de Snitches (Ferrero Rocher)',
    description: 'Soporte escalonado de 3 alturas con bombones dorados Ferrero Rocher decorados con pequeñas alas doradas',
    icon: '🍫',
    xCm: 110, yCm: 58, widthCm: 42, depthCm: 30, heightLevel: 'alto', qty: 1, price: 14
  },
  {
    name: 'Tarros de cristal con chuches embolsadas',
    description: '3 tarros boticarios de cristal transparente con tapa dorada llenos de chucherías en bolsitas individuales en tonos rojos, dorados y blancos',
    icon: '🍬',
    xCm: 66, yCm: 52, widthCm: 34, depthCm: 26, heightLevel: 'medio', qty: 3, price: 12
  },
  {
    name: 'Botellitas / Cantimploras de pociones',
    description: 'Fila de botellitas transparentes con bebidas de colores (dorado, rojo, azul) y etiquetas estilo botica mágica en la parte delantera',
    icon: '🧪',
    xCm: 110, yCm: 82, widthCm: 44, depthCm: 18, heightLevel: 'bajo', qty: 12, price: 15
  },
  {
    name: 'Candelabros dorados con velas',
    description: 'Pareja de candelabros altos dorados con velas blancas cálidas colocados junto a los pies del arco de globos',
    icon: '🕯️',
    xCm: 56, yCm: 28, widthCm: 18, depthCm: 18, heightLevel: 'alto', qty: 2, price: 12
  },
  {
    name: 'Jaulas negras con mini cactus (recuerdos)',
    description: 'Grupo de pequeñas jaulas decorativas negras con mini cactus naturales dentro como detalle para los invitados',
    icon: '🌵',
    xCm: 196, yCm: 60, widthCm: 32, depthCm: 32, heightLevel: 'medio', qty: 15, price: 22
  },
  {
    name: 'Búho blanco (Hedwig) sobre libros antiguos',
    description: 'Pila de libros vintage oscuros con un búho blanco decorativo posado encima y detalles dorados',
    icon: '🦉',
    xCm: 22, yCm: 44, widthCm: 30, depthCm: 26, heightLevel: 'medio', qty: 1, price: 10
  },
  {
    name: 'Bandeja de cupcakes / galletas decoradas',
    description: 'Bandeja dorada elevada con cupcakes de crema blanca, perlas comestibles doradas y toppers festivos',
    icon: '🧁',
    xCm: 154, yCm: 52, widthCm: 34, depthCm: 28, heightLevel: 'medio', qty: 18, price: 16
  },
  {
    name: 'Centro floral rojo, blanco y dorado',
    description: 'Arreglo floral bajo con rosas rojas, flores blancas y hojas doradas apoyado sobre el camino de mesa dorado',
    icon: '💐',
    xCm: 154, yCm: 78, widthCm: 32, depthCm: 20, heightLevel: 'bajo', qty: 1, price: 18
  },
  {
    name: 'Cajitas de Ranas de Chocolate',
    description: 'Pequeñas cajas pentagonales burdeos y oro apiladas en el borde delantero listas para coger',
    icon: '🎁',
    xCm: 66, yCm: 80, widthCm: 30, depthCm: 20, heightLevel: 'bajo', qty: 15, price: 9
  }
];

/* ==========================================================================
   IndexedDB para guardar las fotos generadas por Gemini sin llenar localStorage
   ========================================================================== */

const PhotoStore = (() => {
  const DB_NAME = 'mesa_comunion_lucia_photos_v3';
  const STORE_NAME = 'renders';
  let dbPromise = null;
  const memFallback = new Map();

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      if (!('indexedDB' in window)) return resolve(null);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function save(id, dataUrl) {
    memFallback.set(id, dataUrl);
    const db = await open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ id, dataUrl });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function getAll() {
    const db = await open();
    if (!db) return Object.fromEntries(memFallback.entries());
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          const map = Object.fromEntries(memFallback.entries());
          (req.result || []).forEach((row) => {
            map[row.id] = row.dataUrl;
          });
          resolve(map);
        };
        req.onerror = () => resolve(Object.fromEntries(memFallback.entries()));
      } catch (_) {
        resolve(Object.fromEntries(memFallback.entries()));
      }
    });
  }

  async function remove(id) {
    memFallback.delete(id);
    const db = await open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  return { save, getAll, remove };
})();

/* ==========================================================================
   Estado de la aplicación
   ========================================================================== */

const DEFAULT_STATE = {
  v: 3,
  updatedTs: 1797113326076,
  lastAuthor: 'Tamara',
  activeRole: 'Tamara',
  activeTab: 'designer',
  blueprintView: 'top',
  baseOwned: {
    'base-mantel': false,
    'base-camino': false,
    'base-arco': false
  },
  items: [
    {
      id: 'item_1797106735681_321',
      name: 'Cajitas de Ranas de Chocolate',
      description: 'Pequeñas cajas pentagonales burdeos y oro apiladas en el borde delantero listas para coger',
      icon: '🎁',
      xCm: 199, yCm: 77, widthCm: 30, depthCm: 20, heightLevel: 'bajo', qty: 15, price: 9,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797106789814_545',
      name: 'Botellitas / Cantimploras de pociones',
      description: 'Fila de botellitas transparentes con bebidas de colores (dorado, rojo, azul) y etiquetas estilo botica mágica en la parte delantera',
      icon: '🧪',
      xCm: 22, yCm: 41, widthCm: 44, depthCm: 18, heightLevel: 'bajo', qty: 12, price: 15,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797106811745_260',
      name: 'Búho blanco (Hedwig) sobre libros antiguos',
      description: 'Pila de libros vintage oscuros con un búho blanco decorativo posado encima y detalles dorados',
      icon: '🦉',
      xCm: 76, yCm: 46, widthCm: 30, depthCm: 26, heightLevel: 'medio', qty: 1, price: 10,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107194075_137',
      name: 'Caldero pociones',
      description: 'Negro con humo blanco. Sobre una caja de madera.',
      icon: '🧪',
      xCm: 21, yCm: 18, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107349400_590',
      name: 'Expositor con cajas de grajeas de todos los sabores',
      description: 'Expositor negro en modo escalera de tres pisos con cajas de grajeas de todos los sabores ( unas 20)',
      icon: '🍬',
      xCm: 198, yCm: 26, widthCm: 30, depthCm: 20, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107501707_814',
      name: 'Expositor con cando canes y palitos de pica pica',
      description: 'Tarro de plástico transparente de dos alturas. Con candy canes en el primer piso y palitos de pica pica en el centro. Tiene un logo de honeydukes',
      icon: '🧁',
      xCm: 197, yCm: 49, widthCm: 25, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797110753666_571',
      name: 'Calderos pequeños',
      description: '12 calderos pequeños con gominolas en forma de gusanos de colores dentro ( en bolsas transparentes cada 3 o 4 gusanos)',
      icon: '🧪',
      xCm: 19, yCm: 53, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797110844600_894',
      name: 'Monstruoso libro de los monstruos',
      description: '',
      icon: '📚',
      xCm: 22, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797111003662_288',
      name: 'Brochetas de chuches',
      description: 'Brochetas de chuches de los colores de las casas de howarts (rojo, amarillo, verde y azul). Las brochetas estarán pinchadas en una caja de cartón alargada negra',
      icon: '🍬',
      xCm: 152, yCm: 26, widthCm: 40, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797111179890_982',
      name: 'Cesta con sniches',
      description: 'Cesta de mimbre alargada y bajita con Ferrero rochers con alas de cartulina imitando la snich dorada ( unos 20)',
      icon: '🍫',
      xCm: 152, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797112065341_572',
      name: 'Cofre de gringotts',
      description: 'Cofre medio abierto de madera con monedas de chocolate. Monedas dentro del cofre y saliendo de el.',
      icon: '🍫',
      xCm: 68, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797112474687_361',
      name: 'Donetes mandragora',
      description: 'Donetes de chocolate negro embolsado individualmente. Cada uno pinchado con una mandrágora de cartulina con palillo. Ponlos en una bandeja de mimbre alargada.',
      icon: '🍰',
      xCm: 110, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    }
  ],
  notes: [],
  renderMeta: [
    {
      id: 'base',
      label: 'Base vacía',
      subtitle: '2,20 × 1,00 m · Terciopelo rojo, camino dorado y arco centrado',
      createdAt: 'Base fija',
      itemCount: 0,
      luciaLove: false,
      isBase: true
    }
  ],
  activeRenderId: OFFICIAL_RENDERS.length ? OFFICIAL_RENDERS[OFFICIAL_RENDERS.length - 1].id : 'base',
  lastSeenOfficialRenderId: ''
};

let state = loadState();
let renderPhotosMap = Object.assign(
  { base: BASE_IMAGE_PATH },
  Object.fromEntries(OFFICIAL_RENDERS.map((r) => [r.id, r.src]))
);
let selectedItemId = null;
let editingItemId = null;
let selectedIcon = ICON_OPTIONS[0];
let compareEnabled = false;
let comparePct = 50;
let dragState = null;
let cloudPushTimer = null;
let liveEventSource = null;
let lastPushedSig = '';
let toastTimer = null;

function normalizeItem(raw) {
  return {
    id: raw.id || ('item_' + Date.now() + '_' + Math.floor(Math.random() * 999)),
    name: raw.name || '',
    description: raw.description || '',
    icon: raw.icon || '🍬',
    xCm: Number(raw.xCm ?? 110),
    yCm: Number(raw.yCm ?? 50),
    widthCm: Number(raw.widthCm ?? 30),
    depthCm: Number(raw.depthCm ?? 25),
    heightLevel: raw.heightLevel || 'medio',
    qty: Number(raw.qty ?? 1),
    price: Number(raw.price ?? 0),
    link: raw.link || '',
    bought: Boolean(raw.bought),
    luciaVote: raw.luciaVote || '',
    luciaNote: raw.luciaNote || ''
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const localTs = Number(parsed.updatedTs || 0);
      const defaultTs = Number(DEFAULT_STATE.updatedTs || 0);
      const usePublishedDefault = defaultTs > localTs;

      const merged = Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
      merged.baseOwned = Object.assign({}, DEFAULT_STATE.baseOwned, parsed.baseOwned || {});
      merged.items = usePublishedDefault
        ? JSON.parse(JSON.stringify(DEFAULT_STATE.items))
        : (Array.isArray(parsed.items) ? parsed.items.map(normalizeItem) : []);
      if (usePublishedDefault) {
        merged.updatedTs = defaultTs;
      }
      merged.notes = Array.isArray(parsed.notes) ? parsed.notes : [];
      merged.renderMeta = ensureBaseRenderMeta(parsed.renderMeta);
      return merged;
    }
  } catch (err) {
    console.warn('Error cargando estado local:', err);
  }
  const fresh = JSON.parse(JSON.stringify(DEFAULT_STATE));
  fresh.renderMeta = ensureBaseRenderMeta(fresh.renderMeta);
  return fresh;
}

function ensureBaseRenderMeta(list) {
  const existingMap = new Map();
  (Array.isArray(list) ? list.filter(Boolean) : []).forEach((r) => existingMap.set(r.id, r));

  const baseEntry = existingMap.get('base') || JSON.parse(JSON.stringify(DEFAULT_STATE.renderMeta[0]));
  const officialEntries = OFFICIAL_RENDERS.map((off) => {
    const prev = existingMap.get(off.id);
    return {
      id: off.id,
      label: off.label,
      subtitle: off.subtitle,
      createdAt: off.createdAt,
      itemCount: off.itemCount,
      luciaLove: Boolean(prev && prev.luciaLove),
      isBase: false,
      isOfficial: true
    };
  });

  const officialIds = new Set(['base', ...OFFICIAL_RENDERS.map((o) => o.id)]);
  const userEntries = (Array.isArray(list) ? list.filter(Boolean) : []).filter((r) => !officialIds.has(r.id));

  return [baseEntry, ...officialEntries, ...userEntries];
}

function saveState(pushCloud = true) {
  state.updatedTs = Date.now();
  state.lastAuthor = state.activeRole || 'Tamara';
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Error guardando en localStorage:', err);
  }
  if (pushCloud) {
    scheduleCloudPush();
  }
}

/* ==========================================================================
   Utilidades
   ========================================================================== */

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatEuro(val) {
  const num = Number(val) || 0;
  return num.toFixed(2).replace('.', ',') + ' €';
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function showToast(message, durationMs = 3400) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('visible');
  }, durationMs);
}

function describeHorizontalZone(xCm) {
  if (xCm < ARCH_LEFT_CM + 2) return 'en el extremo izquierdo (fuera del arco de globos)';
  if (xCm < 88) return 'en la zona centro-izquierda, bajo el arco de globos';
  if (xCm <= 132) return 'en el centro exacto de la mesa, bajo el arco de globos';
  if (xCm <= ARCH_RIGHT_CM - 2) return 'en la zona centro-derecha, bajo el arco de globos';
  return 'en el extremo derecho (fuera del arco de globos)';
}

function describeShortZoneX(xCm) {
  if (xCm < ARCH_LEFT_CM + 2) return 'Extremo izq. (fuera arco)';
  if (xCm < 88) return 'Izq. bajo arco';
  if (xCm <= 132) return 'Centro bajo arco';
  if (xCm <= ARCH_RIGHT_CM - 2) return 'Der. bajo arco';
  return 'Extremo der. (fuera arco)';
}

function describeDepthZone(yCm) {
  if (yCm < 35) return 'en la parte trasera (junto al arco)';
  if (yCm <= 68) return 'en la franja central, sobre el camino de mesa dorado';
  return 'en la parte delantera (hacia el borde frontal de la mesa)';
}

function describeShortZoneY(yCm) {
  if (yCm < 35) return 'Fondo';
  if (yCm <= 68) return 'Sobre camino dorado';
  return 'Frente';
}

function describeHeight(h) {
  if (h === 'alto') return 'altura elevada (torre/soporte alto protagonista)';
  if (h === 'bajo') return 'al ras de la mesa (perfil bajo)';
  return 'altura media (con elevador o tarro mediano)';
}

function describeShortHeight(h) {
  if (h === 'alto') return 'Alto';
  if (h === 'bajo') return 'Bajo';
  return 'Medio';
}

function zoneKeysFromCoords(xCm, yCm) {
  let zx = 'center';
  if (xCm < 44) zx = 'far-left';
  else if (xCm < 88) zx = 'mid-left';
  else if (xCm <= 132) zx = 'center';
  else if (xCm <= 176) zx = 'mid-right';
  else zx = 'far-right';

  let zy = 'middle';
  if (yCm < 35) zy = 'back';
  else if (yCm <= 68) zy = 'middle';
  else zy = 'front';

  return { zx, zy };
}

function coordsFromZoneKeys(zx, zy) {
  const xMap = {
    'far-left': 22,
    'mid-left': 68,
    'center': 110,
    'mid-right': 152,
    'far-right': 198
  };
  const yMap = {
    'back': 26,
    'middle': 50,
    'front': 79
  };
  return {
    xCm: xMap[zx] ?? 110,
    yCm: yMap[zy] ?? 50
  };
}

/* ==========================================================================
   Sincronización en vivo entre móviles (ntfy.sh SSE + historial)
   ========================================================================== */

function setSyncBadge(status, text) {
  const btn = document.getElementById('syncStatusBtn');
  const label = document.getElementById('syncStatusText');
  if (!btn || !label) return;
  btn.classList.remove('syncing', 'offline');
  if (status === 'syncing') btn.classList.add('syncing');
  if (status === 'offline') btn.classList.add('offline');
  label.textContent = text;
}

function compactItemForCloud(it) {
  const out = {
    id: it.id,
    name: it.name,
    icon: it.icon || '🍬',
    xCm: it.xCm,
    yCm: it.yCm,
    widthCm: it.widthCm,
    depthCm: it.depthCm,
    heightLevel: it.heightLevel || 'medio'
  };
  if (it.description) out.description = it.description;
  if (it.qty && it.qty !== 1) out.qty = it.qty;
  if (it.price) out.price = it.price;
  if (it.link) out.link = it.link;
  if (it.bought) out.bought = true;
  if (it.luciaVote) out.luciaVote = it.luciaVote;
  if (it.luciaNote) out.luciaNote = it.luciaNote;
  return out;
}

function buildCloudPayload() {
  return {
    v: 3,
    ts: state.updatedTs || Date.now(),
    by: state.activeRole || 'Tamara',
    baseOwned: state.baseOwned,
    items: state.items.map(compactItemForCloud),
    notes: state.notes.slice(-40)
  };
}

function mergeIncomingCloud(cloud) {
  if (!cloud || cloud.v !== 3) return false;
  const incomingTs = Number(cloud.ts || 0);
  const localTs = Number(state.updatedTs || 0);
  if (incomingTs <= localTs) return false;

  state.updatedTs = incomingTs;
  state.lastAuthor = cloud.by || state.lastAuthor;
  if (cloud.baseOwned) state.baseOwned = Object.assign({}, DEFAULT_STATE.baseOwned, cloud.baseOwned);
  if (Array.isArray(cloud.items)) state.items = cloud.items.map(normalizeItem);
  if (Array.isArray(cloud.notes)) state.notes = cloud.notes;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
  return true;
}

function scheduleCloudPush() {
  setSyncBadge('syncing', 'Guardando...');
  if (cloudPushTimer) clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(async () => {
    try {
      const bodyStr = JSON.stringify(buildCloudPayload());
      lastPushedSig = bodyStr;
      await fetch(NTFY_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: bodyStr
      });
      setSyncBadge('ok', 'En vivo');
    } catch (_) {
      setSyncBadge('offline', 'Guardado local');
    }
  }, 450);
}

async function extractCloudPayloadFromNtfyEvent(evt) {
  if (!evt || evt.event !== 'message') return null;
  if (evt.attachment && evt.attachment.url) {
    const attRes = await fetch(evt.attachment.url, { cache: 'no-store' });
    if (!attRes.ok) return null;
    return await attRes.json();
  }
  if (evt.message && evt.message.trim().startsWith('{')) {
    return JSON.parse(evt.message);
  }
  return null;
}

async function pullCloudHistory(silent = true) {
  try {
    if (!silent) setSyncBadge('syncing', 'Sincronizando...');
    const res = await fetch(`${NTFY_URL}/json?poll=1&since=all&_t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const lines = (await res.text()).trim().split('\n');
      const events = [];
      lines.forEach((line) => {
        if (!line.trim()) return;
        try {
          const evt = JSON.parse(line);
          if (evt && evt.event === 'message') events.push(evt);
        } catch (_) {}
      });
      events.sort((a, b) => (b.time || 0) - (a.time || 0));

      let changed = false;
      for (const evt of events) {
        try {
          const parsed = await extractCloudPayloadFromNtfyEvent(evt);
          if (parsed && parsed.v === 3) {
            if (mergeIncomingCloud(parsed)) changed = true;
            break;
          }
        } catch (_) {}
      }
      if (changed) {
        renderAll();
        if (!silent) showToast(`Sincronizado con lo último de ${state.lastAuthor}`);
      } else if (!silent) {
        showToast('Ya tienes la última versión sincronizada');
      }
      setSyncBadge('ok', 'En vivo');
    }
  } catch (_) {
    setSyncBadge('offline', 'Modo local');
  }
}

function initCloudStream() {
  if (liveEventSource || typeof EventSource === 'undefined') return;
  try {
    liveEventSource = new EventSource(`${NTFY_URL}/sse`);
    liveEventSource.onmessage = async (e) => {
      try {
        const evt = JSON.parse(e.data);
        if (!evt || evt.event !== 'message') return;
        if (evt.message && evt.message === lastPushedSig) return;
        const parsed = await extractCloudPayloadFromNtfyEvent(evt);
        if (parsed && mergeIncomingCloud(parsed)) {
          renderAll();
          setSyncBadge('ok', `Act. ${parsed.by || 'nube'}`);
          showToast(`Actualizado en vivo por ${parsed.by || 'la otra persona'}`);
        }
      } catch (_) {}
    };
  } catch (_) {}
}

function manualSyncNow() {
  pullCloudHistory(false);
}

/* ==========================================================================
   Roles y Navegación
   ========================================================================== */

function setActiveRole(role) {
  state.activeRole = role;
  saveState(false);
  renderHeaderRole();
  renderElementsList();
  renderStageToolbar();
  renderFeedbackTab();
  showToast(
    role === 'Lucía'
      ? 'Modo Lucía activo: puedes votar 😍 y dejar notas a Tamara'
      : 'Modo Tamara activo: diseña la mesa y genera las fotos realistas'
  );
}

function renderHeaderRole() {
  const isTamara = state.activeRole !== 'Lucía';
  document.getElementById('roleBtnTamara').classList.toggle('active', isTamara);
  document.getElementById('roleBtnLucia').classList.toggle('active', !isTamara);
  const noteLabel = document.getElementById('noteAuthorLabel');
  if (noteLabel) noteLabel.textContent = state.activeRole;
  const helper = document.getElementById('roleHelperText');
  if (helper) {
    helper.textContent = isTamara
      ? 'Añade elementos y pulsa «Recrear en Gemini Gratis» para ver la foto realista del conjunto.'
      : 'Lucía: toca 😍 o 🤔 en cada elemento y en las fotos para decirle a Tamara qué te gusta más.';
  }
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-section').forEach((sec) => {
    sec.classList.toggle('hidden', sec.id !== `tab-${tabName}`);
  });
  if (tabName === 'shopping') renderShoppingTab();
  if (tabName === 'feedback') renderFeedbackTab();
}

/* ==========================================================================
   Escenario Fotográfico Realista + Comparador Antes/Después + Galería
   ========================================================================== */

function getActiveRenderMeta() {
  const found = state.renderMeta.find((r) => r.id === state.activeRenderId);
  return found || state.renderMeta[0];
}

function getRenderSrc(id) {
  return renderPhotosMap[id] || BASE_IMAGE_PATH;
}

function renderStageAndGallery() {
  const meta = getActiveRenderMeta();
  const src = getRenderSrc(meta.id);
  const mainImg = document.getElementById('stageMainImg');
  if (mainImg) {
    mainImg.src = src;
    mainImg.alt = `Recreación realista: ${meta.label}`;
  }

  // Si volvemos a la base vacía, desactivar comparador
  if (meta.isBase && compareEnabled) {
    compareEnabled = false;
  }
  applyCompareUI();
  renderStageToolbar();
  renderVersionStrip();
}

function renderStageToolbar() {
  const meta = getActiveRenderMeta();
  document.getElementById('stageVersionTitle').textContent = meta.label;
  document.getElementById('stageVersionSub').textContent = meta.isBase
    ? `${state.items.length} ${state.items.length === 1 ? 'elemento' : 'elementos'} preparados en el plano`
    : `${meta.subtitle || ''} · ${meta.createdAt || ''}`;

  const compareBtn = document.getElementById('btnToggleCompare');
  compareBtn.classList.toggle('hidden', Boolean(meta.isBase));
  compareBtn.textContent = compareEnabled ? '👁️ Ver solo foto actual' : '↔️ Comparar con base vacía';

  const voteBtn = document.getElementById('btnLuciaVoteRender');
  voteBtn.classList.toggle('hidden', Boolean(meta.isBase));
  if (meta.luciaLove) {
    voteBtn.textContent = '😍 A Lucía le encanta esta versión';
    voteBtn.classList.add('btn-gold');
    voteBtn.classList.remove('btn-secondary');
  } else {
    voteBtn.textContent = '😍 Me encanta esta versión';
    voteBtn.classList.remove('btn-gold');
    voteBtn.classList.add('btn-secondary');
  }
}

function renderVersionStrip() {
  const container = document.getElementById('versionThumbsList');
  const hint = document.getElementById('versionCountHint');
  if (!container) return;

  const customCount = state.renderMeta.filter((r) => !r.isBase).length;
  hint.textContent = customCount === 0
    ? 'Pulsa «Recrear en Gemini Gratis» y luego sube aquí el resultado'
    : `${customCount} ${customCount === 1 ? 'recreación guardada' : 'recreaciones guardadas'} · Toca cualquiera para comparar`;

  const cardsHtml = state.renderMeta.map((meta) => {
    const active = meta.id === state.activeRenderId ? 'active' : '';
    const imgSrc = getRenderSrc(meta.id);
    const loveTag = meta.luciaLove ? ' · 😍' : '';
    return `
      <button type="button" class="version-thumb ${active}" onclick="selectRenderVersion('${meta.id}')">
        <img src="${imgSrc}" alt="${escapeHtml(meta.label)}" loading="lazy" />
        <div class="version-thumb-info">
          <div class="version-thumb-label">${escapeHtml(meta.label)}${loveTag}</div>
          <div class="version-thumb-sub">${escapeHtml(meta.createdAt || '')}</div>
        </div>
      </button>
    `;
  }).join('');

  const uploadTile = `
    <button type="button" class="version-upload-tile" onclick="triggerQuickRenderUpload()">
      <span style="font-size:1.25rem;">＋</span>
      <span>Subir nueva foto de Gemini</span>
    </button>
  `;

  container.innerHTML = cardsHtml + uploadTile;
}

function selectRenderVersion(id) {
  state.activeRenderId = id;
  if (id === 'base') compareEnabled = false;
  saveState(false);
  renderStageAndGallery();
}

function toggleLuciaRenderVote() {
  const meta = getActiveRenderMeta();
  if (!meta || meta.isBase) return;
  meta.luciaLove = !meta.luciaLove;
  saveState(false);
  renderStageAndGallery();
  renderFeedbackTab();
  showToast(meta.luciaLove ? '😍 ¡Marcada como favorita de Lucía!' : 'Voto retirado');
}

function toggleCompareMode() {
  const meta = getActiveRenderMeta();
  if (meta.isBase) return;
  compareEnabled = !compareEnabled;
  comparePct = 50;
  applyCompareUI();
}

function applyCompareUI() {
  const beforeLayer = document.getElementById('compareBeforeLayer');
  const handle = document.getElementById('compareHandle');
  const leftLbl = document.getElementById('compareLabelLeft');
  const rightLbl = document.getElementById('compareLabelRight');

  [beforeLayer, handle, leftLbl, rightLbl].forEach((el) => {
    if (el) el.classList.toggle('hidden', !compareEnabled);
  });

  if (compareEnabled && beforeLayer && handle) {
    beforeLayer.style.clipPath = `inset(0 ${100 - comparePct}% 0 0)`;
    handle.style.left = `${comparePct}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(comparePct)));
  }
}

function initCompareSlider() {
  const box = document.getElementById('stagePhotoBox');
  const handle = document.getElementById('compareHandle');
  if (!box || !handle) return;

  let draggingCompare = false;

  const updateFromClientX = (clientX) => {
    const rect = box.getBoundingClientRect();
    comparePct = clamp(((clientX - rect.left) / rect.width) * 100, 4, 96);
    applyCompareUI();
  };

  handle.addEventListener('pointerdown', (e) => {
    draggingCompare = true;
    handle.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  handle.addEventListener('pointermove', (e) => {
    if (!draggingCompare) return;
    updateFromClientX(e.clientX);
  });

  handle.addEventListener('pointerup', () => {
    draggingCompare = false;
  });

  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      comparePct = clamp(comparePct - 5, 4, 96);
      applyCompareUI();
    } else if (e.key === 'ArrowRight') {
      comparePct = clamp(comparePct + 5, 4, 96);
      applyCompareUI();
    }
  });
}

function triggerQuickRenderUpload() {
  const input = document.getElementById('quickRenderFileInput');
  if (input) {
    input.value = '';
    input.click();
  }
}

async function compressImageFile(file, maxWidth = 1440, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function saveNewRealisticRender(dataUrl, sourceTag = 'Gemini Gratis') {
  const id = 'render_' + Date.now();
  const versionNumber = state.renderMeta.filter((r) => !r.isBase).length + 1;
  const nowStr = new Date().toLocaleString('es-ES', {
    day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
  });

  await PhotoStore.save(id, dataUrl);
  renderPhotosMap[id] = dataUrl;

  state.renderMeta.push({
    id,
    label: `Versión ${versionNumber}`,
    subtitle: `${state.items.length} ${state.items.length === 1 ? 'elemento' : 'elementos'} · ${sourceTag}`,
    createdAt: nowStr,
    itemCount: state.items.length,
    luciaLove: false,
    isBase: false
  });
  state.activeRenderId = id;
  compareEnabled = false;
  saveState(false);
  renderStageAndGallery();
  renderFeedbackTab();
  showToast(`✨ ¡Versión ${versionNumber} guardada! Pulsa «Comparar con base vacía» para ver el cambio.`);
}

async function handleRenderUploadInput(event, fromModal = false) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    showToast('Optimizando foto realista...');
    const dataUrl = await compressImageFile(file);
    await saveNewRealisticRender(dataUrl, 'Gemini Gratis');
    if (fromModal) closeGeminiStudio();
  } catch (err) {
    console.error(err);
    showToast('No se pudo leer esa imagen. Prueba con JPG o PNG.');
  }
  event.target.value = '';
}

function openActiveStageLightbox() {
  const meta = getActiveRenderMeta();
  document.getElementById('lightboxTitle').textContent = meta.label;
  document.getElementById('lightboxImg').src = getRenderSrc(meta.id);
  document.getElementById('lightboxModal').classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.add('hidden');
}

async function downloadImageUrl(url, filename) {
  try {
    const resp = await fetch(url);
    const blob = await resp.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
    return true;
  } catch (_) {
    window.open(url, '_blank');
    return false;
  }
}

async function downloadActiveStageImage() {
  const meta = getActiveRenderMeta();
  const safeName = meta.isBase ? 'mesa-base-220x100.jpg' : `mesa-comunion-lucia-${meta.id}.jpg`;
  await downloadImageUrl(getRenderSrc(meta.id), safeName);
  showToast('Foto descargada');
}

function shareCurrentProgressWhatsApp() {
  const itemsText = state.items.length
    ? state.items.map((it, i) => `${i + 1}. ${it.icon} ${it.name} (${describeShortZoneX(it.xCm)}, ${describeShortZoneY(it.yCm)})`).join('\n')
    : 'Todavía solo tenemos la mesa base de 2,20 × 1,00 m vacía.';
  const text = `✨ Así llevamos la Mesa de Comunión de Lucía (2,20 × 1,00 m · terciopelo rojo + camino dorado + arco centrado):\n\n${itemsText}\n\nMírala aquí: ${window.location.href}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}

/* ==========================================================================
   Plano Interactivo a Escala Real (220 × 100 cm) + Vista Frontal
   ========================================================================== */

function initStaticArchBalloons() {
  const container = document.getElementById('topArchBalloons');
  if (!container) return;
  const pattern = [
    { cls: 'b-pearl', size: 13 },
    { cls: 'b-red', size: 15 },
    { cls: 'b-black', size: 14 },
    { cls: 'b-gold', size: 16 },
    { cls: 'b-red', size: 13 },
    { cls: 'b-pearl', size: 15 },
    { cls: 'b-black', size: 16 },
    { cls: 'b-gold', size: 14 },
    { cls: 'b-red', size: 16 },
    { cls: 'b-pearl', size: 13 },
    { cls: 'b-gold', size: 15 },
    { cls: 'b-black', size: 15 },
    { cls: 'b-red', size: 14 },
    { cls: 'b-pearl', size: 15 },
    { cls: 'b-gold', size: 14 },
    { cls: 'b-black', size: 13 },
    { cls: 'b-red', size: 15 },
    { cls: 'b-pearl', size: 13 }
  ];
  container.innerHTML = pattern
    .map((b) => `<span class="mini-balloon ${b.cls}" style="width:${b.size}px;height:${b.size}px;"></span>`)
    .join('');
}

function setBlueprintView(view) {
  state.blueprintView = view;
  document.getElementById('viewBtnTop').classList.toggle('active', view === 'top');
  document.getElementById('viewBtnFront').classList.toggle('active', view === 'front');
  document.getElementById('blueprintTopWrap').classList.toggle('hidden', view !== 'top');
  document.getElementById('blueprintFrontWrap').classList.toggle('hidden', view !== 'front');
  if (view === 'front') renderFrontElevationSvg();
}

function renderBlueprintItems() {
  const layer = document.getElementById('placedItemsLayer');
  const emptyHint = document.getElementById('tableEmptyHint');
  if (!layer) return;

  emptyHint.classList.toggle('hidden', state.items.length > 0);

  layer.innerHTML = state.items.map((item, idx) => {
    const leftPct = (item.xCm / TABLE_WIDTH_CM) * 100;
    const topPct = (item.yCm / TABLE_DEPTH_CM) * 100;
    const widthPct = clamp((item.widthCm / TABLE_WIDTH_CM) * 100, 8, 52);
    const heightPct = clamp((item.depthCm / TABLE_DEPTH_CM) * 100, 14, 52);
    const selectedClass = item.id === selectedItemId ? 'selected' : '';
    const heightClass = `h-${item.heightLevel || 'medio'}`;

    return `
      <div
        class="placed-item ${selectedClass} ${heightClass}"
        data-item-id="${item.id}"
        style="left:${leftPct.toFixed(2)}%;top:${topPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%;height:${heightPct.toFixed(2)}%;"
        title="${escapeHtml(item.name)} (${item.widthCm}×${item.depthCm} cm · Arrastra para mover)"
      >
        <span class="placed-item-badge">${idx + 1}</span>
        <span class="placed-item-emoji">${escapeHtml(item.icon || '🍬')}</span>
        <span class="placed-item-name">${escapeHtml(item.name)}</span>
      </div>
    `;
  }).join('');

  bindBlueprintDragEvents();
  if (state.blueprintView === 'front') renderFrontElevationSvg();
}

function bindBlueprintDragEvents() {
  const canvas = document.getElementById('tableCanvas');
  if (!canvas) return;

  canvas.querySelectorAll('.placed-item').forEach((el) => {
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const id = el.dataset.itemId;
      const item = state.items.find((it) => it.id === id);
      if (!item) return;

      selectedItemId = id;
      const rect = canvas.getBoundingClientRect();
      dragState = {
        id,
        el,
        rect,
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      };
      el.classList.add('dragging');
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragState || dragState.id !== el.dataset.itemId) return;
      const dx = Math.abs(e.clientX - dragState.startX);
      const dy = Math.abs(e.clientY - dragState.startY);
      if (dx > 3 || dy > 3) dragState.moved = true;

      const item = state.items.find((it) => it.id === dragState.id);
      if (!item) return;

      const halfW = clamp((item.widthCm || 25) / 2, 8, 60);
      const halfD = clamp((item.depthCm || 20) / 2, 8, 35);
      const rawX = ((e.clientX - dragState.rect.left) / dragState.rect.width) * TABLE_WIDTH_CM;
      const rawY = ((e.clientY - dragState.rect.top) / dragState.rect.height) * TABLE_DEPTH_CM;

      item.xCm = Math.round(clamp(rawX, halfW, TABLE_WIDTH_CM - halfW));
      item.yCm = Math.round(clamp(rawY, Math.max(18, halfD), TABLE_DEPTH_CM - halfD));

      el.style.left = `${((item.xCm / TABLE_WIDTH_CM) * 100).toFixed(2)}%`;
      el.style.top = `${((item.yCm / TABLE_DEPTH_CM) * 100).toFixed(2)}%`;

      document.getElementById('dragReadout').textContent =
        `${item.name}: ${describeShortZoneX(item.xCm)} · ${describeShortZoneY(item.yCm)} (${item.xCm}×${item.yCm} cm)`;
    });

    el.addEventListener('pointerup', (e) => {
      if (!dragState || dragState.id !== el.dataset.itemId) return;
      el.classList.remove('dragging');
      const wasMoved = dragState.moved;
      const id = dragState.id;
      dragState = null;

      if (wasMoved) {
        saveState(true);
        renderElementsList();
        renderBlueprintItems();
      } else {
        selectAndOptionallyEditItem(id);
      }
    });
  });
}

function initTableCanvasClickToPlace() {
  const canvas = document.getElementById('tableCanvas');
  if (!canvas) return;
  canvas.addEventListener('click', (e) => {
    if (e.target.closest('.placed-item')) return;
    const rect = canvas.getBoundingClientRect();
    const xCm = Math.round(clamp(((e.clientX - rect.left) / rect.width) * TABLE_WIDTH_CM, 15, 205));
    const yCm = Math.round(clamp(((e.clientY - rect.top) / rect.height) * TABLE_DEPTH_CM, 22, 88));
    const { zx, zy } = zoneKeysFromCoords(xCm, yCm);
    document.getElementById('itemZoneX').value = zx;
    document.getElementById('itemZoneY').value = zy;
    document.getElementById('dragReadout').textContent =
      `Punto elegido: ${describeShortZoneX(xCm)} · ${describeShortZoneY(yCm)} (${xCm} cm)`;
    const nameInput = document.getElementById('itemName');
    if (nameInput && window.innerWidth > 768) nameInput.focus();
  });
}

function renderFrontElevationSvg() {
  const svg = document.getElementById('frontElevationSvg');
  if (!svg) return;

  // Coordenadas: mesa de 220 cm -> X desde 90 hasta 790 (700 px => 3.18 px/cm)
  const tableLeft = 90;
  const tableWidthPx = 700;
  const tableTopY = 310;
  const tableBottomY = 455;
  const cmToX = (cm) => tableLeft + (cm / TABLE_WIDTH_CM) * tableWidthPx;

  // Arco de globos centrado (cm 42 a cm 178) anclado en tableTopY
  const archLeftX = cmToX(ARCH_LEFT_CM);
  const archRightX = cmToX(ARCH_RIGHT_CM);
  const archCenterX = (archLeftX + archRightX) / 2;
  const archRx = (archRightX - archLeftX) / 2;
  const archRy = 215;

  const colors = ['#1e1d1d', '#8c1724', '#d8ae48', '#f5f0e6'];
  let balloonsSvg = '';
  const totalBalloons = 27;
  for (let i = 0; i < totalBalloons; i++) {
    const t = Math.PI * (1 - i / (totalBalloons - 1));
    const bx = archCenterX + Math.cos(t) * archRx;
    const by = tableTopY - 12 - Math.sin(t) * archRy;
    const r = 17 + (i % 3) * 3;
    const col = colors[i % colors.length];
    const stroke = col === '#f5f0e6' ? '#d4cabd' : 'rgba(0,0,0,0.22)';
    balloonsSvg += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="${col}" stroke="${stroke}" stroke-width="1.2" />`;
    if (i % 2 === 0) {
      const bx2 = archCenterX + Math.cos(t) * (archRx - 16);
      const by2 = tableTopY - 10 - Math.sin(t) * (archRy - 16);
      const col2 = colors[(i + 2) % colors.length];
      balloonsSvg += `<circle cx="${bx2.toFixed(1)}" cy="${by2.toFixed(1)}" r="${r - 4}" fill="${col2}" stroke="rgba(0,0,0,0.18)" stroke-width="1" />`;
    }
  }

  // Elementos ordenados de atrás hacia delante para profundidad natural
  const sortedItems = [...state.items].sort((a, b) => a.yCm - b.yCm);
  const heightPxMap = { bajo: 42, medio: 84, alto: 138 };

  const itemsSvg = sortedItems.map((item) => {
    const wPx = clamp((item.widthCm / TABLE_WIDTH_CM) * tableWidthPx, 52, 220);
    const isRearTall = item.heightLevel === 'alto' && item.yCm < 35;
    const hPx = (heightPxMap[item.heightLevel] || 84) + (isRearTall ? 44 : 0);
    const xPx = cmToX(item.xCm) - wPx / 2;
    const depthOffset = ((item.yCm - 50) / 50) * 10;
    const yPx = tableTopY - hPx + depthOffset;
    const fill = item.heightLevel === 'alto' ? '#fdf6e7' : item.heightLevel === 'medio' ? '#ffffff' : '#f8f2e8';
    const topBar = item.heightLevel === 'alto' ? '#7a1420' : item.heightLevel === 'medio' ? '#b88a2e' : '#6c6057';
    const shortName = item.name.length > 18 ? item.name.slice(0, 17) + '…' : item.name;
    const labelBaseY = isRearTall ? yPx + 26 : yPx + hPx / 2 - 2;

    return `
      <g>
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="${hPx}" rx="8" fill="${fill}" stroke="#3e332c" stroke-width="1.4" opacity="0.96" />
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="6" rx="3" fill="${topBar}" />
        <text x="${(xPx + wPx / 2).toFixed(1)}" y="${labelBaseY.toFixed(1)}" text-anchor="middle" font-size="20">${escapeHtml(item.icon || '🍬')}</text>
        <text x="${(xPx + wPx / 2).toFixed(1)}" y="${(labelBaseY + 18).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1815" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(shortName)}</text>
      </g>
    `;
  }).join('');

  svg.innerHTML = `
    <!-- Moldura de pared -->
    <rect x="0" y="0" width="880" height="330" fill="#efe7da" />
    <line x1="0" y1="245" x2="880" y2="245" stroke="#dfd4c2" stroke-width="4" />
    <!-- Suelo madera -->
    <rect x="0" y="330" width="880" height="150" fill="#c7b299" />

    <!-- Arco de globos anclado a la mesa -->
    ${balloonsSvg}
    <!-- Pinzas / Bases ancladas sobre la mesa (NO al suelo) -->
    <rect x="${(archLeftX - 10).toFixed(1)}" y="${tableTopY - 6}" width="20" height="8" rx="2" fill="#161413" />
    <rect x="${(archRightX - 10).toFixed(1)}" y="${tableTopY - 6}" width="20" height="8" rx="2" fill="#161413" />

    <!-- Mesa 2,20 m con mantel terciopelo rojo hasta el suelo -->
    <rect x="${tableLeft}" y="${tableTopY}" width="${tableWidthPx}" height="${tableBottomY - tableTopY}" rx="4" fill="#78121f" />
    <rect x="${tableLeft}" y="${tableTopY}" width="${tableWidthPx}" height="12" fill="#9a1d2c" />
    <!-- Caída lateral del camino dorado longitudinal -->
    <polygon points="${tableLeft},${tableTopY + 4} ${tableLeft - 8},${tableTopY + 75} ${tableLeft},${tableTopY + 78}" fill="#d8b253" />
    <polygon points="${tableLeft + tableWidthPx},${tableTopY + 4} ${tableLeft + tableWidthPx + 8},${tableTopY + 75} ${tableLeft + tableWidthPx},${tableTopY + 78}" fill="#d8b253" />
    <!-- Borde sutil del camino dorado longitudinal -->
    <rect x="${tableLeft + 4}" y="${tableTopY + 3}" width="${tableWidthPx - 8}" height="5" fill="#e6c873" opacity="0.9" />

    <!-- Elementos colocados por Tamara -->
    ${itemsSvg}

    <!-- Cotas reales -->
    <line x1="${tableLeft}" y1="468" x2="${tableLeft + tableWidthPx}" y2="468" stroke="#4a3e35" stroke-width="1.2" />
    <text x="${archCenterX}" y="464" text-anchor="middle" font-size="12" font-weight="700" fill="#3a2f28" font-family="Plus Jakarta Sans, sans-serif">Mesa real: 2,20 m · Arco centrado anclado a la mesa (~1,36 m)</text>
  `;
}

/* ==========================================================================
   Formulario: Añadir / Editar / Presets Rápidos
   ========================================================================== */

function renderIconPicker() {
  const container = document.getElementById('iconPicker');
  if (!container) return;
  container.innerHTML = ICON_OPTIONS.map((ico) => `
    <button
      type="button"
      class="icon-opt ${ico === selectedIcon ? 'active' : ''}"
      onclick="chooseIcon('${ico}')"
      aria-label="Icono ${ico}"
    >${ico}</button>
  `).join('');
}

function chooseIcon(ico) {
  selectedIcon = ico;
  renderIconPicker();
}

function renderPresetChips() {
  const container = document.getElementById('presetChips');
  if (!container) return;
  container.innerHTML = QUICK_PRESETS.map((p, idx) => `
    <button type="button" class="preset-chip" onclick="addPresetItem(${idx})">
      ${p.icon} ${escapeHtml(p.name)}
    </button>
  `).join('');
}

function syncFormCoordsFromZone() {
  const zx = document.getElementById('itemZoneX').value;
  const zy = document.getElementById('itemZoneY').value;
  const { xCm, yCm } = coordsFromZoneKeys(zx, zy);
  document.getElementById('dragReadout').textContent =
    `Zona elegida: ${describeShortZoneX(xCm)} · ${describeShortZoneY(yCm)}`;
}

function addPresetItem(index) {
  const preset = QUICK_PRESETS[index];
  if (!preset) return;
  // Ligero desplazamiento si ya existe algo muy cerca
  let x = preset.xCm;
  let y = preset.yCm;
  const collision = state.items.some((it) => Math.abs(it.xCm - x) < 12 && Math.abs(it.yCm - y) < 12);
  if (collision) {
    x = clamp(x + 14, 18, 202);
    y = clamp(y + 10, 22, 86);
  }

  const newItem = {
    id: 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999),
    name: preset.name,
    description: preset.description,
    icon: preset.icon,
    xCm: x,
    yCm: y,
    widthCm: preset.widthCm,
    depthCm: preset.depthCm,
    heightLevel: preset.heightLevel,
    qty: preset.qty,
    price: preset.price,
    link: '',
    bought: false,
    luciaVote: '',
    luciaNote: ''
  };
  state.items.push(newItem);
  selectedItemId = newItem.id;
  saveState(true);
  renderAll();
  showToast(`${newItem.icon} Añadido «${newItem.name}». Puedes arrastrarlo en el plano.`);
}

function handleSaveElement(event) {
  event.preventDefault();
  const name = document.getElementById('itemName').value.trim();
  if (!name) return;

  const description = document.getElementById('itemDesc').value.trim();
  const zx = document.getElementById('itemZoneX').value;
  const zy = document.getElementById('itemZoneY').value;
  const heightLevel = document.getElementById('itemHeight').value;
  const widthCm = clamp(Number(document.getElementById('itemWidthCm').value) || 30, 10, 140);
  const depthCm = clamp(Number(document.getElementById('itemDepthCm').value) || 25, 10, 80);
  const qty = Math.max(1, parseInt(document.getElementById('itemQty').value, 10) || 1);
  const rawPrice = document.getElementById('itemPrice').value;
  const price = rawPrice === '' ? 0 : Math.max(0, parseFloat(rawPrice) || 0);
  const link = document.getElementById('itemLink').value.trim();

  if (editingItemId) {
    const existing = state.items.find((it) => it.id === editingItemId);
    if (existing) {
      const oldZone = zoneKeysFromCoords(existing.xCm, existing.yCm);
      if (oldZone.zx !== zx || oldZone.zy !== zy) {
        const coords = coordsFromZoneKeys(zx, zy);
        existing.xCm = coords.xCm;
        existing.yCm = coords.yCm;
      }
      existing.name = name;
      existing.description = description;
      existing.icon = selectedIcon;
      existing.heightLevel = heightLevel;
      existing.widthCm = widthCm;
      existing.depthCm = depthCm;
      existing.qty = qty;
      existing.price = price;
      existing.link = link;
    }
    showToast(`Cambios guardados en «${name}»`);
    cancelEditItem(false);
  } else {
    const coords = coordsFromZoneKeys(zx, zy);
    // Evitar solape exacto si añaden varios en la misma zona
    const nearCount = state.items.filter((it) => Math.abs(it.xCm - coords.xCm) < 14 && Math.abs(it.yCm - coords.yCm) < 12).length;
    const xCm = clamp(coords.xCm + (nearCount % 2 === 0 ? 1 : -1) * nearCount * 10, 18, 202);
    const yCm = clamp(coords.yCm + (nearCount > 0 ? 6 : 0), 22, 86);

    const newItem = {
      id: 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      name,
      description,
      icon: selectedIcon,
      xCm,
      yCm,
      widthCm,
      depthCm,
      heightLevel,
      qty,
      price,
      link,
      bought: false,
      luciaVote: '',
      luciaNote: ''
    };
    state.items.push(newItem);
    selectedItemId = newItem.id;
    resetElementForm();
    showToast(`${newItem.icon} «${newItem.name}» colocado en la mesa`);
  }

  saveState(true);
  renderAll();
}

function resetElementForm() {
  document.getElementById('itemName').value = '';
  document.getElementById('itemDesc').value = '';
  document.getElementById('itemHeight').value = 'medio';
  document.getElementById('itemWidthCm').value = 30;
  document.getElementById('itemDepthCm').value = 25;
  document.getElementById('itemQty').value = 1;
  document.getElementById('itemPrice').value = '';
  document.getElementById('itemLink').value = '';
}

function selectAndOptionallyEditItem(id) {
  selectedItemId = id;
  if (state.activeRole === 'Tamara') {
    startEditItem(id);
  } else {
    renderBlueprintItems();
    renderElementsList();
    const card = document.getElementById(`el-card-${id}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function startEditItem(id) {
  const item = state.items.find((it) => it.id === id);
  if (!item) return;
  editingItemId = id;
  selectedItemId = id;
  selectedIcon = item.icon || ICON_OPTIONS[0];
  renderIconPicker();

  const { zx, zy } = zoneKeysFromCoords(item.xCm, item.yCm);
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemDesc').value = item.description || '';
  document.getElementById('itemZoneX').value = zx;
  document.getElementById('itemZoneY').value = zy;
  document.getElementById('itemHeight').value = item.heightLevel || 'medio';
  document.getElementById('itemWidthCm').value = item.widthCm || 30;
  document.getElementById('itemDepthCm').value = item.depthCm || 25;
  document.getElementById('itemQty').value = item.qty || 1;
  document.getElementById('itemPrice').value = item.price ? item.price : '';
  document.getElementById('itemLink').value = item.link || '';

  document.getElementById('composerTitle').textContent = 'Editar elemento';
  document.getElementById('btnSubmitElement').textContent = 'Guardar cambios';
  document.getElementById('btnCancelEdit').classList.remove('hidden');

  renderBlueprintItems();
  renderElementsList();

  if (window.innerWidth <= 960) {
    document.getElementById('composerPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function cancelEditItem(rerender = true) {
  editingItemId = null;
  document.getElementById('composerTitle').textContent = 'Añadir elemento';
  document.getElementById('btnSubmitElement').textContent = '+ Colocar en la mesa';
  document.getElementById('btnCancelEdit').classList.add('hidden');
  resetElementForm();
  if (rerender) {
    renderBlueprintItems();
    renderElementsList();
  }
}

function duplicateItem(id) {
  const src = state.items.find((it) => it.id === id);
  if (!src) return;
  const copy = JSON.parse(JSON.stringify(src));
  copy.id = 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999);
  // Espejar si está a un lado para lograr simetría rápida
  const mirroredX = TABLE_WIDTH_CM - src.xCm;
  copy.xCm = Math.abs(mirroredX - src.xCm) > 20 ? mirroredX : clamp(src.xCm + 22, 18, 202);
  state.items.push(copy);
  selectedItemId = copy.id;
  saveState(true);
  renderAll();
  showToast(`Duplicado «${copy.name}» al otro lado de la mesa`);
}

function deleteItem(id) {
  const item = state.items.find((it) => it.id === id);
  if (!item) return;
  state.items = state.items.filter((it) => it.id !== id);
  if (editingItemId === id) cancelEditItem(false);
  if (selectedItemId === id) selectedItemId = null;
  saveState(true);
  renderAll();
  showToast(`Quitado «${item.name}»`);
}

function clearAllElements() {
  if (!state.items.length) return;
  if (!confirm('¿Quitar todos los elementos de la mesa y dejarla vacía de nuevo?')) return;
  state.items = [];
  selectedItemId = null;
  cancelEditItem(false);
  saveState(true);
  renderAll();
  showToast('Mesa vaciada. Lista para empezar de nuevo.');
}

function voteElement(id, vote) {
  const item = state.items.find((it) => it.id === id);
  if (!item) return;
  item.luciaVote = item.luciaVote === vote ? '' : vote;
  saveState(true);
  renderElementsList();
  renderFeedbackTab();
}

/* ==========================================================================
   Renderizado de Lista de Elementos, Compras y Opinión de Lucía
   ========================================================================== */

function renderElementsList() {
  const list = document.getElementById('elementsList');
  const countInline = document.getElementById('itemsCountInline');
  const clearBtn = document.getElementById('btnClearItems');
  if (!list) return;

  countInline.textContent = String(state.items.length);
  clearBtn.classList.toggle('hidden', state.items.length === 0);

  if (state.items.length === 0) {
    list.innerHTML = `
      <div style="padding:1.25rem;border:1px dashed var(--border-strong);border-radius:12px;text-align:center;color:var(--ink-secondary);font-size:0.86rem;">
        Todavía no has añadido ningún elemento extra sobre la mesa base.<br>
        Usa el formulario de la derecha o toca cualquiera de las <strong>ideas rápidas</strong> para empezar.
      </div>
    `;
    return;
  }

  list.innerHTML = state.items.map((item, idx) => {
    const selectedClass = item.id === selectedItemId ? 'selected' : '';
    const loveActive = item.luciaVote === 'love' ? 'active-love' : '';
    const changeActive = item.luciaVote === 'change' ? 'active-change' : '';
    const priceTag = item.price ? `<span class="meta-tag">${formatEuro(item.price)}</span>` : '';

    return `
      <div id="el-card-${item.id}" class="element-card ${selectedClass}">
        <div class="element-num">
          <span class="element-num-index">${idx + 1}</span>
          <span>${escapeHtml(item.icon || '🍬')}</span>
        </div>

        <div>
          <div class="element-card-title">${escapeHtml(item.name)}</div>
          ${item.description ? `<div class="element-card-desc">${escapeHtml(item.description)}</div>` : ''}
          <div class="element-card-meta">
            <span class="meta-tag">${describeShortZoneX(item.xCm)}</span>
            <span class="meta-tag">${describeShortZoneY(item.yCm)}</span>
            <span class="meta-tag">${describeShortHeight(item.heightLevel)} · ${item.widthCm}×${item.depthCm} cm</span>
            ${item.qty > 1 ? `<span class="meta-tag">×${item.qty} uds</span>` : ''}
            ${priceTag}
          </div>

          <div class="vote-bar">
            <button type="button" class="vote-btn ${loveActive}" onclick="voteElement('${item.id}', 'love')">
              😍 Me encanta
            </button>
            <button type="button" class="vote-btn ${changeActive}" onclick="voteElement('${item.id}', 'change')">
              🤔 Cambiaría algo
            </button>
          </div>
        </div>

        <div class="element-card-actions">
          <button type="button" class="btn btn-ghost btn-sm" onclick="startEditItem('${item.id}')" title="Editar elemento">✏️</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="duplicateItem('${item.id}')" title="Duplicar en espejo al otro lado">⧉</button>
          <button type="button" class="btn btn-danger-ghost" onclick="deleteItem('${item.id}')" title="Quitar de la mesa">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderShoppingTab() {
  const baseList = document.getElementById('baseShoppingList');
  const extraList = document.getElementById('extraShoppingList');
  if (!baseList || !extraList) return;

  baseList.innerHTML = BASE_ITEMS.map((b) => {
    const owned = Boolean(state.baseOwned[b.id]);
    const amazonUrl = `https://www.amazon.es/s?k=${encodeURIComponent(b.search)}`;
    return `
      <div class="shop-row ${owned ? 'bought' : ''}">
        <label class="shop-row-left">
          <input type="checkbox" class="shop-check" ${owned ? 'checked' : ''} onchange="toggleBaseOwned('${b.id}', this.checked)" />
          <div>
            <div class="shop-name">${b.icon} ${escapeHtml(b.name)}</div>
            <div class="shop-detail">${escapeHtml(b.detail)}</div>
          </div>
        </label>
        <div class="shop-row-right">
          <span style="font-size:0.78rem;color:var(--ink-muted);font-weight:600;">${owned ? 'Preparado' : 'Base'}</span>
          <a href="${amazonUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Buscar ↗</a>
        </div>
      </div>
    `;
  }).join('');

  if (state.items.length === 0) {
    extraList.innerHTML = `
      <div style="padding:1.25rem;border:1px dashed var(--border-strong);border-radius:12px;text-align:center;color:var(--ink-secondary);font-size:0.86rem;">
        Aún no hay elementos extra. En cuanto Tamara añada elementos en la pestaña <strong>Diseñar Mesa</strong>, aparecerán aquí automáticamente.
      </div>
    `;
  } else {
    extraList.innerHTML = state.items.map((item) => {
      const bought = Boolean(item.bought);
      const url = item.link || `https://www.amazon.es/s?k=${encodeURIComponent(item.name + ' comunion decoracion')}`;
      return `
        <div class="shop-row ${bought ? 'bought' : ''}">
          <label class="shop-row-left">
            <input type="checkbox" class="shop-check" ${bought ? 'checked' : ''} onchange="toggleExtraBought('${item.id}', this.checked)" />
            <div>
              <div class="shop-name">${escapeHtml(item.icon || '🍬')} ${escapeHtml(item.name)} ${item.qty > 1 ? `(×${item.qty})` : ''}</div>
              <div class="shop-detail">${escapeHtml(item.description || `${describeShortZoneX(item.xCm)} · ${describeShortZoneY(item.yCm)}`)}</div>
            </div>
          </label>
          <div class="shop-row-right">
            <span class="shop-price">${item.price ? formatEuro(item.price) : '—'}</span>
            <a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${item.link ? 'Ver enlace ↗' : 'Amazon ↗'}</a>
          </div>
        </div>
      `;
    }).join('');
  }

  updateTopCounters();
}

function toggleBaseOwned(id, checked) {
  state.baseOwned[id] = checked;
  saveState(true);
  renderShoppingTab();
}

function toggleExtraBought(id, checked) {
  const item = state.items.find((it) => it.id === id);
  if (!item) return;
  item.bought = checked;
  saveState(true);
  renderShoppingTab();
}

function handleAddNote(event) {
  event.preventDefault();
  const input = document.getElementById('noteInput');
  const text = input.value.trim();
  if (!text) return;

  state.notes.unshift({
    id: 'note_' + Date.now(),
    author: state.activeRole || 'Tamara',
    text,
    time: new Date().toLocaleString('es-ES', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
  });
  input.value = '';
  saveState(true);
  renderFeedbackTab();
  updateTopCounters();
  showToast('Nota guardada y sincronizada');
}

function deleteNote(id) {
  state.notes = state.notes.filter((n) => n.id !== id);
  saveState(true);
  renderFeedbackTab();
  updateTopCounters();
}

function renderFeedbackTab() {
  const notesList = document.getElementById('notesList');
  const summaryList = document.getElementById('luciaSummaryList');
  if (!notesList || !summaryList) return;

  if (state.notes.length === 0) {
    notesList.innerHTML = `<div style="color:var(--ink-muted);font-size:0.85rem;padding:0.6rem 0;">Aún no hay notas escritas. ¡Lucía puede pedir aquí cualquier detalle!</div>`;
  } else {
    notesList.innerHTML = state.notes.map((n) => `
      <div class="note-item">
        <div class="note-header">
          <span class="note-author ${n.author === 'Lucía' ? 'lucia' : ''}">${n.author === 'Lucía' ? '🧙🏼‍♀️ Lucía' : '👩🏽‍🪄 Tamara'}</span>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span>${escapeHtml(n.time)}</span>
            <button type="button" class="btn btn-danger-ghost" style="padding:2px 6px;" onclick="deleteNote('${n.id}')">✕</button>
          </div>
        </div>
        <div style="font-size:0.88rem;color:var(--ink);">${escapeHtml(n.text)}</div>
      </div>
    `).join('');
  }

  const lovedRenders = state.renderMeta.filter((r) => !r.isBase && r.luciaLove);
  const votedItems = state.items.filter((it) => it.luciaVote);

  let html = '';
  if (lovedRenders.length) {
    html += lovedRenders.map((r) => `
      <div class="note-item" style="border-color:rgba(166,124,35,0.4);background:var(--gold-soft);">
        <strong>😍 Foto favorita: ${escapeHtml(r.label)}</strong>
        <div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(r.subtitle || '')}</div>
      </div>
    `).join('');
  }
  if (votedItems.length) {
    html += votedItems.map((it) => `
      <div class="note-item">
        <div style="display:flex;justify-content:space-between;gap:0.5rem;">
          <strong>${escapeHtml(it.icon)} ${escapeHtml(it.name)}</strong>
          <span style="font-size:0.78rem;font-weight:700;color:${it.luciaVote === 'love' ? 'var(--sage)' : 'var(--amber)'};">
            ${it.luciaVote === 'love' ? '😍 Le encanta' : '🤔 Cambiaría algo'}
          </span>
        </div>
      </div>
    `).join('');
  }
  if (!html) {
    html = `<div style="color:var(--ink-muted);font-size:0.85rem;">Todavía no hay votos. Cuando Lucía marque 😍 en alguna foto o elemento aparecerá aquí.</div>`;
  }
  summaryList.innerHTML = html;
}

function updateTopCounters() {
  const totalBudget = state.items.reduce((acc, it) => acc + (Number(it.price) || 0), 0);
  const baseDone = BASE_ITEMS.filter((b) => state.baseOwned[b.id]).length;
  const extraDone = state.items.filter((it) => it.bought).length;
  const totalShop = BASE_ITEMS.length + state.items.length;

  document.getElementById('tabCountItems').textContent = String(state.items.length);
  document.getElementById('tabCountBudget').textContent = `${Math.round(totalBudget)} €`;
  document.getElementById('tabCountNotes').textContent = String(state.notes.length);

  const mItems = document.getElementById('shopMetricTotalItems');
  const mReady = document.getElementById('shopMetricReady');
  const mBudget = document.getElementById('shopMetricBudget');
  if (mItems) mItems.textContent = String(state.items.length);
  if (mReady) mReady.textContent = `${baseDone + extraDone} / ${totalShop}`;
  if (mBudget) mBudget.textContent = formatEuro(totalBudget);
}

/* ==========================================================================
   ASISTENTE GEMINI GRATIS (OPCIÓN 2 — 3 PASOS + PROMPT MAESTRO)
   ========================================================================== */

function openGeminiStudio() {
  const modal = document.getElementById('geminiStudioModal');
  const latestOpt = document.getElementById('optLatestRender');
  const baseSelect = document.getElementById('geminiBaseSource');

  const customRenders = state.renderMeta.filter((r) => !r.isBase);
  if (latestOpt) {
    latestOpt.disabled = customRenders.length === 0;
    if (customRenders.length > 0) {
      const last = customRenders[customRenders.length - 1];
      latestOpt.textContent = `Última foto creada (${last.label}) — para ir sumando cambios`;
    } else {
      baseSelect.value = 'base';
    }
  }

  // Mostrar botón de compartir nativo en móviles compatibles
  const shareBtn = document.getElementById('btnNativeShareBase');
  if (shareBtn) {
    shareBtn.classList.toggle('hidden', !(navigator.share && navigator.canShare));
  }

  // Cargar API Key opcional si existe
  const apiInput = document.getElementById('apiKeyInput');
  if (apiInput) {
    apiInput.value = localStorage.getItem(API_KEY_STORAGE) || '';
  }

  refreshGeminiPrompt();
  modal.classList.remove('hidden');
}

function closeGeminiStudio() {
  document.getElementById('geminiStudioModal').classList.add('hidden');
}

function getSelectedStartingImageInfo() {
  const sourceVal = document.getElementById('geminiBaseSource')?.value || 'base';
  const customRenders = state.renderMeta.filter((r) => !r.isBase);
  if (sourceVal === 'latest' && customRenders.length > 0) {
    const latest = customRenders[customRenders.length - 1];
    return {
      isBase: false,
      id: latest.id,
      url: getRenderSrc(latest.id),
      filename: `mesa-comunion-lucia-${latest.id}.jpg`
    };
  }
  return {
    isBase: true,
    id: 'base',
    url: BASE_IMAGE_PATH,
    filename: 'mesa-base-220x100-comunion-lucia.jpg'
  };
}

function buildGeminiMasterPrompt() {
  const startInfo = getSelectedStartingImageInfo();
  const mood = document.getElementById('geminiStyleMood')?.value || 'natural';

  const moodLine = {
    natural: 'Mantén exactamente la misma iluminación cálida y natural de salón elegante de la fotografía adjunta.',
    hogwarts: 'Añade una iluminación cálida y acogedora con reflejos dorados suaves y toque elegante estilo Hogwarts, manteniendo el salón real de la foto.',
    bright: 'Mantén la escena muy luminosa, nítida y festiva de celebración de Primera Comunión de día.'
  }[mood];

  if (state.items.length === 0) {
    return (
      `Edita la fotografía adjunta de nuestra mesa base de comunión (2,20 m de ancho × 1,00 m de fondo, mantel de terciopelo rojo hasta el suelo, camino de mesa longitudinal de tela dorada y arco de globos negro, rojo, dorado y blanco perla anclado directamente a la mesa y centrado sin llegar a las puntas).\n\n` +
      `[Añade primero 1 o más elementos en el plano de la web para que aquí aparezca automáticamente la lista exacta con la posición de cada pieza.]`
    );
  }

  // Ordenar de atrás hacia delante y de izquierda a derecha para máxima claridad espacial
  const sorted = [...state.items].sort((a, b) => {
    const rowDiff = Math.round(a.yCm / 30) - Math.round(b.yCm / 30);
    if (rowDiff !== 0) return rowDiff;
    return a.xCm - b.xCm;
  });

  const listLines = sorted.map((it, idx) => {
    const posX = describeHorizontalZone(it.xCm);
    const posY = describeDepthZone(it.yCm);
    const hDesc = describeHeight(it.heightLevel);
    const qtyStr = it.qty > 1 ? ` (cantidad: ${it.qty} unidades)` : '';
    const detailStr = it.description ? ` Detalle: ${it.description}.` : '';
    return `${idx + 1}. ${it.name}${qtyStr} — Colocado ${posX}, ${posY}, con ${hDesc} (tamaño aprox. ${it.widthCm} cm de ancho).${detailStr}`;
  }).join('\n');

  const opening = startInfo.isBase
    ? `Edita la fotografía adjunta de esta mesa de comunión añadiendo elementos encima de la mesa. ES FUNDAMENTAL conservar exactamente la misma mesa rectangular de 2,20 × 1,00 metros, el mismo mantel de terciopelo rojo, el mismo camino de mesa longitudinal de tela dorada, el mismo arco de globos negro, rojo, dorado y blanco perla anclado a la mesa centrado (sin tocar el suelo y sin llegar a las puntas de la mesa) y el mismo encuadre frontal del salón.`
    : `Edita la fotografía adjunta manteniendo intactos la mesa base (2,20 × 1,00 m, mantel de terciopelo rojo, camino dorado longitudinal, arco de globos anclado centrado) y el salón, actualizando los elementos colocados sobre la mesa para que coincidan exactamente con esta distribución completa:`;

  return (
    `${opening}\n\n` +
    `ELEMENTOS A COLOCAR SOBRE LA MESA (respetando sus proporciones reales sobre una mesa de 2,20 m de largo × 1,00 m de fondo):\n` +
    `${listLines}\n\n` +
    `REGLAS DE FOTORREALISMO:\n` +
    `- ${moodLine}\n` +
    `- Fotografía real de evento tomada con cámara réflex profesional, vista frontal ligeramente elevada mostrando la mesa entera de punta a punta.\n` +
    `- Todos los objetos deben apoyar con peso real sobre el terciopelo rojo o el camino dorado, con sombras suaves naturales y reflejos coherentes.\n` +
    `- Si hay carteles o letreros, escribe el texto nítido y bien escrito en español sin faltas.\n` +
    `- No cambies el tamaño ni la posición del arco de globos anclado a la mesa.`
  );
}

function refreshGeminiPrompt() {
  const box = document.getElementById('geminiPromptBox');
  if (box) box.value = buildGeminiMasterPrompt();
}

async function downloadSelectedStartingPhoto() {
  const info = getSelectedStartingImageInfo();
  await downloadImageUrl(info.url, info.filename);
  showToast('⬇️ Foto descargada. Ahora sube esta foto en Gemini (botón +).');
}

async function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (_) {}
  ta.remove();
  return ok;
}

async function copyPromptOnly() {
  const promptText = document.getElementById('geminiPromptBox')?.value || buildGeminiMasterPrompt();
  await copyTextSafe(promptText);
  showToast('📋 Instrucciones copiadas. Pégalas en Gemini junto a la foto base.');
}

async function copyPromptAndOpenGemini() {
  const promptText = document.getElementById('geminiPromptBox')?.value || buildGeminiMasterPrompt();
  await copyTextSafe(promptText);
  showToast('✅ Texto copiado. En Gemini pulsa +, adjunta la foto del Paso 1 y pega.', 5000);
  window.open('https://gemini.google.com/app', '_blank', 'noopener');
}

async function nativeSharePhotoAndPrompt() {
  const info = getSelectedStartingImageInfo();
  const promptText = document.getElementById('geminiPromptBox')?.value || buildGeminiMasterPrompt();
  try {
    await copyTextSafe(promptText);
    const resp = await fetch(info.url);
    const blob = await resp.blob();
    const file = new File([blob], info.filename, { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: 'Mesa Comunión de Lucía',
        text: promptText
      });
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }
  await downloadSelectedStartingPhoto();
}

function copyStructuredSummaryForAssistant() {
  const summary = buildGeminiMasterPrompt();
  copyTextSafe(summary);
  showToast('📋 Lista copiada. Pégala en el chat con tu asistente para generar la foto oficial.');
}

/* ==========================================================================
   Modo Avanzado Opcional: API Key Gemini Imagen (1 clic si se configura)
   ========================================================================== */

function saveApiKeyFromModal() {
  const val = (document.getElementById('apiKeyInput')?.value || '').trim();
  localStorage.setItem(API_KEY_STORAGE, val);
  showToast(val ? '🔑 Clave guardada solo en este dispositivo' : 'Clave eliminada');
}

async function urlToBase64Jpeg(url) {
  const resp = await fetch(url);
  const blob = await resp.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64 = dataUrl.split(',')[1] || '';
      const mimeType = blob.type || 'image/jpeg';
      resolve({ base64, mimeType });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function generateImageViaPaidApi() {
  const apiKey = (document.getElementById('apiKeyInput')?.value || localStorage.getItem(API_KEY_STORAGE) || '').trim();
  if (!apiKey) {
    showToast('Pega primero tu API Key de Google AI Studio o usa los 3 pasos gratuitos de arriba.');
    return;
  }
  localStorage.setItem(API_KEY_STORAGE, apiKey);

  const btn = document.getElementById('btnGenerateViaApi');
  const origText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '⏳ Generando foto...';

  try {
    const info = getSelectedStartingImageInfo();
    const { base64, mimeType } = await urlToBase64Jpeg(info.url);
    const promptText = document.getElementById('geminiPromptBox')?.value || buildGeminiMasterPrompt();

    const modelsToTry = ['gemini-3.1-flash-lite-image', 'gemini-2.5-flash-image'];
    let generatedDataUrl = null;
    let lastErrorMsg = '';

    for (const model of modelsToTry) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              role: 'user',
              parts: [
                { inlineData: { mimeType, data: base64 } },
                { text: promptText }
              ]
            }],
            generationConfig: {
              responseModalities: ['TEXT', 'IMAGE']
            }
          })
        }
      );

      const data = await resp.json();
      if (!resp.ok) {
        lastErrorMsg = data?.error?.message || `HTTP ${resp.status}`;
        continue;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData && p.inlineData.data);
      if (imgPart) {
        const outMime = imgPart.inlineData.mimeType || 'image/jpeg';
        generatedDataUrl = `data:${outMime};base64,${imgPart.inlineData.data}`;
        break;
      }
    }

    if (!generatedDataUrl) {
      throw new Error(lastErrorMsg || 'La API no devolvió imagen. Comprueba que tu cuenta tenga facturación activa.');
    }

    await saveNewRealisticRender(generatedDataUrl, 'API Gemini');
    closeGeminiStudio();
  } catch (err) {
    console.error(err);
    showToast(`No se pudo generar vía API: ${err.message}`, 5200);
  } finally {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

/* ==========================================================================
   Drag & Drop de foto en Paso 3 + Copia de seguridad JSON
   ========================================================================== */

function initDropzone() {
  const zone = document.getElementById('modalUploadDropzone');
  if (!zone) return;
  ['dragenter', 'dragover'].forEach((evt) => {
    zone.addEventListener(evt, (e) => {
      e.preventDefault();
      zone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((evt) => {
    zone.addEventListener(evt, (e) => {
      e.preventDefault();
      zone.classList.remove('dragover');
    });
  });
  zone.addEventListener('drop', async (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      showToast('Optimizando foto realista...');
      const dataUrl = await compressImageFile(file);
      await saveNewRealisticRender(dataUrl, 'Gemini Gratis');
      closeGeminiStudio();
    } catch (_) {
      showToast('No se pudo cargar la imagen arrastrada.');
    }
  });
}

function exportStateBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mesa-comunion-lucia-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  showToast('💾 Copia de seguridad descargada');
}

/* ==========================================================================
   Arranque completo
   ========================================================================== */

function renderAll() {
  renderHeaderRole();
  renderStageAndGallery();
  renderBlueprintItems();
  renderElementsList();
  updateTopCounters();
  if (state.activeTab === 'shopping') renderShoppingTab();
  if (state.activeTab === 'feedback') renderFeedbackTab();
}

async function bootstrapApp() {
  initStaticArchBalloons();
  renderIconPicker();
  renderPresetChips();
  initCompareSlider();
  initTableCanvasClickToPlace();
  initDropzone();

  // Cargar fotos guardadas en IndexedDB + recreaciones oficiales publicadas
  const storedPhotos = await PhotoStore.getAll();
  const officialPhotos = Object.fromEntries(OFFICIAL_RENDERS.map((r) => [r.id, r.src]));
  renderPhotosMap = Object.assign({ base: BASE_IMAGE_PATH }, officialPhotos, storedPhotos);

  // Limpiar metadatos huérfanos si se borró la caché del navegador
  state.renderMeta = ensureBaseRenderMeta(
    state.renderMeta.filter((m) => m.isBase || m.isOfficial || Boolean(renderPhotosMap[m.id]))
  );

  // Si hay una nueva recreación oficial publicada, mostrarla automáticamente al abrir
  const latestOfficial = OFFICIAL_RENDERS[OFFICIAL_RENDERS.length - 1];
  if (latestOfficial && state.lastSeenOfficialRenderId !== latestOfficial.id) {
    state.activeRenderId = latestOfficial.id;
    state.lastSeenOfficialRenderId = latestOfficial.id;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  if (!state.renderMeta.some((m) => m.id === state.activeRenderId)) {
    state.activeRenderId = latestOfficial ? latestOfficial.id : 'base';
  }

  renderAll();
  pullCloudHistory(true);
  initCloudStream();
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
