/* ==========================================================================
   Estudio Visual · Mesa Comunión de Lucía (2,20 × 1,00 m)
   Lógica de plano a escala real, galería de recreaciones, asistente Gemini
   gratis (3 pasos) y sincronización en vivo entre Tamara y Lucía.
   ========================================================================== */

const TABLE_WIDTH_CM = 220;
const TABLE_DEPTH_CM = 100;
const FLOOR_SIDE_CM = 65;
const FLOOR_FRONT_CM = 62;
const STAGE_WIDTH_CM = FLOOR_SIDE_CM + TABLE_WIDTH_CM + FLOOR_SIDE_CM; // 350 cm
const STAGE_DEPTH_CM = TABLE_DEPTH_CM + FLOOR_FRONT_CM;                // 162 cm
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
    createdAt: '12/12 · v4',
    itemCount: 12,
    isOfficial: true
  },
  {
    id: 'official_v5',
    src: 'assets/mesa-recreacion-v5.jpg',
    label: 'Recreación 5 (Andén 9 ¾)',
    subtitle: '+ Fondo de ladrillos Andén 9 ¾ colgado del arco y 4 relojes de arena de Hogwarts',
    createdAt: '13/12 · v5',
    itemCount: 13,
    isOfficial: true
  },
  {
    id: 'official_v6',
    src: 'assets/mesa-recreacion-v6.jpg',
    label: 'Recreación 6 (16 elem. + Suelo)',
    subtitle: '+ Candelabros dorados, caballete «Comunión de Lucía» y paquetes Correo Búho con Sombrero',
    createdAt: '13/12 · v6',
    itemCount: 16,
    isOfficial: true
  },
  {
    id: 'official_v7',
    src: 'assets/mesa-recreacion-v7.jpg',
    label: 'Recreación 7 (17 elem.)',
    subtitle: '+ Cesta de mimbre con eucalipto, helechos y peluche de Mandrágora en suelo izq.',
    createdAt: '14/12 · v7',
    itemCount: 17,
    isOfficial: true
  },
  {
    id: 'official_v8',
    src: 'assets/mesa-recreacion-v8.jpg',
    label: 'Recreación 8 (Suelo der.)',
    subtitle: 'Cesta de Mandrágora movida al suelo derecho junto a paquetes Correo Búho y caballete',
    createdAt: '14/12 · v8',
    itemCount: 17,
    isOfficial: true
  },
  {
    id: 'official_v9',
    src: 'assets/mesa-recreacion-v9.jpg',
    label: 'Recreación 9 (Columna der.)',
    subtitle: 'Caballete detrás, cajas Correo Búho en medio y cesta de Mandrágora delante · Mantel libre',
    createdAt: '14/12 · v9',
    itemCount: 17,
    isOfficial: true
  },
  {
    id: 'official_v10',
    src: 'assets/mesa-recreacion-v10.jpg',
    label: 'Recreación 10 (19 elem.)',
    subtitle: '+ Cajas de madera en suelo izq. con palomitas (pegatinas anime HP), patatas y gusanitos',
    createdAt: '16/12 · v10',
    itemCount: 19,
    isOfficial: true
  },
  {
    id: 'official_v11',
    src: 'assets/mesa-recreacion-v11.jpg',
    label: 'Recreación 11 (Banderas grandes)',
    subtitle: '+ 5 banderas grandes de Harry Potter rectas en el frontal',
    createdAt: '16/12 · v11',
    itemCount: 19,
    isOfficial: true
  },
  {
    id: 'official_v12',
    src: 'assets/mesa-recreacion-v12.jpg',
    label: 'Recreación 12 (Guirnalda curva)',
    subtitle: '5 banderas de Harry Potter más pequeñas colgadas en cuerda curva de punta a punta',
    createdAt: '16/12 · Oficial',
    itemCount: 19,
    isOfficial: true
  }
];

const STORAGE_KEY = 'mesa_comunion_lucia_estudio_v3';
const API_KEY_STORAGE = 'hp_comunion_lucia_gemini_api_key';
const NTFY_TOPIC = 'mesa_comunion_lucia_estudio_v3_10p2BGynhsPss';
const NTFY_URL = `https://ntfy.sh/${NTFY_TOPIC}`;

const ICON_OPTIONS = [
  '🍬', '🧁', '🍫', '🧪', '🕯️', '🪧', '🎁', '💐', '🦉', '⚡', '🌵', '🎀', '📚', '👑', '🎈', '🍰', '🧳', '🧹', '🏮', '🪴'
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
  },
  {
    id: 'base-anden934',
    icon: '🧱',
    name: 'Fondo de ladrillos con logo Andén 9 ¾ colgado del arco',
    detail: 'Tela o vinilo estilo película colgando del interior del arco centrado',
    search: 'fondo ladrillos anden 9 3/4 harry potter decoracion fiesta'
  },
  {
    id: 'base-banderas',
    icon: '🚩',
    name: '5 banderas de Harry Potter en guirnalda curva (frontal)',
    detail: 'Tamaño compacto en cuerda curva de punta a punta: Gryffindor, Hufflepuff, Hogwarts, Ravenclaw y Slytherin',
    search: 'guirnalda 5 banderas harry potter hogwarts gryffindor hufflepuff ravenclaw slytherin'
  }
];

