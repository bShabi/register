const express = require('express');
const session = require('express-session');
const path = require('path');
const fs = require('fs');

// Load env config from .env file (simple parser, no dotenv dependency)
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...rest] = trimmed.split('=');
      process.env[key.trim()] = rest.join('=').trim();
    }
  });
}

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'baby2026';
const SESSION_SECRET = process.env.SESSION_SECRET || 'change-this-secret';

// --- Data file path ---
const DATA_FILE = path.join(__dirname, '..', 'data', 'items.json');

function readItems() {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeItems(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

// --- Middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 4, // 4 hours
    httpOnly: true,
    sameSite: 'lax'
  }
}));

// Serve static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- Auth middleware ---
function requireAuth(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Please log in.' });
}

// --- Auth routes ---
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.json({ success: true, message: 'Login successful' });
  }
  return res.status(401).json({ success: false, error: 'Invalid credentials' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: 'Logged out' });
  });
});

app.get('/api/auth/status', (req, res) => {
  res.json({ isAdmin: !!(req.session && req.session.isAdmin) });
});

// --- CRUD routes (protected) ---
// GET all items (with optional query filters)
app.get('/api/items', requireAuth, (req, res) => {
  try {
    let items = readItems();
    const { category, purchased, whereFrom, search, sort } = req.query;

    if (category && category !== 'all') {
      items = items.filter(i => i.category === category);
    }
    if (whereFrom && whereFrom !== 'all') {
      if (whereFrom === '__none__') {
        items = items.filter(i => !i.whereFrom || !i.whereFrom.trim());
      } else {
        items = items.filter(i => i.whereFrom === whereFrom);
      }
    }
    if (purchased === 'true') {
      items = items.filter(i => i.purchased === true);
    } else if (purchased === 'false') {
      items = items.filter(i => i.purchased === false);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.notes.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.model.toLowerCase().includes(q)
      );
    }
    if (sort === 'category') {
      items.sort((a, b) => a.category.localeCompare(b.category));
    } else if (sort === 'status') {
      items.sort((a, b) => Number(a.purchased) - Number(b.purchased));
    } else if (sort === 'priority') {
      const order = { high: 0, normal: 1, low: 2 };
      items.sort((a, b) => (order[a.priority] || 1) - (order[b.priority] || 1));
    } else if (sort === 'name') {
      items.sort((a, b) => a.name.localeCompare(b.name));
    }

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read items' });
  }
});

// GET categories
app.get('/api/categories', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const categories = [...new Set(items.map(i => i.category))].sort();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read categories' });
  }
});

// GET unique store/whereFrom values
app.get('/api/stores', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const stores = [...new Set(items.map(i => i.whereFrom).filter(w => w && w.trim()))].sort();
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read stores' });
  }
});

// POST new item
app.post('/api/items', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const { name, category, model, whereFrom, price, purchased, statusNote, notes, priority } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Item name is required' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ error: 'Category is required' });
    }

    const maxId = items.reduce((max, i) => Math.max(max, i.id), 0);
    const newItem = {
      id: maxId + 1,
      category: category.trim(),
      categoryHe: '',
      name: name.trim(),
      model: (model || '').trim(),
      whereFrom: (whereFrom || '').trim(),
      price: price !== null && price !== '' && price !== undefined ? Number(price) : null,
      purchased: purchased === true || purchased === 'true',
      statusNote: (statusNote || '').trim(),
      notes: (notes || '').trim(),
      priority: ['high', 'normal', 'low'].includes(priority) ? priority : 'normal'
    };

    items.push(newItem);
    writeItems(items);
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// PUT update item
app.put('/api/items/:id', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const id = parseInt(req.params.id, 10);
    const idx = items.findIndex(i => i.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const { name, category, model, whereFrom, price, purchased, statusNote, notes, priority } = req.body;

    if (name !== undefined) {
      if (!name.trim()) return res.status(400).json({ error: 'Item name cannot be empty' });
      items[idx].name = name.trim();
    }
    if (category !== undefined) items[idx].category = category.trim();
    if (model !== undefined) items[idx].model = model.trim();
    if (whereFrom !== undefined) items[idx].whereFrom = whereFrom.trim();
    if (price !== undefined) items[idx].price = price !== null && price !== '' ? Number(price) : null;
    if (purchased !== undefined) items[idx].purchased = purchased === true || purchased === 'true';
    if (statusNote !== undefined) items[idx].statusNote = statusNote.trim();
    if (notes !== undefined) items[idx].notes = notes.trim();
    if (priority !== undefined && ['high', 'normal', 'low'].includes(priority)) {
      items[idx].priority = priority;
    }

    writeItems(items);
    res.json(items[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// PATCH toggle purchased status
app.patch('/api/items/:id/toggle', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const id = parseInt(req.params.id, 10);
    const idx = items.findIndex(i => i.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }

    items[idx].purchased = !items[idx].purchased;
    writeItems(items);
    res.json(items[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle item' });
  }
});

// DELETE item
app.delete('/api/items/:id', requireAuth, (req, res) => {
  try {
    const items = readItems();
    const id = parseInt(req.params.id, 10);
    const idx = items.findIndex(i => i.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const deleted = items.splice(idx, 1)[0];
    writeItems(items);
    res.json({ success: true, deleted });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// Fallback: serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Baby Shopping App running at http://localhost:${PORT}`);
  console.log(`Default login: ${ADMIN_USERNAME} / ${ADMIN_PASSWORD}`);
});
