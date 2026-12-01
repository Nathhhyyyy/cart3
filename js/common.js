const $ = (s, r = document) => r.querySelector(s);
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e[k] = v;
  }
  kids.flat().forEach(c => e.append(c instanceof Node ? c : document.createTextNode(c ?? '')));
  return e;
}
const money = n => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'PHP' }).format(n);
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2800); }

// Data storage using localStorage
const DB = {
  get(key) {
    const data = localStorage.getItem('campusmart_' + key);
    return data ? JSON.parse(data) : null;
  },
  set(key, value) {
    localStorage.setItem('campusmart_' + key, JSON.stringify(value));
  },
  getUsers() { return this.get('users') || []; },
  setUsers(users) { this.set('users', users); },
  getBusinesses() { return this.get('businesses') || []; },
  setBusinesses(biz) { this.set('businesses', biz); },
  getProducts() { return this.get('products') || []; },
  setProducts(prods) { this.set('products', prods); },
  getAdmins() { return this.get('admins') || []; },
  setAdmins(admins) { this.set('admins', admins); }
};

// Auth helpers
function getUser() {
  return JSON.parse(localStorage.getItem('campusmart_user') || 'null');
}
function setUser(user) {
  localStorage.setItem('campusmart_user', JSON.stringify(user));
}
function clearUser() {
  localStorage.removeItem('campusmart_user');
}
function isAdmin() {
  const user = getUser();
  if (!user) return false;
  const admins = DB.getAdmins();
  return admins.includes(user.id);
}

// Generate ID
function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

// Hash password
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}
