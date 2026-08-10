// Inicializa server/data/db.json con datos de ejemplo:
// un usuario administrador, categorías predefinidas y productos placeholder.
// Ejecutar con: npm run seed  (no sobreescribe si ya existen datos, salvo --force)

const bcrypt = require('bcryptjs');
const { readDb, writeDb } = require('./db');

const FORCE = process.argv.includes('--force');

function run() {
  const db = readDb();

  if (db.users.length > 0 && !FORCE) {
    console.log('La base de datos ya tiene información. Usa `node server/seed.js --force` para reiniciarla.');
    return;
  }

  const adminPasswordHash = bcrypt.hashSync('Admin123!', 10);

  db.users = [
    {
      id: 1,
      name: 'Administrador',
      email: 'admin@catalogo.com',
      passwordHash: adminPasswordHash,
      role: 'admin',
      createdAt: new Date().toISOString()
    }
  ];

  db.categories = [
    { id: 1, name: 'Maquillaje', slug: 'maquillaje' },
    { id: 2, name: 'Skincare', slug: 'skincare' },
    { id: 3, name: 'Cremas', slug: 'cremas' },
    { id: 4, name: 'Perfumería', slug: 'perfumeria' },
    { id: 5, name: 'Cuidado Capilar', slug: 'cuidado-capilar' }
  ];

  const placeholderImg = '/img/placeholder-product.svg';

  db.products = [
    {
      id: 1,
      title: 'Base líquida de cobertura completa',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 1,
      price: 24.99,
      currency: 'USD',
      stockStatus: 'in_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Paleta de sombras 12 tonos',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 1,
      price: 32.5,
      currency: 'USD',
      stockStatus: 'low_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: 'Sérum de vitamina C',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 2,
      price: 18.0,
      currency: 'USD',
      stockStatus: 'in_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    },
    {
      id: 4,
      title: 'Limpiador facial suave',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 2,
      price: 12.75,
      currency: 'USD',
      stockStatus: 'out_of_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    },
    {
      id: 5,
      title: 'Crema hidratante de noche',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 3,
      price: 27.0,
      currency: 'USD',
      stockStatus: 'in_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    },
    {
      id: 6,
      title: 'Crema contorno de ojos',
      description: 'Placeholder de producto — edítalo desde el panel de administración.',
      categoryId: 3,
      price: 21.4,
      currency: 'USD',
      stockStatus: 'in_stock',
      media: [{ type: 'image', url: placeholderImg }],
      createdAt: new Date().toISOString()
    }
  ];

  db.settings = {
    siteName: 'Catálogo Cosméticos',
    background: {
      type: 'none',
      url: ''
    }
  };

  writeDb(db);
  console.log('Base de datos inicializada.');
  console.log('Usuario administrador: admin@catalogo.com / Admin123!');
  console.log('⚠️  Cambia esta contraseña antes de usar en producción.');
}

run();