const QUICK_PRESETS = [
  {
    name: 'Baúl y maletas vintage (Suelo izq.)',
    description: 'Pila de 2 maletas vintage de cuero marrón y baúl escolar de Hogwarts con pegatinas de viaje y bufanda granate asomando, apoyados en el suelo junto al lado izquierdo de la mesa',
    icon: '🧳',
    surface: 'floor-left',
    xCm: 34, yCm: 92, widthCm: 48, depthCm: 38, heightLevel: 'medio', qty: 1, price: 0
  },
  {
    name: 'Escoba Nimbus / Carro equipaje (Suelo der.)',
    description: 'Escoba mágica estilo Nimbus 2000 apoyada junto al lado derecho de la mesa sobre el suelo con un cartel o jaula decorativa',
    icon: '🧹',
    surface: 'floor-right',
    xCm: 32, yCm: 88, widthCm: 42, depthCm: 36, heightLevel: 'alto', qty: 1, price: 0
  },
  {
    name: 'Cartel de pie «Andén 9 ¾» (Suelo delante)',
    description: 'Letrero decorativo o atril bajo apoyado en el suelo justo delante del centro de la mesa con estética de Hogwarts y Comunión de Lucía',
    icon: '🪧',
    surface: 'floor-front',
    xCm: 110, yCm: 28, widthCm: 50, depthCm: 28, heightLevel: 'bajo', qty: 1, price: 10
  },
  {
    name: 'Faroles dorados con velas (Suelo delante)',
    description: 'Pareja de faroles metálicos grandes en negro/dorado con velas LED cálidas apoyados en el suelo delante de la mesa',
    icon: '🏮',
    surface: 'floor-front',
    xCm: 50, yCm: 28, widthCm: 34, depthCm: 30, heightLevel: 'medio', qty: 2, price: 16
  },
  {
    name: 'Cartel «Comunión de Lucía»',
    description: 'Letrero elegante en dorado y negro o pergamino con tipografía bonita que ponga «Comunión de Lucía» elevado en el centro bajo el arco',
    icon: '🪧',
    surface: 'table',
    xCm: 110, yCm: 25, widthCm: 48, depthCm: 15, heightLevel: 'alto', qty: 1, price: 8
  },
  {
    name: 'Torre de Snitches (Ferrero Rocher)',
    description: 'Soporte escalonado de 3 alturas con bombones dorados Ferrero Rocher decorados con pequeñas alas doradas',
    icon: '🍫',
    surface: 'table',
    xCm: 110, yCm: 58, widthCm: 42, depthCm: 30, heightLevel: 'alto', qty: 1, price: 14
  },
  {
    name: 'Tarros de cristal con chuches embolsadas',
    description: '3 tarros boticarios de cristal transparente con tapa dorada llenos de chucherías en bolsitas individuales en tonos rojos, dorados y blancos',
    icon: '🍬',
    surface: 'table',
    xCm: 66, yCm: 52, widthCm: 34, depthCm: 26, heightLevel: 'medio', qty: 3, price: 12
  },
  {
    name: 'Candelabros dorados con velas',
    description: 'Pareja de candelabros altos dorados con velas blancas cálidas colocados junto a los pies del arco de globos',
    icon: '🕯️',
    surface: 'table',
    xCm: 56, yCm: 28, widthCm: 18, depthCm: 18, heightLevel: 'alto', qty: 2, price: 12
  },
  {
    name: 'Jaulas negras con mini cactus (recuerdos)',
    description: 'Grupo de pequeñas jaulas decorativas negras con mini cactus naturales dentro como detalle para los invitados',
    icon: '🌵',
    surface: 'table',
    xCm: 196, yCm: 60, widthCm: 32, depthCm: 32, heightLevel: 'medio', qty: 15, price: 22
  },
  {
    name: 'Bandeja de cupcakes / galletas decoradas',
    description: 'Bandeja dorada elevada con cupcakes de crema blanca, perlas comestibles doradas y toppers festivos',
    icon: '🧁',
    surface: 'table',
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
  updatedTs: 1797422820037,
  lastAuthor: 'Tamara',
  activeRole: 'Tamara',
  activeTab: 'designer',
  blueprintView: 'top',
  baseOwned: {
    'base-mantel': false,
    'base-camino': false,
    'base-arco': true,
    'base-anden934': false,
    'base-banderas': false
  },
  items: [
    {
      id: 'item_1797106735681_321',
      name: 'Cajitas de Ranas de Chocolate',
      description: 'Pequeñas cajas pentagonales burdeos y oro apiladas en el borde delantero listas para coger',
      icon: '🎁',
      surface: 'table',
      xCm: 199, yCm: 77, widthCm: 30, depthCm: 20, heightLevel: 'bajo', qty: 15, price: 9,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797106789814_545',
      name: 'Botellitas / Cantimploras de pociones',
      description: 'Fila de botellitas transparentes con bebidas de colores (dorado, rojo, azul) y etiquetas estilo botica mágica en la parte delantera',
      icon: '🧪',
      surface: 'table',
      xCm: 22, yCm: 41, widthCm: 44, depthCm: 18, heightLevel: 'bajo', qty: 12, price: 15,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797106811745_260',
      name: 'Búho blanco (Hedwig) sobre libros antiguos',
      description: 'Pila de libros vintage oscuros con un búho blanco decorativo posado encima y detalles dorados',
      icon: '🦉',
      surface: 'table',
      xCm: 76, yCm: 46, widthCm: 30, depthCm: 26, heightLevel: 'medio', qty: 1, price: 10,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107194075_137',
      name: 'Caldero pociones',
      description: 'Negro con humo blanco. Sobre una caja de madera.',
      icon: '🧪',
      surface: 'table',
      xCm: 21, yCm: 18, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107349400_590',
      name: 'Expositor con cajas de grajeas de todos los sabores',
      description: 'Expositor negro en modo escalera de tres pisos con cajas de grajeas de todos los sabores ( unas 20)',
      icon: '🍬',
      surface: 'table',
      xCm: 198, yCm: 26, widthCm: 30, depthCm: 20, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797107501707_814',
      name: 'Expositor con cando canes y palitos de pica pica',
      description: 'Tarro de plástico transparente de dos alturas. Con candy canes en el primer piso y palitos de pica pica en el centro. Tiene un logo de honeydukes',
      icon: '🧁',
      surface: 'table',
      xCm: 199, yCm: 54, widthCm: 25, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797110753666_571',
      name: 'Calderos pequeños',
      description: '12 calderos pequeños con gominolas en forma de gusanos de colores dentro ( en bolsas transparentes cada 3 o 4 gusanos)',
      icon: '🧪',
      surface: 'table',
      xCm: 19, yCm: 53, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797110844600_894',
      name: 'Monstruoso libro de los monstruos',
      description: '',
      icon: '📚',
      surface: 'table',
      xCm: 22, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: true, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797111003662_288',
      name: 'Brochetas de chuches',
      description: 'Brochetas de chuches de los colores de las casas de howarts (rojo, amarillo, verde y azul). Las brochetas estarán pinchadas en una caja de cartón alargada negra',
      icon: '🍬',
      surface: 'table',
      xCm: 152, yCm: 26, widthCm: 40, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797111179890_982',
      name: 'Cesta con sniches',
      description: 'Cesta de mimbre alargada y bajita con Ferrero rochers con alas de cartulina imitando la snich dorada ( unos 20)',
      icon: '🍫',
      surface: 'table',
      xCm: 152, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797112065341_572',
      name: 'Cofre de gringotts',
      description: 'Cofre medio abierto de madera con monedas de chocolate. Monedas dentro del cofre y saliendo de el.',
      icon: '🍫',
      surface: 'table',
      xCm: 68, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797112474687_361',
      name: 'Donetes mandragora',
      description: 'Donetes de chocolate negro embolsado individualmente. Cada uno pinchado con una mandrágora de cartulina con palillo. Ponlos en una bandeja de mimbre alargada.',
      icon: '🍰',
      surface: 'table',
      xCm: 110, yCm: 79, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797173446891_990',
      name: 'Relojes de arena de las casas de howarts',
      description: 'Cuatro relojes de arena con estructura negra y arenas de los colores de las casas (azul, amarillo, rojo y verde). Con el escudo de cada casa encima',
      icon: '👑',
      surface: 'table',
      xCm: 103, yCm: 25, widthCm: 45, depthCm: 25, heightLevel: 'alto', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797175473730_817',
      name: 'Candelabros dorados con velas',
      description: 'Pareja de candelabros altos dorados con velas blancas cálidas colocados junto a los pies del arco de globos',
      icon: '🕯️',
      surface: 'table',
      xCm: 56, yCm: 28, widthCm: 18, depthCm: 18, heightLevel: 'alto', qty: 2, price: 12,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797175636642_535',
      name: 'Caballete de pintura con cuadro',
      description: 'Caballete madera clara. En el cuadro que ponga " comunión de Lucía " y una imagen de harry potter versión dibujo animado.',
      icon: '🪧',
      surface: 'floor-right',
      xCm: 36, yCm: 53, widthCm: 30, depthCm: 25, heightLevel: 'alto', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797175774089_624',
      name: 'Cajas de mensajería',
      description: 'Un par de paquetes grandes envueltos como la mensajería de búhos de harry potter. Sobre los paquetes una bufanda de griffindor cayendo en cascada y sobre ella el sombrero seleccionador.',
      icon: '🎁',
      surface: 'floor-right',
      xCm: 37, yCm: 87, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: true, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797254848868_55',
      name: 'Cesta con mandragora',
      description: 'Cesta de mimbre llena de plantas ( eucalipto helechos..) y en medio encima de las plantas un peluche de mandragora',
      icon: '🪴',
      surface: 'floor-right',
      xCm: 35, yCm: 121, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797422674740_232',
      name: 'Cajas madera',
      description: 'Caja de madera con bolsitas transparentes llenas de palomitas y con una pegatina de harry potter cada una en formato anime.',
      icon: '🎁',
      surface: 'floor-left',
      xCm: 44, yCm: 132, widthCm: 30, depthCm: 25, heightLevel: 'medio', qty: 1, price: 0,
      link: '', bought: false, luciaVote: '', luciaNote: ''
    },
    {
      id: 'item_1797422820037_322',
      name: 'Cajas madera ×2',
      description: 'Caja de madera del reves y encima otra caja de madera de lado, como si fuera un expositor con bolsitas transparentes llenas de patatas y gusanitos.',
      icon: '🎁',
      surface: 'floor-left',
      xCm: 44, yCm: 82, widthCm: 30, depthCm: 25, heightLevel: 'alto', qty: 1, price: 0,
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
let formSurface = 'table';
let itemsFilter = 'all';
let compareEnabled = false;
let comparePct = 50;
let dragState = null;
let blueprintLocked = true;
let lastMoveUndo = null;
let cloudPushTimer = null;
let liveEventSource = null;
let lastPushedSig = '';
let toastTimer = null;

function normalizeSurface(s) {
  if (s === 'floor-left' || s === 'floor-right' || s === 'floor-front') return s;
  return 'table';
}

function normalizeItem(raw) {
  return {
    id: raw.id || ('item_' + Date.now() + '_' + Math.floor(Math.random() * 999)),
    name: raw.name || '',
    description: raw.description || '',
    icon: raw.icon || '🍬',
    surface: normalizeSurface(raw.surface),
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

function isFloorSurface(surface) {
  return surface === 'floor-left' || surface === 'floor-right' || surface === 'floor-front';
}

function describeSurfaceBadge(surface) {
  if (surface === 'floor-left') return '🪵 Suelo izq.';
  if (surface === 'floor-right') return '🪵 Suelo der.';
  if (surface === 'floor-front') return '🪵 Suelo delante';
  return '🟥 Mesa';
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

function describeItemLocationShort(item) {
  const s = normalizeSurface(item.surface);
  if (s === 'table') {
    return `${describeShortZoneX(item.xCm)} · ${describeShortZoneY(item.yCm)}`;
  }
  if (s === 'floor-front') {
    const posH = item.xCm < 75 ? 'izquierda' : item.xCm > 145 ? 'derecha' : 'centro';
    const posD = item.yCm < 30 ? 'pegado al mantel' : 'un poco adelantado';
    return `Suelo delante (${posH}, ${posD})`;
  }
  const sideLabel = s === 'floor-left' ? 'Suelo izq.' : 'Suelo der.';
  const posD = item.yCm < 45 ? 'atrás junto a pared' : item.yCm < 105 ? 'junto al lateral de la mesa' : 'esquina delantera';
  return `${sideLabel} (${posD})`;
}

function describeItemLocationPrompt(item) {
  const s = normalizeSurface(item.surface);
  if (s === 'table') {
    return `${describeHorizontalZone(item.xCm)}, ${describeDepthZone(item.yCm)}`;
  }
  if (s === 'floor-front') {
    const posH = item.xCm < 75
      ? 'en el lado izquierdo frente a la mesa'
      : item.xCm > 145
        ? 'en el lado derecho frente a la mesa'
        : 'en el centro justo delante de la mesa';
    const posD = item.yCm < 30 ? 'pegado a la caída del mantel de terciopelo rojo' : 'ligeramente adelantado sobre el suelo de madera';
    return `apoyado EN EL SUELO DELANTE DE LA MESA, ${posH}, ${posD}`;
  }
  const sideText = s === 'floor-left'
    ? 'apoyado EN EL SUELO AL LADO IZQUIERDO DE LA MESA'
    : 'apoyado EN EL SUELO AL LADO DERECHO DE LA MESA';
  const depthText = item.yCm < 45
    ? 'en la zona trasera cerca de la pared'
    : item.yCm < 105
      ? 'junto al costado de la mesa'
      : 'en la esquina delantera lateral';
  return `${sideText}, ${depthText}`;
}

function describeHeight(h, surface = 'table') {
  if (isFloorSurface(surface)) {
    if (h === 'alto') return 'altura grande/alta (destacando desde el suelo hasta casi la altura de la mesa o más)';
    if (h === 'bajo') return 'altura baja apoyado sobre el suelo';
    return 'altura media apoyado sobre el suelo';
  }
  if (h === 'alto') return 'altura elevada (torre/soporte alto protagonista)';
  if (h === 'bajo') return 'al ras de la mesa (perfil bajo)';
  return 'altura media (con elevador o tarro mediano)';
}

function describeShortHeight(h) {
  if (h === 'alto') return 'Alto';
  if (h === 'bajo') return 'Bajo';
  return 'Medio';
}

function itemToStageCoords(item) {
  const s = normalizeSurface(item.surface);
  if (s === 'floor-left') {
    return {
      sx: clamp(item.xCm, 10, FLOOR_SIDE_CM - 8),
      sy: clamp(item.yCm, 14, STAGE_DEPTH_CM - 14)
    };
  }
  if (s === 'floor-right') {
    return {
      sx: FLOOR_SIDE_CM + TABLE_WIDTH_CM + clamp(item.xCm, 8, FLOOR_SIDE_CM - 10),
      sy: clamp(item.yCm, 14, STAGE_DEPTH_CM - 14)
    };
  }
  if (s === 'floor-front') {
    return {
      sx: FLOOR_SIDE_CM + clamp(item.xCm, 14, TABLE_WIDTH_CM - 14),
      sy: TABLE_DEPTH_CM + clamp(item.yCm, 10, FLOOR_FRONT_CM - 10)
    };
  }
  return {
    sx: FLOOR_SIDE_CM + clamp(item.xCm, 10, TABLE_WIDTH_CM - 10),
    sy: clamp(item.yCm, 16, TABLE_DEPTH_CM - 10)
  };
}

function stageCoordsToSurfaceAndLocal(sx, sy, item) {
  const halfW = clamp((item?.widthCm || 30) / 2, 8, 55);
  const halfD = clamp((item?.depthCm || 25) / 2, 8, 32);

  if (sx < FLOOR_SIDE_CM) {
    return {
      surface: 'floor-left',
      xCm: Math.round(clamp(sx, 10, FLOOR_SIDE_CM - 10)),
      yCm: Math.round(clamp(sy, 14, STAGE_DEPTH_CM - 14))
    };
  }
  if (sx > FLOOR_SIDE_CM + TABLE_WIDTH_CM) {
    return {
      surface: 'floor-right',
      xCm: Math.round(clamp(sx - (FLOOR_SIDE_CM + TABLE_WIDTH_CM), 10, FLOOR_SIDE_CM - 10)),
      yCm: Math.round(clamp(sy, 14, STAGE_DEPTH_CM - 14))
    };
  }
  if (sy > TABLE_DEPTH_CM) {
    return {
      surface: 'floor-front',
      xCm: Math.round(clamp(sx - FLOOR_SIDE_CM, Math.min(halfW, 30), TABLE_WIDTH_CM - Math.min(halfW, 30))),
      yCm: Math.round(clamp(sy - TABLE_DEPTH_CM, 12, FLOOR_FRONT_CM - 12))
    };
  }
  return {
    surface: 'table',
    xCm: Math.round(clamp(sx - FLOOR_SIDE_CM, Math.min(halfW, 30), TABLE_WIDTH_CM - Math.min(halfW, 30))),
    yCm: Math.round(clamp(sy, Math.max(18, Math.min(halfD, 25)), TABLE_DEPTH_CM - Math.min(halfD, 22)))
  };
}

function zoneKeysFromCoords(xCm, yCm, surface = 'table') {
  const s = normalizeSurface(surface);
  if (s === 'floor-front') {
    const zx = xCm < 75 ? 'front-left' : xCm > 145 ? 'front-right' : 'front-center';
    const zy = yCm < 30 ? 'near' : 'far';
    return { zx, zy };
  }
  if (s === 'floor-left' || s === 'floor-right') {
    const zx = s === 'floor-left'
      ? (xCm > 34 ? 'inner' : 'outer')
      : (xCm < 32 ? 'inner' : 'outer');
    const zy = yCm < 45 ? 'side-back' : yCm < 105 ? 'side-mid' : 'side-front';
    return { zx, zy };
  }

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

function coordsFromZoneKeys(zx, zy, surface = 'table') {
  const s = normalizeSurface(surface);
  if (s === 'floor-front') {
    const xMap = { 'front-left': 45, 'front-center': 110, 'front-right': 175 };
    const yMap = { 'near': 22, 'far': 44 };
    return { xCm: xMap[zx] ?? 110, yCm: yMap[zy] ?? 26 };
  }
  if (s === 'floor-left' || s === 'floor-right') {
    const xInner = s === 'floor-left' ? 44 : 20;
    const xOuter = s === 'floor-left' ? 22 : 44;
    const yMap = { 'side-back': 30, 'side-mid': 82, 'side-front': 132 };
    return { xCm: zx === 'outer' ? xOuter : xInner, yCm: yMap[zy] ?? 82 };
  }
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
  const surf = normalizeSurface(it.surface);
  const out = {
    i: it.id,
    n: it.name,
    ic: it.icon || '🍬',
    x: it.xCm,
    y: it.yCm,
    w: it.widthCm,
    dp: it.depthCm,
    h: it.heightLevel || 'medio'
  };
  if (surf !== 'table') out.s = surf;
  if (it.description) out.d = it.description;
  if (it.qty && it.qty !== 1) out.q = it.qty;
  if (it.price) out.p = it.price;
  if (it.link) out.l = it.link;
  if (it.bought) out.b = 1;
  if (it.luciaVote) out.lv = it.luciaVote;
  if (it.luciaNote) out.ln = it.luciaNote;
  return out;
}

function expandCloudItem(raw) {
  if (!raw || typeof raw !== 'object') return normalizeItem({});
  if ('name' in raw || 'xCm' in raw) return normalizeItem(raw);
  return normalizeItem({
    id: raw.i,
    name: raw.n,
    description: raw.d || '',
    icon: raw.ic || '🍬',
    surface: raw.s || 'table',
    xCm: raw.x,
    yCm: raw.y,
    widthCm: raw.w,
    depthCm: raw.dp,
    heightLevel: raw.h || 'medio',
    qty: raw.q ?? 1,
    price: raw.p ?? 0,
    link: raw.l || '',
    bought: Boolean(raw.b),
    luciaVote: raw.lv || '',
    luciaNote: raw.ln || ''
  });
}

function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deflateStringToBase64(str) {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const writer = cs.writable.getWriter();
    writer.write(new TextEncoder().encode(str));
    writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return bytesToBase64(new Uint8Array(buf));
  } catch (_) {
    return null;
  }
}

async function inflateBase64ToString(b64) {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(base64ToBytes(b64));
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new TextDecoder().decode(buf);
  } catch (_) {
    return null;
  }
}

function buildCloudPayload() {
  return {
    v: 4,
    ts: state.updatedTs || Date.now(),
    by: state.activeRole || 'Tamara',
    bo: state.baseOwned,
    it: state.items.map(compactItemForCloud),
    nt: state.notes.slice(-40)
  };
}

async function encodeCloudPayloadForWire() {
  const payload = buildCloudPayload();
  const plainStr = JSON.stringify(payload);
  // Si supera 3.400 bytes, comprimir en deflate-raw para permanecer siempre inline (<4 KB en ntfy)
  if (plainStr.length > 3400) {
    const b64 = await deflateStringToBase64(plainStr);
    if (b64) {
      const wrapped = JSON.stringify({ v: 4, z: 1, ts: payload.ts, by: payload.by, b64 });
      if (wrapped.length < plainStr.length) return wrapped;
    }
  }
  return plainStr;
}

async function decodeCloudPayload(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.v === 4 && raw.z === 1 && raw.b64) {
    const inflated = await inflateBase64ToString(raw.b64);
    if (!inflated) return null;
    raw = JSON.parse(inflated);
  }
  if (raw.v === 4) {
    return {
      v: 4,
      ts: Number(raw.ts || 0),
      by: raw.by || 'Tamara',
      baseOwned: raw.bo || {},
      items: Array.isArray(raw.it) ? raw.it.map(expandCloudItem) : [],
      notes: Array.isArray(raw.nt) ? raw.nt : []
    };
  }
  if (raw.v === 3) {
    return {
      v: 3,
      ts: Number(raw.ts || 0),
      by: raw.by || 'Tamara',
      baseOwned: raw.baseOwned || {},
      items: Array.isArray(raw.items) ? raw.items.map(normalizeItem) : [],
      notes: Array.isArray(raw.notes) ? raw.notes : []
    };
  }
  return null;
}

function mergeIncomingCloud(cloud) {
  if (!cloud || (cloud.v !== 3 && cloud.v !== 4)) return false;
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

async function pushCloudNow(silent = true) {
  try {
    setSyncBadge('syncing', 'Guardando...');
    const bodyStr = await encodeCloudPayloadForWire();
    lastPushedSig = bodyStr;
    await fetch(NTFY_URL, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyStr
    });
    setSyncBadge('ok', 'En vivo');
    if (!silent) showToast(`☁️ Guardado en la nube (${state.items.length} elementos)`);
    return true;
  } catch (_) {
    setSyncBadge('offline', 'Guardado local');
    return false;
  }
}

function scheduleCloudPush() {
  setSyncBadge('syncing', 'Guardando...');
  if (cloudPushTimer) clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(() => {
    pushCloudNow(true);
  }, 450);
}

async function extractCloudPayloadFromNtfyEvent(evt) {
  if (!evt || evt.event !== 'message') return null;
  let raw = null;
  if (evt.attachment && evt.attachment.url) {
    const attRes = await fetch(evt.attachment.url, { cache: 'no-store' });
    if (!attRes.ok) return null;
    raw = await attRes.json();
  } else if (evt.message && evt.message.trim().startsWith('{')) {
    raw = JSON.parse(evt.message);
  }
  return raw ? await decodeCloudPayload(raw) : null;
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
      let latestCloudTs = 0;
      for (const evt of events) {
        try {
          const parsed = await extractCloudPayloadFromNtfyEvent(evt);
          if (parsed && parsed.ts) {
            latestCloudTs = parsed.ts;
            if (mergeIncomingCloud(parsed)) changed = true;
            break;
          }
        } catch (_) {}
      }

      // Auto-recuperación: si este móvil tiene cambios más recientes que lo disponible en la nube
      // (por ejemplo tras caducar un adjunto antiguo), los reenvía automáticamente en formato comprimido inline
      const localTs = Number(state.updatedTs || 0);
      if (!changed && localTs > latestCloudTs && state.items.length > 0 && localTs > Number(DEFAULT_STATE.updatedTs || 0)) {
        await pushCloudNow(silent);
        return;
      }

      if (changed) {
        renderAll();
        if (!silent) showToast(`Sincronizado con lo último de ${state.lastAuthor}`);
      } else if (!silent) {
        await pushCloudNow(false);
        return;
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
  if (role === 'Lucía') setBlueprintLocked(true, true);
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

async function compressImageFile(file, maxWidth = 2048, quality = 0.94) {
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
  const safeName = meta.isBase ? 'mesa-base-220x100-HD.jpg' : `mesa-comunion-lucia-${meta.id}-HD.jpg`;
  await downloadImageUrl(getRenderSrc(meta.id), safeName);
  showToast('⬇️ Imagen original HD descargada sin compresión');
}

async function shareActiveStageImageHD() {
  const meta = getActiveRenderMeta();
  const src = getRenderSrc(meta.id);
  const safeName = meta.isBase ? 'mesa-base-comunion-lucia-HD.jpg' : `mesa-comunion-lucia-${meta.id}-HD.jpg`;
  const btn = document.getElementById('btnShareImageHD');
  const prevLabel = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ Preparando HD...';
  }

  try {
    const resp = await fetch(src, { cache: 'no-store' });
    const blob = await resp.blob();
    const mimeType = blob.type || 'image/jpeg';
    const file = new File([blob], safeName, { type: mimeType });

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: `Mesa Comunión de Lucía · ${meta.label}`,
        text: `✨ Así va quedando la Mesa de Comunión de Lucía (${meta.label}) en calidad original HD`
      });
      showToast('✅ Imagen HD lista para compartir');
      return;
    }

    // Fallback en ordenador o navegadores sin Web Share de archivos: abrir modal HD
    openShareHdModal(meta, src, blob.size);
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    openShareHdModal(meta, src, 0);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = prevLabel || '📤 Compartir imagen HD';
    }
  }
}

function openShareHdModal(meta, src, byteSize = 0) {
  const modal = document.getElementById('shareHdModal');
  const img = document.getElementById('shareHdPreviewImg');
  const metaText = document.getElementById('shareHdMetaText');
  const urlBtn = document.getElementById('btnCopyHdDirectUrl');
  if (!modal || !img) return;

  img.src = src;
  const kbText = byteSize ? ` · ${Math.round(byteSize / 1024)} KB` : '';
  metaText.textContent = `${meta.label} · Calidad original sin compresión${kbText}`;
  img.onload = () => {
    if (img.naturalWidth && img.naturalHeight) {
      metaText.textContent = `${meta.label} · ${img.naturalWidth} × ${img.naturalHeight} px (HD original${kbText})`;
    }
  };

  if (urlBtn) {
    urlBtn.classList.toggle('hidden', src.startsWith('data:'));
  }
  modal.classList.remove('hidden');
}

function closeShareHdModal() {
  const modal = document.getElementById('shareHdModal');
  if (modal) modal.classList.add('hidden');
}

async function copyActiveStageImageToClipboard() {
  const meta = getActiveRenderMeta();
  const src = getRenderSrc(meta.id);
  try {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      throw new Error('ClipboardItem no soportado');
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = src;
    });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext('2d').drawImage(img, 0, 0);
    const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
    showToast('📋 ¡Imagen HD copiada sin pérdida! Ya puedes pegarla (Ctrl+V) en WhatsApp Web.', 4500);
  } catch (_) {
    await downloadActiveStageImage();
    showToast('Tu navegador no permite copiar imágenes al portapapeles; se ha descargado el archivo HD original.', 4500);
  }
}

