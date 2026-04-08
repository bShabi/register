/* === Baby Shopping App - Frontend === */

// === i18n Translations ===
let currentLang = 'en'; // 'en' or 'he'

const i18n = {
  en: {
    appTitle: '&#x1F476; Baby Shopping List',
    loginTitle: 'Baby Shopping List',
    loginSubtitle: 'Admin login required',
    loginBtn: 'Log In',
    usernameLbl: 'Username',
    passwordLbl: 'Password',
    loginFillBoth: 'Please fill in both fields',
    invalidCreds: 'Invalid credentials',
    logout: 'Logout',
    searchPlaceholder: 'Search items...',
    allCategories: 'All Categories',
    allStores: 'All Stores',
    noStore: 'No Store',
    allStatus: 'All Status',
    notPurchased: 'Not Purchased',
    purchased: 'Purchased',
    sortCategory: 'Sort by Category',
    sortName: 'Sort by Name',
    sortStatus: 'Sort by Status',
    sortPriority: 'Sort by Priority',
    addItem: '+ Add Item',
    addNewItem: 'Add New Item',
    editItem: 'Edit Item',
    itemNameLbl: 'Item Name *',
    categoryLbl: 'Category *',
    modelLbl: 'Model / Brand',
    whereLbl: 'Where to Buy',
    priceLbl: 'Price',
    priorityLbl: 'Priority',
    notesLbl: 'Notes',
    cancel: 'Cancel',
    save: 'Save',
    deleteConfirm: 'Are you sure you want to delete this item?',
    deleteBtn: 'Delete',
    noItems: 'No items found',
    noPrice: 'No price',
    totalEstimated: 'Total Estimated',
    purchasedLabel: 'Purchased',
    remaining: 'Remaining',
    noPriceYet: 'No Price Yet',
    progressLabel: (purchased, total, pct) => `${purchased} of ${total} items purchased (${pct}%)`,
    statsLabel: (purchased, total) => `${purchased}/${total} purchased`,
    priorityHigh: 'high',
    priorityNormal: 'normal',
    priorityLow: 'low',
    nameRequired: 'Item name is required',
    categoryRequired: 'Category is required',
    itemUpdated: 'Item updated',
    itemAdded: 'Item added',
    itemDeleted: 'Item deleted',
    failedLoad: 'Failed to load items',
    failedCategories: 'Failed to load categories',
    markPurchased: 'Mark as purchased',
    markNotPurchased: 'Mark as not purchased',
    edit: 'Edit',
    delete: 'Delete',
  },
  he: {
    appTitle: '&#x1F476; רשימת קניות לתינוק',
    loginTitle: 'רשימת קניות לתינוק',
    loginSubtitle: 'נדרשת כניסת מנהל',
    loginBtn: 'התחבר',
    usernameLbl: 'שם משתמש',
    passwordLbl: 'סיסמה',
    loginFillBoth: 'נא למלא את שני השדות',
    invalidCreds: 'פרטי התחברות שגויים',
    logout: 'התנתק',
    searchPlaceholder: 'חיפוש פריטים...',
    allCategories: 'כל הקטגוריות',
    allStores: 'כל החנויות',
    noStore: 'ללא חנות',
    allStatus: 'כל הסטטוסים',
    notPurchased: 'לא נרכש',
    purchased: 'נרכש',
    sortCategory: 'מיין לפי קטגוריה',
    sortName: 'מיין לפי שם',
    sortStatus: 'מיין לפי סטטוס',
    sortPriority: 'מיין לפי עדיפות',
    addItem: '+ הוסף פריט',
    addNewItem: 'הוספת פריט חדש',
    editItem: 'עריכת פריט',
    itemNameLbl: 'שם הפריט *',
    categoryLbl: 'קטגוריה *',
    modelLbl: 'דגם / מותג',
    whereLbl: 'מאיפה לקנות',
    priceLbl: 'מחיר',
    priorityLbl: 'עדיפות',
    notesLbl: 'הערות',
    cancel: 'ביטול',
    save: 'שמור',
    deleteConfirm: 'האם אתה בטוח שברצונך למחוק פריט זה?',
    deleteBtn: 'מחק',
    noItems: 'לא נמצאו פריטים',
    noPrice: 'ללא מחיר',
    totalEstimated: 'סה"כ משוער',
    purchasedLabel: 'נרכש',
    remaining: 'נותר',
    noPriceYet: 'ללא מחיר',
    progressLabel: (purchased, total, pct) => `${purchased} מתוך ${total} פריטים נרכשו (${pct}%)`,
    statsLabel: (purchased, total) => `${purchased}/${total} נרכשו`,
    priorityHigh: 'גבוהה',
    priorityNormal: 'רגילה',
    priorityLow: 'נמוכה',
    nameRequired: 'שם הפריט הוא שדה חובה',
    categoryRequired: 'קטגוריה היא שדה חובה',
    itemUpdated: 'הפריט עודכן',
    itemAdded: 'הפריט נוסף',
    itemDeleted: 'הפריט נמחק',
    failedLoad: 'שגיאה בטעינת פריטים',
    failedCategories: 'שגיאה בטעינת קטגוריות',
    markPurchased: 'סמן כנרכש',
    markNotPurchased: 'סמן כלא נרכש',
    edit: 'ערוך',
    delete: 'מחק',
  }
};

