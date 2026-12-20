const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../data/store.json');

// Initialize default data
const defaultData = {
  users: [
    {
      id: 'admin-1',
      name: 'Admin User',
      email: 'admin@flowershop.com',
      password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', // bcrypt of 'admin123'
      role: 'admin',
      phone: '9999999999',
      address: 'Flower Shop HQ'
    },
    {
      id: 'farmer-1',
      name: 'Ravi Farmer',
      email: 'farmer@flowershop.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // bcrypt of 'farmer123'
      role: 'farmer',
      phone: '8888888888',
      address: 'Village Farm, Karnataka',
      farmName: 'Ravi Organic Flowers'
    }
  ],
  products: [
    {
      id: 'p1',
      name: 'Red Rose Bouquet',
      category: 'Roses',
      price: 999,
      images: [
        'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500',
        'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=500'
      ],
      image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500',
      description: 'Beautiful hand-tied bouquet of 12 fresh red roses. Perfect for romantic occasions.',
      stock: 50,
      tags: ['romantic', 'anniversary', 'bestseller'],
      color: 'Red',
      occasion: 'Anniversary',
      reviews: []
    },
    {
      id: 'p2',
      name: 'White Lily Arrangement',
      category: 'Lilies',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=500',
      description: 'Elegant white lilies with greenery. Symbol of purity and peace.',
      stock: 30,
      tags: ['sympathy', 'elegant', 'white']
    },
    {
      id: 'p3',
      name: 'Mixed Spring Bouquet',
      category: 'Mixed',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500',
      description: 'Vibrant mix of seasonal flowers including tulips, daisies, and carnations.',
      stock: 40,
      tags: ['birthday', 'cheerful', 'spring']
    },
    {
      id: 'p4',
      name: 'Pink Carnation Bunch',
      category: 'Carnations',
      price: 699,
      image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500',
      description: 'Soft pink carnations, long-lasting and fragrant.',
      stock: 60,
      tags: ['affordable', 'mother', 'daily']
    },
    {
      id: 'p5',
      name: 'Sunflower Joy Bouquet',
      category: 'Sunflowers',
      price: 899,
      image: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=500',
      description: 'Bright sunflowers that bring instant happiness. Great for get-well or congratulations.',
      stock: 25,
      tags: ['cheerful', 'congratulations', 'yellow']
    },
    {
      id: 'p6',
      name: 'Orchid Elegance',
      category: 'Orchids',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1567748157439-651aca2ff064?w=500',
      description: 'Premium phalaenopsis orchid plant. Long-lasting luxury gift.',
      stock: 15,
      tags: ['luxury', 'premium', 'plant']
    }
  ],
  orders: [],
  alerts: [],
  pushSubscriptions: [],
  addresses: [],
  reviews: [],
  wishlists: [],
  coupons: [
    { code: 'BLOOM10', discount: 10, type: 'percent', minAmount: 500, active: true },
    { code: 'FRESH50', discount: 50, type: 'flat', minAmount: 999, active: true },
    { code: 'WELCOME15', discount: 15, type: 'percent', minAmount: 0, active: true }
  ]
};

function loadData() {
  try {
    if (fs.existsSync(DATA_PATH)) {
      return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
    }
  } catch (e) {
    console.error('Error loading data:', e);
  }
  return JSON.parse(JSON.stringify(defaultData));
}

function saveData(data) {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

let store = loadData();

module.exports = {
  getStore: () => store,
  saveStore: () => saveData(store),
  resetStore: () => {
    store = JSON.parse(JSON.stringify(defaultData));
    saveData(store);
  }
};