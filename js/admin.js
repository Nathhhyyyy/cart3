const app = $('#app');
const field = (label, input) => h('div', {}, h('label', {}, label), input);

function adminLoginView() {
  const email = h('input', { type: 'email', autocomplete: 'email' }), pw = h('input', { type: 'password', autocomplete: 'current-password' });
  const login = async () => {
    try {
      const users = DB.getUsers();
      const found = users.find(u => u.email === email.value && u.password === hashPassword(pw.value));
      if (!found) throw new Error('Invalid email or password');
      const admins = DB.getAdmins();
      if (!admins.includes(found.id)) throw new Error('Not an admin account');
      setUser({ id: found.id, email: found.email, isAdmin: true });
      load();
    } catch (e) { toast(e.message); }
  };
  app.replaceChildren(h('div', { class: 'panel' }, h('h2', {}, 'Admin Login'), h('p', { class: 's' }, 'Log in to approve businesses.'),
    field('Email', email), field('Password', pw),
    h('div', { class: 'row' }, h('button', { class: 'p', onclick: login }, 'Log in'))));
}

function adminDashboard() {
  const businesses = DB.getBusinesses().filter(b => b.status === 'pending');
  const box = h('div', { class: 'panel' }, h('h2', {}, 'Pending Business Approvals'));
  
  if (!businesses.length) {
    box.append(h('div', { class: 'empty' }, 'No pending businesses.'));
  } else {
    businesses.forEach(b => {
      box.append(h('div', { class: 'item' },
        h('div', { class: 't' }, h('b', {}, b.name), h('div', { class: 's' }, b.category), h('div', {}, b.description || '')),
        h('div', { class: 'row' },
          h('button', { class: 'p', onclick: () => {
            const allBiz = DB.getBusinesses();
            const idx = allBiz.findIndex(x => x.id === b.id);
            if (idx !== -1) {
              allBiz[idx].status = 'approved';
              DB.setBusinesses(allBiz);
              toast('Approved');
              load();
            }
          } }, 'Approve'),
          h('button', { class: 'danger', onclick: () => {
            if (confirm('Reject this business?')) {
              const allBiz = DB.getBusinesses();
              const idx = allBiz.findIndex(x => x.id === b.id);
              if (idx !== -1) {
                allBiz[idx].status = 'rejected';
                DB.setBusinesses(allBiz);
                toast('Rejected');
                load();
              }
            }
          } }, 'Reject')
        )
      ));
    });
  }
  
  return box;
}

function setupAdminView() {
  const email = h('input', { type: 'email' }), pw = h('input', { type: 'password' });
  app.replaceChildren(h('div', { class: 'panel' }, h('h2', {}, 'Setup Admin'),
    h('p', { class: 's' }, 'Create the first admin account.'),
    field('Admin Email', email), field('Password', pw),
    h('div', { class: 'row' }, h('button', { class: 'p', onclick: () => {
      if (!email.value.trim() || pw.value.length < 6) return toast('Invalid input');
      const users = DB.getUsers();
      if (users.find(u => u.email === email.value)) return toast('Email already registered');
      const newUser = { id: generateId(), email: email.value, password: hashPassword(pw.value), created_at: new Date().toISOString() };
      users.push(newUser);
      DB.setUsers(users);
      const admins = [newUser.id];
      DB.setAdmins(admins);
      setUser({ id: newUser.id, email: newUser.email, isAdmin: true });
      toast('Admin account created');
      load();
    } }, 'Create Admin'))));
}

async function load() {
  const user = getUser();
  $('#out').hidden = !user;
  
  if (!user) return adminLoginView();
  
  const admins = DB.getAdmins();
  if (!admins.length) return setupAdminView();
  
  if (!admins.includes(user.id)) {
    clearUser();
    return adminLoginView();
  }
  
  app.replaceChildren(adminDashboard());
}

$('#out').onclick = () => { clearUser(); load(); };
load();