// Category name translations (EN key -> HE display)
const categoryNamesHe = {
  'Nursery': 'חדר',
  'Stroller & Outing': 'טיול',
  'Car': 'רכב',
  'Initial Clothing': 'ביגוד ראשוני',
  'Bathing': 'רחצה',
  'Toiletries': 'טאולטיקה',
  'Feeding': 'אוכל',
  'For Mom': 'לאמא',
  'Vitamins & Supplements': 'ויטמינים',
  'Other Expenses': 'הוצאות אחרות'
};

function t(key) {
  return i18n[currentLang][key] || i18n['en'][key] || key;
}

// Get the display name for an item based on language
function itemDisplayName(item) {
  if (currentLang === 'he') {
    return item.nameHe || item.name;
  }
  return item.nameEn || item.name;
}

// Get the display name for a category based on language
function categoryDisplayName(catEnKey) {
  if (currentLang === 'he') {
    return categoryNamesHe[catEnKey] || catEnKey;
  }
  return catEnKey;
}

function priorityLabel(priority) {
  const key = 'priority' + (priority || 'normal').charAt(0).toUpperCase() + (priority || 'normal').slice(1);
  return t(key);
}

// === API ===
const API = {
  async request(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  },
  login(username, password) {
    return this.request('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
  },
  logout() {
    return this.request('/api/logout', { method: 'POST' });
  },
  authStatus() {
    return this.request('/api/auth/status');
  },
  getItems(params = {}) {
    const q = new URLSearchParams(params).toString();
    return this.request('/api/items' + (q ? '?' + q : ''));
  },
  getCategories() {
    return this.request('/api/categories');
  },
  getStores() {
    return this.request('/api/stores');
  },
  createItem(item) {
    return this.request('/api/items', {
      method: 'POST',
      body: JSON.stringify(item)
    });
  },
  updateItem(id, item) {
    return this.request('/api/items/' + id, {
      method: 'PUT',
      body: JSON.stringify(item)
    });
  },
  toggleItem(id) {
    return this.request('/api/items/' + id + '/toggle', { method: 'PATCH' });
  },
  deleteItem(id) {
    return this.request('/api/items/' + id, { method: 'DELETE' });
  }
};

// === DOM References ===
const $ = id => document.getElementById(id);

const loginOverlay = $('loginOverlay');
const loginForm = $('loginForm');
const loginError = $('loginError');
const appHeader = $('appHeader');
const appToolbar = $('appToolbar');
const mainContent = $('mainContent');
const itemsList = $('itemsList');
const statsLabel = $('statsLabel');

const searchInput = $('searchInput');
const categoryFilter = $('categoryFilter');
const whereFromFilter = $('whereFromFilter');
const statusFilter = $('statusFilter');
const sortSelect = $('sortSelect');

const itemModalOverlay = $('itemModalOverlay');
const itemModalTitle = $('itemModalTitle');
const itemForm = $('itemForm');
const itemIdField = $('itemId');

const confirmOverlay = $('confirmOverlay');
const confirmMessage = $('confirmMessage');

let allCategories = [];
let confirmCallback = null;
let debounceTimer = null;
const collapsedCategories = new Set();

// === Category Icons ===
const categoryIcons = {
  'Nursery': '&#x1F6CF;&#xFE0F;',
  'Stroller & Outing': '&#x1F6D2;',
  'Car': '&#x1F697;',
  'Initial Clothing': '&#x1F455;',
  'Bathing': '&#x1F6C1;',
  'Toiletries': '&#x1FA74;',
  'Feeding': '&#x1F37C;',
  'For Mom': '&#x1F469;',
  'Vitamins & Supplements': '&#x1F48A;',
  'Other Expenses': '&#x1F4B0;'
};

// === Language Toggle ===
function setLanguage(lang) {
  currentLang = lang;
  // Update dir and lang attribute on html
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;

  // Update toggle buttons
  document.querySelectorAll('.lang-option').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });

  // Update all static UI text
  applyTranslations();

  // Re-render dynamic content
  loadItems();
}