async function copyActiveStageDirectUrl() {
  const meta = getActiveRenderMeta();
  const src = getRenderSrc(meta.id);
  if (src.startsWith('data:')) {
    showToast('Esta imagen es local de este dispositivo; usa «Descargar original HD».');
    return;
  }
  const absUrl = new URL(src, window.location.href).href;
  await copyTextSafe(absUrl);
  showToast('🔗 Enlace directo a la imagen HD copiado al portapapeles');
}

function shareCurrentProgressWhatsApp() {
  const itemsText = state.items.length
    ? state.items.map((it, i) => `${i + 1}. ${it.icon} ${it.name} (${describeItemLocationShort(it)})`).join('\n')
    : 'Todavía solo tenemos la mesa base de 2,20 × 1,00 m vacía.';
  const text = `✨ Así llevamos la Mesa de Comunión de Lucía (2,20 × 1,00 m · terciopelo rojo + camino dorado + arco con fondo Andén 9 ¾):\n\n${itemsText}\n\nMírala aquí: ${window.location.href}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}

/* ==========================================================================
   Plano Interactivo a Escala Real (Mesa 220×100 cm + Suelo Izq./Delante/Der.)
   ========================================================================== */

function initStaticArchBalloons() {
  const container = document.getElementById('topArchBalloons');
  if (!container) return;
  const pattern = [
    { cls: 'b-pearl', size: 10 },
    { cls: 'b-red', size: 12 },
    { cls: 'b-black', size: 11 },
    { cls: 'b-gold', size: 12 },
    { cls: 'b-red', size: 10 },
    { cls: 'b-pearl', size: 12 },
    { cls: 'b-black', size: 12 },
    { cls: 'b-gold', size: 11 },
    { cls: 'b-red', size: 12 },
    { cls: 'b-pearl', size: 10 },
    { cls: 'b-gold', size: 12 },
    { cls: 'b-black', size: 11 },
    { cls: 'b-red', size: 11 },
    { cls: 'b-pearl', size: 12 },
    { cls: 'b-gold', size: 11 },
    { cls: 'b-black', size: 10 },
    { cls: 'b-red', size: 12 },
    { cls: 'b-pearl', size: 10 }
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
    const { sx, sy } = itemToStageCoords(item);
    const leftPct = (sx / STAGE_WIDTH_CM) * 100;
    const topPct = (sy / STAGE_DEPTH_CM) * 100;
    const widthPct = clamp((item.widthCm / STAGE_WIDTH_CM) * 100, 7.5, 34);
    const heightPct = clamp((item.depthCm / STAGE_DEPTH_CM) * 100, 12, 34);
    const selectedClass = item.id === selectedItemId ? 'selected' : '';
    const floorClass = isFloorSurface(item.surface) ? 'on-floor' : '';
    const heightClass = `h-${item.heightLevel || 'medio'}`;

    return `
      <div
        class="placed-item ${selectedClass} ${floorClass} ${heightClass}"
        data-item-id="${item.id}"
        style="left:${leftPct.toFixed(2)}%;top:${topPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%;height:${heightPct.toFixed(2)}%;"
        title="${escapeHtml(item.name)} · ${escapeHtml(describeItemLocationShort(item))} (${item.widthCm}×${item.depthCm} cm · Arrastra para mover)"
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

function applyBlueprintLockUI() {
  const bar = document.getElementById('blueprintLockBar');
  const badge = document.getElementById('blueprintLockBadge');
  const hint = document.getElementById('blueprintLockHint');
  const btnToggle = document.getElementById('btnToggleMapLock');
  const btnUndo = document.getElementById('btnUndoMove');
  const canvas = document.getElementById('tableCanvas');

  if (bar) {
    bar.classList.toggle('is-locked', blueprintLocked);
    bar.classList.toggle('is-unlocked', !blueprintLocked);
  }
  if (canvas) {
    canvas.classList.toggle('is-locked', blueprintLocked);
    canvas.classList.toggle('is-unlocked', !blueprintLocked);
  }
  if (badge) {
    badge.textContent = blueprintLocked ? '🔒 Plano bloqueado' : '✋ Modo mover activo';
  }
  if (hint) {
    hint.textContent = blueprintLocked
      ? 'Seguro al bajar con el dedo'
      : 'Arrastra las piezas y vuelve a bloquear al terminar';
  }
  if (btnToggle) {
    btnToggle.textContent = blueprintLocked ? '🔓 Mover objetos' : '🔒 Bloquear plano';
    btnToggle.classList.toggle('btn-gold', blueprintLocked);
    btnToggle.classList.toggle('btn-primary', !blueprintLocked);
  }
  if (btnUndo) {
    btnUndo.classList.toggle('hidden', !lastMoveUndo);
    if (lastMoveUndo) {
      btnUndo.title = `Deshacer último movimiento de «${lastMoveUndo.name}»`;
    }
  }
}

function setBlueprintLocked(locked, silent = false) {
  blueprintLocked = Boolean(locked);
  if (blueprintLocked && dragState) {
    dragState.el.classList.remove('dragging');
    dragState = null;
  }
  applyBlueprintLockUI();
  if (!silent) {
    showToast(
      blueprintLocked
        ? '🔒 Plano bloqueado: ya puedes bajar por la web sin mover nada'
        : '✋ Plano desbloqueado: ya puedes arrastrar objetos (y deshacer si te equivocas)'
    );
  }
}

function toggleBlueprintLock() {
  setBlueprintLocked(!blueprintLocked, false);
}

function undoLastBlueprintMove() {
  if (!lastMoveUndo) return;
  const target = state.items.find((it) => it.id === lastMoveUndo.id);
  const undoName = lastMoveUndo.name;
  if (target) {
    target.surface = lastMoveUndo.surface;
    target.xCm = lastMoveUndo.xCm;
    target.yCm = lastMoveUndo.yCm;
    lastMoveUndo = null;
    applyBlueprintLockUI();
    saveState(true);
    renderElementsList();
    renderBlueprintItems();
    const readout = document.getElementById('dragReadout');
    if (readout) {
      readout.textContent = `↩️ ${target.name}: devuelto a ${describeItemLocationShort(target)}`;
    }
    showToast(`↩️ «${undoName}» devuelto a su sitio anterior`);
  } else {
    lastMoveUndo = null;
    applyBlueprintLockUI();
  }
}

function bindBlueprintDragEvents() {
  const canvas = document.getElementById('tableCanvas');
  if (!canvas) return;

  const DRAG_THRESHOLD_PX = 8;

  canvas.querySelectorAll('.placed-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (!blueprintLocked) return;
      e.stopPropagation();
      const id = el.dataset.itemId;
      const item = state.items.find((it) => it.id === id);
      if (!item) return;

      selectedItemId = id;
      canvas.querySelectorAll('.placed-item.selected').forEach((n) => n.classList.remove('selected'));
      el.classList.add('selected');
      const readout = document.getElementById('dragReadout');
      if (readout) {
        readout.textContent = `🔒 ${item.name} (${describeItemLocationShort(item)}) · Pulsa «Mover objetos» para moverlo`;
      }
    });

    el.addEventListener('pointerdown', (e) => {
      // Mientras el plano esté bloqueado no interceptamos pointerdown para no frenar el scroll táctil
      if (blueprintLocked) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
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
        startPos: {
          surface: item.surface || 'table',
          xCm: item.xCm,
          yCm: item.yCm
        },
        moved: false
      };
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    el.addEventListener('pointermove', (e) => {
      if (blueprintLocked || !dragState || dragState.id !== el.dataset.itemId) return;
      const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
      if (!dragState.moved) {
        if (dist < DRAG_THRESHOLD_PX) return;
        dragState.moved = true;
        el.classList.add('dragging');
      }

      const item = state.items.find((it) => it.id === dragState.id);
      if (!item) return;

      const rawSx = clamp(((e.clientX - dragState.rect.left) / dragState.rect.width) * STAGE_WIDTH_CM, 8, STAGE_WIDTH_CM - 8);
      const rawSy = clamp(((e.clientY - dragState.rect.top) / dragState.rect.height) * STAGE_DEPTH_CM, 12, STAGE_DEPTH_CM - 10);

      const mapped = stageCoordsToSurfaceAndLocal(rawSx, rawSy, item);
      item.surface = mapped.surface;
      item.xCm = mapped.xCm;
      item.yCm = mapped.yCm;

      const { sx, sy } = itemToStageCoords(item);
      el.style.left = `${((sx / STAGE_WIDTH_CM) * 100).toFixed(2)}%`;
      el.style.top = `${((sy / STAGE_DEPTH_CM) * 100).toFixed(2)}%`;
      el.classList.toggle('on-floor', isFloorSurface(item.surface));

      document.getElementById('dragReadout').textContent =
        `${item.name}: ${describeItemLocationShort(item)}`;
    });

    el.addEventListener('pointercancel', () => {
      if (!dragState || dragState.id !== el.dataset.itemId) return;
      const item = state.items.find((it) => it.id === dragState.id);
      if (item && dragState.moved && dragState.startPos) {
        item.surface = dragState.startPos.surface;
        item.xCm = dragState.startPos.xCm;
        item.yCm = dragState.startPos.yCm;
        const { sx, sy } = itemToStageCoords(item);
        el.style.left = `${((sx / STAGE_WIDTH_CM) * 100).toFixed(2)}%`;
        el.style.top = `${((sy / STAGE_DEPTH_CM) * 100).toFixed(2)}%`;
        el.classList.toggle('on-floor', isFloorSurface(item.surface));
      }
      el.classList.remove('dragging');
      dragState = null;
    });

    el.addEventListener('pointerup', () => {
      if (!dragState || dragState.id !== el.dataset.itemId) return;
      el.classList.remove('dragging');
      const wasMoved = dragState.moved;
      const id = dragState.id;
      const startPos = dragState.startPos;
      dragState = null;

      if (wasMoved) {
        const item = state.items.find((it) => it.id === id);
        if (item && startPos) {
          lastMoveUndo = {
            id: item.id,
            name: item.name,
            surface: startPos.surface,
            xCm: startPos.xCm,
            yCm: startPos.yCm
          };
          applyBlueprintLockUI();
        }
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
    const rawSx = clamp(((e.clientX - rect.left) / rect.width) * STAGE_WIDTH_CM, 8, STAGE_WIDTH_CM - 8);
    const rawSy = clamp(((e.clientY - rect.top) / rect.height) * STAGE_DEPTH_CM, 14, STAGE_DEPTH_CM - 12);
    const mapped = stageCoordsToSurfaceAndLocal(rawSx, rawSy);

    setFormSurface(mapped.surface, false);
    const { zx, zy } = zoneKeysFromCoords(mapped.xCm, mapped.yCm, mapped.surface);
    document.getElementById('itemZoneX').value = zx;
    document.getElementById('itemZoneY').value = zy;

    document.getElementById('dragReadout').textContent =
      `Punto elegido: ${describeItemLocationShort(mapped)}`;
    const nameInput = document.getElementById('itemName');
    if (nameInput && window.innerWidth > 768) nameInput.focus();
  });
}

function renderFrontElevationSvg() {
  const svg = document.getElementById('frontElevationSvg');
  if (!svg) return;

  // Mesa de 220 cm centrada: X desde 140 hasta 740 (600 px) dejando 140 px de suelo a cada lado
  const tableLeft = 140;
  const tableWidthPx = 600;
  const tableTopY = 305;
  const floorBaseY = 452;
  const cmToTableX = (cm) => tableLeft + (cm / TABLE_WIDTH_CM) * tableWidthPx;

  // Arco de globos centrado (cm 42 a cm 178) anclado en tableTopY
  const archLeftX = cmToTableX(ARCH_LEFT_CM);
  const archRightX = cmToTableX(ARCH_RIGHT_CM);
  const archCenterX = (archLeftX + archRightX) / 2;
  const archRx = (archRightX - archLeftX) / 2;
  const archRy = 205;

  const colors = ['#1e1d1d', '#8c1724', '#d8ae48', '#f5f0e6'];
  let balloonsSvg = '';
  const totalBalloons = 27;
  for (let i = 0; i < totalBalloons; i++) {
    const t = Math.PI * (1 - i / (totalBalloons - 1));
    const bx = archCenterX + Math.cos(t) * archRx;
    const by = tableTopY - 12 - Math.sin(t) * archRy;
    const r = 15 + (i % 3) * 2.5;
    const col = colors[i % colors.length];
    const stroke = col === '#f5f0e6' ? '#d4cabd' : 'rgba(0,0,0,0.22)';
    balloonsSvg += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="${col}" stroke="${stroke}" stroke-width="1.2" />`;
    if (i % 2 === 0) {
      const bx2 = archCenterX + Math.cos(t) * (archRx - 14);
      const by2 = tableTopY - 10 - Math.sin(t) * (archRy - 14);
      const col2 = colors[(i + 2) % colors.length];
      balloonsSvg += `<circle cx="${bx2.toFixed(1)}" cy="${by2.toFixed(1)}" r="${r - 3.5}" fill="${col2}" stroke="rgba(0,0,0,0.18)" stroke-width="1" />`;
    }
  }

  // Elementos sobre la mesa
  const tableItems = state.items.filter((it) => normalizeSurface(it.surface) === 'table').sort((a, b) => a.yCm - b.yCm);
  const heightPxMap = { bajo: 40, medio: 78, alto: 124 };

  const tableItemsSvg = tableItems.map((item) => {
    const wPx = clamp((item.widthCm / TABLE_WIDTH_CM) * tableWidthPx, 48, 200);
    const isRearTall = item.heightLevel === 'alto' && item.yCm < 35;
    const hPx = (heightPxMap[item.heightLevel] || 78) + (isRearTall ? 36 : 0);
    const xPx = cmToTableX(item.xCm) - wPx / 2;
    const depthOffset = ((item.yCm - 50) / 50) * 8;
    const yPx = tableTopY - hPx + depthOffset;
    const fill = item.heightLevel === 'alto' ? '#fdf6e7' : item.heightLevel === 'medio' ? '#ffffff' : '#f8f2e8';
    const topBar = item.heightLevel === 'alto' ? '#7a1420' : item.heightLevel === 'medio' ? '#b88a2e' : '#6c6057';
    const shortName = item.name.length > 15 ? item.name.slice(0, 14) + '…' : item.name;
    const labelBaseY = isRearTall ? yPx + 24 : yPx + hPx / 2 - 2;

    return `
      <g>
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="${hPx}" rx="7" fill="${fill}" stroke="#3e332c" stroke-width="1.3" opacity="0.96" />
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="5" rx="2.5" fill="${topBar}" />
        <text x="${(xPx + wPx / 2).toFixed(1)}" y="${labelBaseY.toFixed(1)}" text-anchor="middle" font-size="18">${escapeHtml(item.icon || '🍬')}</text>
        <text x="${(xPx + wPx / 2).toFixed(1)}" y="${(labelBaseY + 15).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e1815" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(shortName)}</text>
      </g>
    `;
  }).join('');

  // Elementos en el suelo (izquierda, derecha y delante de la mesa)
  const floorHeightMap = { bajo: 56, medio: 96, alto: 148 };
  const floorItems = state.items.filter((it) => isFloorSurface(it.surface)).sort((a, b) => a.yCm - b.yCm);

  const floorItemsSvg = floorItems.map((item) => {
    const s = normalizeSurface(item.surface);
    const wPx = clamp((item.widthCm / TABLE_WIDTH_CM) * tableWidthPx, 54, 150);
    const hPx = floorHeightMap[item.heightLevel] || 96;
    let cx = 70;
    let baseY = floorBaseY;
    if (s === 'floor-left') {
      cx = clamp(24 + (item.xCm / FLOOR_SIDE_CM) * 96, 36, tableLeft - 24);
      baseY = floorBaseY - 4 + (item.yCm / STAGE_DEPTH_CM) * 10;
    } else if (s === 'floor-right') {
      cx = clamp(tableLeft + tableWidthPx + 20 + (item.xCm / FLOOR_SIDE_CM) * 96, tableLeft + tableWidthPx + 24, 844);
      baseY = floorBaseY - 4 + (item.yCm / STAGE_DEPTH_CM) * 10;
    } else {
      cx = cmToTableX(item.xCm);
      baseY = floorBaseY + 6;
    }
    const xPx = cx - wPx / 2;
    const yPx = baseY - hPx;
    const shortName = item.name.length > 15 ? item.name.slice(0, 14) + '…' : item.name;

    return `
      <g>
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="${hPx}" rx="8" fill="#fbf3e4" stroke="#6d4723" stroke-width="1.6" opacity="0.97" />
        <rect x="${xPx.toFixed(1)}" y="${yPx.toFixed(1)}" width="${wPx.toFixed(1)}" height="6" rx="3" fill="#6d4723" />
        <text x="${cx.toFixed(1)}" y="${(yPx + hPx / 2 - 2).toFixed(1)}" text-anchor="middle" font-size="19">${escapeHtml(item.icon || '🧳')}</text>
        <text x="${cx.toFixed(1)}" y="${(yPx + hPx / 2 + 15).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#472c12" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(shortName)}</text>
      </g>
    `;
  }).join('');

  svg.innerHTML = `
    <defs>
      <pattern id="brickPattern" width="28" height="14" patternUnits="userSpaceOnUse">
        <rect width="28" height="14" fill="#8f4a37" />
        <rect x="0" y="0" width="27" height="6" fill="#9c513c" stroke="#c8b8a4" stroke-width="1.2" />
        <rect x="-14" y="7" width="27" height="6" fill="#864331" stroke="#c8b8a4" stroke-width="1.2" />
        <rect x="14" y="7" width="27" height="6" fill="#944b37" stroke="#c8b8a4" stroke-width="1.2" />
      </pattern>
      <clipPath id="archBackdropClip">
        <path d="M ${archLeftX} ${tableTopY} A ${archRx} ${archRy} 0 0 1 ${archRightX} ${tableTopY} Z" />
      </clipPath>
    </defs>

    <!-- Pared y suelo -->
    <rect x="0" y="0" width="880" height="330" fill="#efe7da" />
    <line x1="0" y1="245" x2="880" y2="245" stroke="#dfd4c2" stroke-width="4" />
    <rect x="0" y="330" width="880" height="150" fill="#c7b299" />

    <!-- Fondo de ladrillos Andén 9 3/4 colgado del arco -->
    <g clip-path="url(#archBackdropClip)">
      <rect x="${archLeftX}" y="${tableTopY - archRy - 10}" width="${archRightX - archLeftX}" height="${archRy + 14}" fill="url(#brickPattern)" />
      <circle cx="${archCenterX}" cy="${tableTopY - 150}" r="30" fill="#f7f2e7" stroke="#1b1614" stroke-width="3.5" />
      <text x="${archCenterX}" y="${tableTopY - 141}" text-anchor="middle" font-size="24" font-weight="800" fill="#1b1614" font-family="Cormorant Garamond, Georgia, serif">9 ¾</text>
    </g>

    <!-- Arco de globos anclado a la mesa -->
    ${balloonsSvg}
    <rect x="${(archLeftX - 9).toFixed(1)}" y="${tableTopY - 6}" width="18" height="8" rx="2" fill="#161413" />
    <rect x="${(archRightX - 9).toFixed(1)}" y="${tableTopY - 6}" width="18" height="8" rx="2" fill="#161413" />

    <!-- Mesa 2,20 m con mantel terciopelo rojo hasta el suelo -->
    <rect x="${tableLeft}" y="${tableTopY}" width="${tableWidthPx}" height="${floorBaseY - tableTopY}" rx="4" fill="#78121f" />
    <rect x="${tableLeft}" y="${tableTopY}" width="${tableWidthPx}" height="12" fill="#9a1d2c" />
    <polygon points="${tableLeft},${tableTopY + 4} ${tableLeft - 8},${tableTopY + 72} ${tableLeft},${tableTopY + 75}" fill="#d8b253" />
    <polygon points="${tableLeft + tableWidthPx},${tableTopY + 4} ${tableLeft + tableWidthPx + 8},${tableTopY + 72} ${tableLeft + tableWidthPx},${tableTopY + 75}" fill="#d8b253" />
    <rect x="${tableLeft + 4}" y="${tableTopY + 3}" width="${tableWidthPx - 8}" height="5" fill="#e6c873" opacity="0.9" />

    <!-- 5 Banderas pequeñas de Harry Potter colgadas en cuerda curva de punta a punta -->
    <path d="M ${(tableLeft + 10).toFixed(1)} ${tableTopY + 11} Q ${archCenterX.toFixed(1)} ${tableTopY + 76} ${(tableLeft + tableWidthPx - 10).toFixed(1)} ${tableTopY + 11}" fill="none" stroke="#e4cfa0" stroke-width="2" stroke-linecap="round" opacity="0.92" />
    ${[
      { label: 'G', short: '🦁', bg: '#8c1a24', border: '#e3bd57', text: '#f8e6a2', t: 0.16, rot: 14 },
      { label: 'H', short: '🦡', bg: '#d9a528', border: '#1d1916', text: '#1d1916', t: 0.33, rot: 7 },
      { label: 'HP', short: '🛡️', bg: '#1d1b1e', border: '#e3bd57', text: '#f6df90', t: 0.50, rot: 0 },
      { label: 'R', short: '🦅', bg: '#1d4078', border: '#c9d2de', text: '#eef3f9', t: 0.67, rot: -7 },
      { label: 'S', short: '🐍', bg: '#1c5a37', border: '#c9d2de', text: '#eaf5ee', t: 0.84, rot: -14 }
    ].map((b) => {
      const p0x = tableLeft + 10;
      const p0y = tableTopY + 11;
      const p1x = archCenterX;
      const p1y = tableTopY + 76;
      const p2x = tableLeft + tableWidthPx - 10;
      const p2y = tableTopY + 11;
      const u = 1 - b.t;
      const cx = u * u * p0x + 2 * u * b.t * p1x + b.t * b.t * p2x;
      const cy = u * u * p0y + 2 * u * b.t * p1y + b.t * b.t * p2y;
      const bw = 42;
      const bh = 56;
      const notchY = bh - 10;
      return `
        <g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${b.rot})">
          <polygon points="${(-bw / 2).toFixed(1)},0 ${(bw / 2).toFixed(1)},0 ${(bw / 2).toFixed(1)},${bh} 0,${notchY} ${(-bw / 2).toFixed(1)},${bh}" fill="${b.bg}" stroke="${b.border}" stroke-width="1.6" />
          <text x="0" y="32" text-anchor="middle" font-size="16">${b.short}</text>
        </g>
      `;
    }).join('')}

    <!-- Elementos sobre la mesa -->
    ${tableItemsSvg}
    <!-- Elementos sobre el suelo (izquierda, derecha y delante) -->
    ${floorItemsSvg}

    <!-- Cotas reales -->
    <text x="70" y="470" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b3d1e" font-family="Plus Jakarta Sans, sans-serif">🪵 Suelo izq.</text>
    <text x="${archCenterX}" y="470" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3a2f28" font-family="Plus Jakarta Sans, sans-serif">Mesa 2,20 m · 5 banderas Hogwarts · Fondo ladrillos 9 ¾</text>
    <text x="810" y="470" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b3d1e" font-family="Plus Jakarta Sans, sans-serif">🪵 Suelo der.</text>
  `;
}

/* ==========================================================================
   Formulario: Selector de Superficie (Mesa / Suelo) + Añadir / Editar / Presets
   ========================================================================== */

function populateZoneSelectsForSurface(surface) {
  const s = normalizeSurface(surface);
  const selX = document.getElementById('itemZoneX');
  const selY = document.getElementById('itemZoneY');
  const lblX = document.getElementById('labelZoneX');
  const lblY = document.getElementById('labelZoneY');
  if (!selX || !selY) return;

  if (s === 'table') {
    lblX.textContent = 'Zona horizontal (2,20 m)';
    lblY.textContent = 'Profundidad (1,00 m)';
    selX.innerHTML = `
      <option value="far-left">Extremo izq. (fuera del arco)</option>
      <option value="mid-left">Izquierda (bajo el arco)</option>
      <option value="center" selected>Centro exacto</option>
      <option value="mid-right">Derecha (bajo el arco)</option>
      <option value="far-right">Extremo der. (fuera del arco)</option>
    `;
    selY.innerHTML = `
      <option value="back">Atrás (junto al arco 9 ¾)</option>
      <option value="middle" selected>Medio (sobre camino dorado)</option>
      <option value="front">Delante (frente de mesa)</option>
    `;
  } else if (s === 'floor-front') {
    lblX.textContent = 'Posición delante de la mesa';
    lblY.textContent = 'Separación del mantel';
    selX.innerHTML = `
      <option value="front-left">Delante a la izquierda</option>
      <option value="front-center" selected>Delante en el centro</option>
      <option value="front-right">Delante a la derecha</option>
    `;
    selY.innerHTML = `
      <option value="near" selected>Pegado al mantel rojo</option>
      <option value="far">Un poco adelantado</option>
    `;
  } else {
    lblX.textContent = s === 'floor-left' ? 'Distancia al lado izq.' : 'Distancia al lado der.';
    lblY.textContent = 'Posición en el suelo';
    selX.innerHTML = `
      <option value="inner" selected>Pegado a la mesa</option>
      <option value="outer">Más abierto hacia fuera</option>
    `;
    selY.innerHTML = `
      <option value="side-back">Atrás (junto a la pared)</option>
      <option value="side-mid" selected>A la altura de la mesa</option>
      <option value="side-front">Esquina delantera</option>
    `;
  }
}

function setFormSurface(surface, updateReadout = true) {
  formSurface = normalizeSurface(surface);
  document.querySelectorAll('.surface-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.surface === formSurface);
  });
  populateZoneSelectsForSurface(formSurface);
  if (updateReadout) {
    syncFormCoordsFromZone();
  }
}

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
  const { xCm, yCm } = coordsFromZoneKeys(zx, zy, formSurface);
  document.getElementById('dragReadout').textContent =
    `Zona elegida: ${describeItemLocationShort({ surface: formSurface, xCm, yCm })}`;
}

function addPresetItem(index) {
  const preset = QUICK_PRESETS[index];
  if (!preset) return;
  const surface = normalizeSurface(preset.surface);
  let x = preset.xCm;
  let y = preset.yCm;
  const collision = state.items.some((it) => normalizeSurface(it.surface) === surface && Math.abs(it.xCm - x) < 12 && Math.abs(it.yCm - y) < 12);
  if (collision) {
    if (surface === 'table') {
      x = clamp(x + 14, 18, 202);
      y = clamp(y + 10, 22, 86);
    } else if (surface === 'floor-front') {
      x = clamp(x + 24, 24, 196);
    } else {
      y = clamp(y + 22, 22, STAGE_DEPTH_CM - 20);
    }
  }

  const newItem = {
    id: 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999),
    name: preset.name,
    description: preset.description,
    icon: preset.icon,
    surface,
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
  showToast(`${newItem.icon} Añadido «${newItem.name}» (${describeSurfaceBadge(surface)}). Puedes arrastrarlo en el plano.`);
}

function handleSaveElement(event) {
  event.preventDefault();
  const name = document.getElementById('itemName').value.trim();
  if (!name) return;

  const description = document.getElementById('itemDesc').value.trim();
  const zx = document.getElementById('itemZoneX').value;
  const zy = document.getElementById('itemZoneY').value;
  const heightLevel = document.getElementById('itemHeight').value;
  const widthCm = clamp(Number(document.getElementById('itemWidthCm').value) || 30, 10, 160);
  const depthCm = clamp(Number(document.getElementById('itemDepthCm').value) || 25, 10, 100);
  const qty = Math.max(1, parseInt(document.getElementById('itemQty').value, 10) || 1);
  const rawPrice = document.getElementById('itemPrice').value;
  const price = rawPrice === '' ? 0 : Math.max(0, parseFloat(rawPrice) || 0);
  const link = document.getElementById('itemLink').value.trim();

  if (editingItemId) {
    const existing = state.items.find((it) => it.id === editingItemId);
    if (existing) {
      const oldSurface = normalizeSurface(existing.surface);
      const oldZone = zoneKeysFromCoords(existing.xCm, existing.yCm, oldSurface);
      if (oldSurface !== formSurface || oldZone.zx !== zx || oldZone.zy !== zy) {
        const coords = coordsFromZoneKeys(zx, zy, formSurface);
        existing.surface = formSurface;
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
    const coords = coordsFromZoneKeys(zx, zy, formSurface);
    const nearCount = state.items.filter(
      (it) => normalizeSurface(it.surface) === formSurface && Math.abs(it.xCm - coords.xCm) < 14 && Math.abs(it.yCm - coords.yCm) < 14
    ).length;

    let xCm = coords.xCm;
    let yCm = coords.yCm;
    if (nearCount > 0) {
      if (formSurface === 'table') {
        xCm = clamp(coords.xCm + (nearCount % 2 === 0 ? 1 : -1) * nearCount * 10, 18, 202);
        yCm = clamp(coords.yCm + 6, 22, 86);
      } else if (formSurface === 'floor-front') {
        xCm = clamp(coords.xCm + (nearCount % 2 === 0 ? 1 : -1) * nearCount * 18, 20, 200);
      } else {
        yCm = clamp(coords.yCm + (nearCount % 2 === 0 ? 1 : -1) * nearCount * 18, 20, STAGE_DEPTH_CM - 20);
      }
    }

    const newItem = {
      id: 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      name,
      description,
      icon: selectedIcon,
      surface: formSurface,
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
    showToast(`${newItem.icon} «${newItem.name}» colocado en ${describeSurfaceBadge(formSurface)}`);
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

  const surf = normalizeSurface(item.surface);
  setFormSurface(surf, false);
  const { zx, zy } = zoneKeysFromCoords(item.xCm, item.yCm, surf);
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
  document.getElementById('btnSubmitElement').textContent = '+ Colocar en el plano';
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
  const surf = normalizeSurface(src.surface);
  if (surf === 'floor-left') {
    copy.surface = 'floor-right';
    copy.xCm = FLOOR_SIDE_CM - src.xCm;
  } else if (surf === 'floor-right') {
    copy.surface = 'floor-left';
    copy.xCm = FLOOR_SIDE_CM - src.xCm;
  } else {
    const mirroredX = TABLE_WIDTH_CM - src.xCm;
    copy.xCm = Math.abs(mirroredX - src.xCm) > 20 ? mirroredX : clamp(src.xCm + 22, 18, 202);
  }
  state.items.push(copy);
  selectedItemId = copy.id;
  saveState(true);
  renderAll();
  showToast(`Duplicado «${copy.name}» en espejo al otro lado`);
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

function setItemsFilter(filter) {
  itemsFilter = filter;
  document.querySelectorAll('.list-filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderElementsList();
}

function renderElementsList() {
  const list = document.getElementById('elementsList');
  const countInline = document.getElementById('itemsCountInline');
  const clearBtn = document.getElementById('btnClearItems');
  if (!list) return;

  countInline.textContent = String(state.items.length);
  clearBtn.classList.toggle('hidden', state.items.length === 0);

  const indexed = state.items.map((item, idx) => ({ item, idx }));
  const filtered = indexed.filter(({ item }) => {
    if (itemsFilter === 'table') return !isFloorSurface(item.surface);
    if (itemsFilter === 'floor') return isFloorSurface(item.surface);
    return true;
  });

  if (state.items.length === 0) {
    list.innerHTML = `
      <div style="padding:1.25rem;border:1px dashed var(--border-strong);border-radius:12px;text-align:center;color:var(--ink-secondary);font-size:0.86rem;">
        Todavía no has añadido ningún elemento.<br>
        Usa el formulario de la derecha para colocar elementos sobre la mesa o en el suelo alrededor.
      </div>
    `;
    return;
  }

  if (filtered.length === 0) {
    list.innerHTML = `
      <div style="padding:1.1rem;border:1px dashed var(--border-strong);border-radius:12px;text-align:center;color:var(--ink-secondary);font-size:0.84rem;">
        ${itemsFilter === 'floor'
          ? 'Todavía no hay ningún elemento en el suelo. Elige <strong>🪵 Suelo izq.</strong>, <strong>🪵 Suelo delante</strong> o <strong>🪵 Suelo der.</strong> a la derecha (o arrastra una pieza fuera de la mesa).'
          : 'No hay elementos en esta zona todavía.'}
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(({ item, idx }) => {
    const selectedClass = item.id === selectedItemId ? 'selected' : '';
    const loveActive = item.luciaVote === 'love' ? 'active-love' : '';
    const changeActive = item.luciaVote === 'change' ? 'active-change' : '';
    const priceTag = item.price ? `<span class="meta-tag">${formatEuro(item.price)}</span>` : '';
    const onFloor = isFloorSurface(item.surface);
    const surfaceTag = onFloor
      ? `<span class="meta-tag floor-tag">${describeSurfaceBadge(item.surface)}</span>`
      : `<span class="meta-tag">🟥 Mesa</span>`;

    return `
      <div id="el-card-${item.id}" class="element-card ${selectedClass}">
        <div class="element-num">
          <span class="element-num-index" style="${onFloor ? 'background:#6d4723;' : ''}">${idx + 1}</span>
          <span>${escapeHtml(item.icon || '🍬')}</span>
        </div>

        <div>
          <div class="element-card-title">${escapeHtml(item.name)}</div>
          ${item.description ? `<div class="element-card-desc">${escapeHtml(item.description)}</div>` : ''}
          <div class="element-card-meta">
            ${surfaceTag}
            <span class="meta-tag">${escapeHtml(describeItemLocationShort(item))}</span>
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
          <button type="button" class="btn btn-danger-ghost" onclick="deleteItem('${item.id}')" title="Quitar elemento">✕</button>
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
              <div class="shop-detail">${escapeHtml(item.description || describeItemLocationShort(item))}</div>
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
      `Edita la fotografía adjunta de nuestra mesa base de comunión (2,20 × 1,00 m, mantel de terciopelo rojo con una guirnalda curva de punta a punta con las 5 banderas pequeñas de Harry Potter —Gryffindor, Hufflepuff, Hogwarts, Ravenclaw y Slytherin— colgadas de una cuerda fina, camino dorado longitudinal, arco de globos negro/rojo/dorado/perla anclado centrado con fondo de ladrillos y logo Andén 9 ¾ colgado del interior del arco).\n\n` +
      `[Añade primero 1 o más elementos en el plano (sobre la mesa o en el suelo alrededor) para que aquí aparezca la lista exacta con cada posición.]`
    );
  }

  const formatGroup = (items) => items.map((it, idx) => {
    const loc = describeItemLocationPrompt(it);
    const hDesc = describeHeight(it.heightLevel, it.surface);
    const qtyStr = it.qty > 1 ? ` (cantidad: ${it.qty} unidades)` : '';
    const detailStr = it.description ? ` Detalle: ${it.description}.` : '';
    return `${idx + 1}. ${it.name}${qtyStr} — ${loc}, con ${hDesc} (tamaño aprox. ${it.widthCm} cm de ancho).${detailStr}`;
  }).join('\n');

  const tableItems = state.items
    .filter((it) => normalizeSurface(it.surface) === 'table')
    .sort((a, b) => (Math.round(a.yCm / 30) - Math.round(b.yCm / 30)) || (a.xCm - b.xCm));
  const floorLeft = state.items.filter((it) => normalizeSurface(it.surface) === 'floor-left').sort((a, b) => a.yCm - b.yCm);
  const floorFront = state.items.filter((it) => normalizeSurface(it.surface) === 'floor-front').sort((a, b) => a.xCm - b.xCm);
  const floorRight = state.items.filter((it) => normalizeSurface(it.surface) === 'floor-right').sort((a, b) => a.yCm - b.yCm);

  const sections = [];
  if (tableItems.length) {
    sections.push(`SOBRE LA MESA (2,20 m de largo × 1,00 m de fondo):\n${formatGroup(tableItems)}`);
  }
  if (floorLeft.length) {
    sections.push(`EN EL SUELO AL LADO IZQUIERDO DE LA MESA:\n${formatGroup(floorLeft)}`);
  }
  if (floorFront.length) {
    sections.push(`EN EL SUELO DELANTE DE LA MESA:\n${formatGroup(floorFront)}`);
  }
  if (floorRight.length) {
    sections.push(`EN EL SUELO AL LADO DERECHO DE LA MESA:\n${formatGroup(floorRight)}`);
  }

  const opening = startInfo.isBase
    ? `Edita la fotografía adjunta de esta mesa de comunión añadiendo la decoración sobre la mesa y en el suelo alrededor. ES FUNDAMENTAL conservar exactamente la misma mesa rectangular de 2,20 × 1,00 m, el mantel de terciopelo rojo, el camino de mesa longitudinal dorado, colgar en el frontal del mantel una cuerda fina con efecto curvo de punta a punta con las 5 banderas pequeñas de Harry Potter (Gryffindor, Hufflepuff, Hogwarts en el centro, Ravenclaw y Slytherin), mantener el arco de globos negro/rojo/dorado/blanco perla anclado a la mesa centrado (sin tocar el suelo y sin llegar a las puntas) y colgar en el interior del arco un fondo de ladrillos estilo Harry Potter con el logo circular «9 ¾» centrado.`
    : `Edita la fotografía adjunta manteniendo intactos la mesa base (2,20 × 1,00 m, mantel terciopelo rojo con la guirnalda en cuerda curva de las 5 banderas pequeñas de Harry Potter en el frontal, camino dorado longitudinal, arco de globos anclado centrado con el fondo de ladrillos y el logo circular «9 ¾») y el salón, actualizando los elementos sobre la mesa y el suelo para que coincidan con esta distribución exacta:`;

  return (
    `${opening}\n\n` +
    `${sections.join('\n\n')}\n\n` +
    `REGLAS DE FOTORREALISMO:\n` +
    `- ${moodLine}\n` +
    `- Fotografía real de evento tomada con cámara réflex profesional, vista frontal completa mostrando la mesa entera, el arco con el fondo de ladrillos 9 ¾ y el suelo de madera alrededor (lados izquierdo, derecho y delante).\n` +
    `- Todos los objetos deben apoyar con peso real y sombras suaves naturales tanto sobre la mesa como sobre el suelo de madera.\n` +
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
  setFormSurface('table', false);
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

  applyBlueprintLockUI();
  renderAll();
  pullCloudHistory(true);
  initCloudStream();
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
