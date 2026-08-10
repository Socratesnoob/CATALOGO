// Inicializa server/data/db.json con datos de ejemplo: usuario administrador,
// categorías, productos, videos, un pedido de muestra y configuración base
// (Términos y Condiciones, dirección, WhatsApp, SEO).
// Ejecutar con: npm run seed  (no sobreescribe si ya existen datos, salvo --force)

const bcrypt = require('bcryptjs');
const { readDb, writeDb, TERMS_VERSION_DEFAULT } = require('./db');

const FORCE = process.argv.includes('--force');

function run() {
  const db = readDb();

  if (db.users.length > 0 && !FORCE) {
    console.log('La base de datos ya tiene información. Usa `node server/seed.js --force` para reiniciarla.');
    return;
  }

  const now = new Date().toISOString();
  const adminPasswordHash = bcrypt.hashSync('Admin123!', 10);

  db.users = [
    {
      id: 1,
      name: 'Administrador',
      email: 'admin@catalogo.com',
      passwordHash: adminPasswordHash,
      role: 'admin',
      termsAcceptedVersion: TERMS_VERSION_DEFAULT,
      termsAcceptedAt: now,
      createdAt: now
    }
  ];

  db.categories = [
    { id: 1, name: 'Skincare Coreano', slug: 'skincare-coreano' },
    { id: 2, name: 'Cosméticos Coreanos', slug: 'cosmeticos-coreanos' },
    { id: 3, name: 'Cuidado del Cabello', slug: 'cuidado-del-cabello' },
    { id: 4, name: 'Suplementos Coreanos', slug: 'suplementos-coreanos' }
  ];

  const placeholderImg = '/img/placeholder-product.svg';

  db.products = [
    { id: 1, title: 'Sérum de vitamina C', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 1, price: 18.0, currency: 'USD', stockStatus: 'in_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now },
    { id: 2, title: 'Limpiador facial suave', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 1, price: 12.75, currency: 'USD', stockStatus: 'out_of_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now },
    { id: 3, title: 'Base líquida de cobertura completa', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 2, price: 24.99, currency: 'USD', stockStatus: 'in_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now },
    { id: 4, title: 'Paleta de sombras 12 tonos', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 2, price: 32.5, currency: 'USD', stockStatus: 'low_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now },
    { id: 5, title: 'Ampolla capilar reparadora', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 3, price: 15.5, currency: 'USD', stockStatus: 'in_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now },
    { id: 6, title: 'Colágeno en polvo', description: 'Placeholder de producto — edítalo desde el panel de administración.', categoryId: 4, price: 21.4, currency: 'USD', stockStatus: 'in_stock', media: [{ type: 'image', url: placeholderImg }], createdAt: now }
  ];

  db.videos = [
    {
      id: 1,
      title: 'Rutina de skincare coreano paso a paso',
      description: 'Placeholder de video — reemplázalo desde el panel de administración (subida o enlace de Cloudinary/S3/YouTube).',
      categoryId: 1,
      provider: 'url',
      url: '',
      thumbnailUrl: placeholderImg,
      likes: [],
      comments: [],
      createdAt: now
    }
  ];

  db.orders = [];
  db.reviews = [];
  db.chatMessages = [];
  db.liveSession = { isLive: false, title: '', streamUrl: '', startedAt: null, endedAt: null, coupon: null };

  db.settings = {
    siteName: 'Killa',
    tagline: 'Skincare Coreano',
    background: { type: 'none', url: '' },
    features: {
      whatsapp: true,
      videos: true,
      orderTracking: true,
      liveStreaming: true
    },
    officeAddress: 'Av. Siempre Viva 123, Local 4, Ciudad',
    whatsapp: {
      phone: '51932414965',
      messageTemplate: 'Hola 👋, quiero más información sobre {{referencia}}.'
    },
    termsAndConditions: {
      version: TERMS_VERSION_DEFAULT,
      content:
        'Bienvenido/a a Killa. Traemos skincare y cosméticos coreanos, productos para el cuidado ' +
        'del cabello y suplementos por importación; los tiempos de entrega pueden variar según la ' +
        'aduana. Edita este texto completo desde el panel de administración → Configuración → ' +
        'Términos y Condiciones.',
      updatedAt: now
    },
    seo: {
      description: 'Skincare y cosméticos coreanos, cuidado del cabello y suplementos de importación.',
      keywords: 'skincare coreano, cosméticos coreanos, cuidado del cabello, suplementos, importación',
      ogImage: placeholderImg
    },
    analytics: { googleAnalyticsId: '' },
    customFields: [
      { id: 1, key: 'horario', label: 'Horario de atención', value: 'Lunes a sábado, 9:00 a 18:00' }
    ]
  };

  writeDb(db);

  console.log('Base de datos inicializada.');
  console.log('Usuario administrador: admin@catalogo.com / Admin123!');
  console.log('⚠️  Cambia esta contraseña antes de usar en producción.');
}

run();