function applyTranslations() {
  // Header
  $('appHeaderTitle').innerHTML = t('appTitle');
  $('btnLogout').textContent = t('logout');

  // Login modal
  $('loginModalTitle').textContent = t('loginTitle');
  $('loginModalSubtitle').textContent = t('loginSubtitle');
  $('loginSubmitBtn').textContent = t('loginBtn');
  $('usernameLabel').textContent = t('usernameLbl');
  $('passwordLabel').textContent = t('passwordLbl');

  // Toolbar
  searchInput.placeholder = t('searchPlaceholder');
  $('btnAddItem').textContent = t('addItem');

  // Category filter
  const catVal = categoryFilter.value;
  categoryFilter.querySelector('option[value="all"]').textContent = t('allCategories');
  // Update category option labels
  Array.from(categoryFilter.options).forEach(opt => {
    if (opt.value !== 'all') {
      opt.textContent = categoryDisplayName(opt.value);
    }
  });
  categoryFilter.value = catVal;

  // Where to buy filter
  const storeVal = whereFromFilter.value;
  whereFromFilter.querySelector('option[value="all"]').textContent = t('allStores');
  const noStoreOpt = whereFromFilter.querySelector('option[value="__none__"]');
  if (noStoreOpt) noStoreOpt.textContent = t('noStore');
  whereFromFilter.value = storeVal;

  // Status filter
  const statusVal = statusFilter.value;
  statusFilter.innerHTML = `
    <option value="all">${t('allStatus')}</option>
    <option value="false">${t('notPurchased')}</option>
    <option value="true">${t('purchased')}</option>`;
  statusFilter.value = statusVal;

  // Sort dropdown
  const sortVal = sortSelect.value;
  sortSelect.innerHTML = `
    <option value="category">${t('sortCategory')}</option>
    <option value="name">${t('sortName')}</option>
    <option value="status">${t('sortStatus')}</option>
    <option value="priority">${t('sortPriority')}</option>`;
  sortSelect.value = sortVal;

  // Item modal labels
  $('itemNameLabel').textContent = t('itemNameLbl');
  $('itemCategoryLabel').textContent = t('categoryLbl');
  $('itemModelLabel').textContent = t('modelLbl');
  $('itemWhereFromLabel').textContent = t('whereLbl');
  $('itemPriceLabel').textContent = t('priceLbl');
  $('itemPriorityLabel').textContent = t('priorityLbl');
  $('itemNotesLabel').textContent = t('notesLbl');
  $('btnCancelItem').textContent = t('cancel');
  $('btnSaveItem').textContent = t('save');

  // Confirm modal
  $('btnConfirmCancel').textContent = t('cancel');
  $('btnConfirmOk').textContent = t('deleteBtn');
}

$('langToggle').addEventListener('click', (e) => {
  const option = e.target.closest('.lang-option');
  if (!option || option.classList.contains('active')) return;
  setLanguage(option.dataset.lang);
});

// === Init ===
async function init() {
  try {
    const status = await API.authStatus();
    if (status.isAdmin) {
      showApp();
    }
  } catch {
    // Not logged in
  }
}

// === Login ===
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const username = $('username').value.trim();
  const password = $('password').value.trim();

  if (!username || !password) {
    loginError.textContent = t('loginFillBoth');
    return;
  }

  try {
    await API.login(username, password);
    showApp();
  } catch (err) {
    loginError.textContent = t('invalidCreds');
  }
});

// === Logout ===
$('btnLogout').addEventListener('click', async () => {
  try { await API.logout(); } catch {}
  loginOverlay.classList.remove('hidden');
  appHeader.style.display = 'none';
  appToolbar.style.display = 'none';
  mainContent.style.display = 'none';
  $('priceSummaryBar').style.display = 'none';
  $('username').value = '';
  $('password').value = '';
  loginError.textContent = '';
});

// === Show App ===
async function showApp() {
  loginOverlay.classList.add('hidden');
  appHeader.style.display = '';
  appToolbar.style.display = '';
  mainContent.style.display = '';
  $('priceSummaryBar').style.display = '';
  applyTranslations();
  await Promise.all([loadCategories(), loadStores()]);
  await loadItems();
}

// === Load Categories ===
async function loadCategories() {
  try {
    allCategories = await API.getCategories();
    const currentVal = categoryFilter.value;
    categoryFilter.innerHTML = `<option value="all">${t('allCategories')}</option>`;
    allCategories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = categoryDisplayName(cat);
      categoryFilter.appendChild(opt);
    });
    // Restore selection if still valid
    if (allCategories.includes(currentVal)) {
      categoryFilter.value = currentVal;
    }
    // Populate datalist
    const datalist = $('categoryList');
    datalist.innerHTML = '';
    allCategories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = categoryDisplayName(cat);
      datalist.appendChild(opt);
    });
  } catch (err) {
    toast(t('failedCategories'), 'error');
  }
}

// === Load Stores (Where to Buy) ===
async function loadStores() {
  try {
    const stores = await API.getStores();
    const currentVal = whereFromFilter.value;
    whereFromFilter.innerHTML = `<option value="all">${t('allStores')}</option>`;
    // Add "No store" option
    const noneOpt = document.createElement('option');
    noneOpt.value = '__none__';
    noneOpt.textContent = t('noStore');
    whereFromFilter.appendChild(noneOpt);
    stores.forEach(store => {
      const opt = document.createElement('option');
      opt.value = store;
      opt.textContent = store;
      whereFromFilter.appendChild(opt);
    });
    if (stores.includes(currentVal) || currentVal === '__none__') {
      whereFromFilter.value = currentVal;
    }
  } catch (err) {
    // silently fail
  }
}

// === Load Items ===
async function loadItems() {
  try {
    const params = {};
    const cat = categoryFilter.value;
    const store = whereFromFilter.value;
    const status = statusFilter.value;
    const sort = sortSelect.value;
    const search = searchInput.value.trim();

    if (cat !== 'all') params.category = cat;
    if (store !== 'all') params.whereFrom = store;
    if (status !== 'all') params.purchased = status;
    if (sort) params.sort = sort;
    if (search) params.search = search;

    const items = await API.getItems(params);
    renderItems(items);
    updateStats(items);
  } catch (err) {
    if (err.message.includes('Unauthorized')) {
      loginOverlay.classList.remove('hidden');
      appHeader.style.display = 'none';
      appToolbar.style.display = 'none';
      mainContent.style.display = 'none';
      $('priceSummaryBar').style.display = 'none';
    } else {
      toast(t('failedLoad'), 'error');
    }
  }
}

// === Render Items ===
function renderItems(items) {
  renderPriceSummary(items);

  if (items.length === 0) {
    itemsList.innerHTML = `
      <div class="empty-state">
        <div class="emoji-large">&#x1F4E6;</div>
        <p>${t('noItems')}</p>
      </div>`;
    return;
  }

  // Group by category (always use English key for grouping)
  const grouped = {};
  items.forEach(item => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });

  let html = '';
  Object.keys(grouped).sort().forEach(category => {
    const catItems = grouped[category];
    const icon = categoryIcons[category] || '&#x1F4CB;';
    const purchasedCount = catItems.filter(i => i.purchased).length;
    const isCollapsed = collapsedCategories.has(category);
    const catTotal = catItems.reduce((sum, i) => sum + (i.price || 0), 0);
    const catPriceStr = catTotal > 0 ? `\u20AA${catTotal.toLocaleString()}` : '';
    const displayCat = categoryDisplayName(category);
    html += `
      <div class="category-group ${isCollapsed ? 'collapsed' : ''}" data-category="${escapeHtml(category)}">
        <div class="category-header" data-cat-toggle="${escapeHtml(category)}">
          <span>${icon}</span>
          <h2>${escapeHtml(displayCat)}</h2>
          <span class="category-count">${purchasedCount}/${catItems.length}</span>
          ${catPriceStr ? `<span class="category-price">${catPriceStr}</span>` : ''}
          <span class="collapse-arrow">&#x25BC;</span>
        </div>
        <div class="items-grid">
          ${catItems.map(item => renderItemCard(item)).join('')}
        </div>
      </div>`;
  });

  itemsList.innerHTML = html;

  // Attach collapse toggle listeners
  itemsList.querySelectorAll('.category-header[data-cat-toggle]').forEach(hdr => {
    hdr.addEventListener('click', () => {
      const cat = hdr.dataset.catToggle;
      const group = hdr.closest('.category-group');
      if (collapsedCategories.has(cat)) {
        collapsedCategories.delete(cat);
        group.classList.remove('collapsed');
      } else {
        collapsedCategories.add(cat);
        group.classList.add('collapsed');
      }
    });
  });

  // Attach item event listeners
  itemsList.querySelectorAll('.toggle-check').forEach(cb => {
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => togglePurchased(parseInt(cb.dataset.id)));
  });
  itemsList.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); openEditModal(parseInt(btn.dataset.id)); });
  });
  itemsList.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); confirmDelete(parseInt(btn.dataset.id)); });
  });
}

// === Render Price Summary ===
function renderPriceSummary(items) {
  const container = $('priceSummary');
  const totalItems = items.length;
  const purchasedCount = items.filter(i => i.purchased).length;
  const totalPrice = items.reduce((sum, i) => sum + (i.price || 0), 0);
  const purchasedPrice = items.filter(i => i.purchased).reduce((sum, i) => sum + (i.price || 0), 0);
  const remainingPrice = totalPrice - purchasedPrice;
  const pctPurchased = totalItems > 0 ? Math.round((purchasedCount / totalItems) * 100) : 0;
  const itemsWithPrice = items.filter(i => i.price != null && i.price > 0).length;
  const itemsWithoutPrice = totalItems - itemsWithPrice;

  container.innerHTML = `
    <div class="price-summary-item">
      <span class="label">${t('totalEstimated')}</span>
      <span class="value">\u20AA${totalPrice.toLocaleString()}</span>
    </div>
    <div class="price-summary-divider"></div>
    <div class="price-summary-item">
      <span class="label">${t('purchasedLabel')}</span>
      <span class="value success">\u20AA${purchasedPrice.toLocaleString()}</span>
    </div>
    <div class="price-summary-divider"></div>
    <div class="price-summary-item">
      <span class="label">${t('remaining')}</span>
      <span class="value">\u20AA${remainingPrice.toLocaleString()}</span>
    </div>
    <div class="price-summary-divider"></div>
    <div class="price-summary-item">
      <span class="label">${t('noPriceYet')}</span>
      <span class="value muted">${itemsWithoutPrice}</span>
    </div>
    <div class="price-summary-divider"></div>
    <div class="price-summary-progress">
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width: ${pctPurchased}%"></div>
      </div>
      <span class="progress-label">${t('progressLabel')(purchasedCount, totalItems, pctPurchased)}</span>
    </div>`;
}

function renderItemCard(item) {
  const priorityClass = 'priority-' + (item.priority || 'normal');
  const purchasedClass = item.purchased ? 'purchased' : '';
  const displayName = itemDisplayName(item);
  const priceStr = (item.price != null && item.price > 0)
    ? `<span class="price-tag">\u20AA${item.price.toLocaleString()}</span>`
    : `<span class="price-tag no-price">${t('noPrice')}</span>`;
  const modelStr = item.model ? `<span>&#x1F3F7;&#xFE0F; ${escapeHtml(item.model)}</span>` : '';
  const whereStr = item.whereFrom ? `<span>&#x1F6D2; ${escapeHtml(item.whereFrom)}</span>` : '';
  const statusStr = item.statusNote ? `<span>&#x1F4AC; ${escapeHtml(item.statusNote)}</span>` : '';
  const notesStr = item.notes ? `<div class="item-notes">${escapeHtml(item.notes)}</div>` : '';
  const checkTitle = item.purchased ? t('markNotPurchased') : t('markPurchased');

  return `
    <div class="item-card ${purchasedClass}">
      <div class="item-checkbox">
        <input type="checkbox" class="toggle-check" data-id="${item.id}" ${item.purchased ? 'checked' : ''} title="${checkTitle}">
      </div>
      <div class="item-body">
        <div class="item-name">${escapeHtml(displayName)}</div>
        <div class="item-meta">
          <span class="priority-badge ${priorityClass}">${priorityLabel(item.priority)}</span>
          ${priceStr} ${modelStr} ${whereStr} ${statusStr}
        </div>
        ${notesStr}
      </div>
      <div class="item-actions">
        <button class="btn btn-outline btn-sm btn-edit" data-id="${item.id}" title="${t('edit')}">&#x270F;&#xFE0F;</button>
        <button class="btn btn-danger btn-sm btn-delete" data-id="${item.id}" title="${t('delete')}">&#x1F5D1;&#xFE0F;</button>
      </div>
    </div>`;
}

function updateStats(items) {
  const total = items.length;
  const purchased = items.filter(i => i.purchased).length;
  statsLabel.textContent = t('statsLabel')(purchased, total);
}

// === Toggle Purchased ===
async function togglePurchased(id) {
  try {
    await API.toggleItem(id);
    await loadItems();
  } catch (err) {
    toast(err.message, 'error');
  }
}

// === Add Item ===
$('btnAddItem').addEventListener('click', () => {
  itemModalTitle.textContent = t('addNewItem');
  itemForm.reset();
  itemIdField.value = '';
  itemModalOverlay.classList.remove('hidden');
  $('itemName').focus();
});

// === Edit Item ===
async function openEditModal(id) {
  try {
    const items = await API.getItems();
    const item = items.find(i => i.id === id);
    if (!item) return toast('Item not found', 'error');

    itemModalTitle.textContent = t('editItem');
    itemIdField.value = item.id;
    $('itemName').value = item.nameEn || item.name;
    $('itemCategory').value = item.category;
    $('itemModel').value = item.model || '';
    $('itemWhereFrom').value = item.whereFrom || '';
    $('itemPrice').value = item.price != null ? item.price : '';
    $('itemPriority').value = item.priority || 'normal';
    $('itemNotes').value = item.notes || '';
    itemModalOverlay.classList.remove('hidden');
    $('itemName').focus();
  } catch (err) {
    toast(err.message, 'error');
  }
}

// === Save Item ===
itemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = itemIdField.value;
  const payload = {
    name: $('itemName').value.trim(),
    category: $('itemCategory').value.trim(),
    model: $('itemModel').value.trim(),
    whereFrom: $('itemWhereFrom').value.trim(),
    price: $('itemPrice').value !== '' ? parseFloat($('itemPrice').value) : null,
    priority: $('itemPriority').value,
    notes: $('itemNotes').value.trim()
  };

  if (!payload.name) return toast(t('nameRequired'), 'error');
  if (!payload.category) return toast(t('categoryRequired'), 'error');

  try {
    if (id) {
      await API.updateItem(id, payload);
      toast(t('itemUpdated'), 'success');
    } else {
      await API.createItem(payload);
      toast(t('itemAdded'), 'success');
    }
    itemModalOverlay.classList.add('hidden');
    await Promise.all([loadCategories(), loadStores()]);
    await loadItems();
  } catch (err) {
    toast(err.message, 'error');
  }
});

// === Cancel Modal ===
$('btnCancelItem').addEventListener('click', () => {
  itemModalOverlay.classList.add('hidden');
});

itemModalOverlay.addEventListener('click', (e) => {
  if (e.target === itemModalOverlay) itemModalOverlay.classList.add('hidden');
});

// === Delete Item ===
function confirmDelete(id) {
  confirmMessage.textContent = t('deleteConfirm');
  confirmOverlay.classList.remove('hidden');
  confirmCallback = async () => {
    try {
      await API.deleteItem(id);
      toast(t('itemDeleted'), 'success');
      await loadCategories();
      await loadItems();
    } catch (err) {
      toast(err.message, 'error');
    }
  };
}

$('btnConfirmOk').addEventListener('click', () => {
  confirmOverlay.classList.add('hidden');
  if (confirmCallback) confirmCallback();
  confirmCallback = null;
});

$('btnConfirmCancel').addEventListener('click', () => {
  confirmOverlay.classList.add('hidden');
  confirmCallback = null;
});

confirmOverlay.addEventListener('click', (e) => {
  if (e.target === confirmOverlay) {
    confirmOverlay.classList.add('hidden');
    confirmCallback = null;
  }
});

// === Filters ===
categoryFilter.addEventListener('change', loadItems);
whereFromFilter.addEventListener('change', loadItems);
statusFilter.addEventListener('change', loadItems);
sortSelect.addEventListener('change', loadItems);

searchInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(loadItems, 300);
});

// === Toast ===
function toast(msg, type = '') {
  const container = $('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => { el.remove(); }, 3000);
}

// === Utility ===
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// === Keyboard shortcuts ===
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!itemModalOverlay.classList.contains('hidden')) {
      itemModalOverlay.classList.add('hidden');
    }
    if (!confirmOverlay.classList.contains('hidden')) {
      confirmOverlay.classList.add('hidden');
      confirmCallback = null;
    }
  }
});

// Start
init();
