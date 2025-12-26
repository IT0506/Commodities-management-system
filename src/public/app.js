let token = '';
let userRole = '';

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.body.className = savedTheme;

// Helper to safely parse JSON responses
async function safeJsonFetch(response) {
  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error('Unexpected response from server: ' + text.slice(0, 100));
  }
  if (!response.ok) {
    const err = await response.json().catch(() => null);
    throw new Error(err?.message || 'Request failed with status ' + response.status);
  }
  return response.json();
}

// Login
function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  .then(safeJsonFetch)
  .then(data => {
    if (!data.token) return alert('Login failed');

    token = data.token;
    const payload = JSON.parse(atob(token.split('.')[1]));
    userRole = payload.role;

    document.getElementById('user-role').innerText = userRole;
    document.getElementById('header-buttons').classList.remove('hidden');

    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('products-section').classList.remove('hidden');
    loadProducts();

    if (userRole === 'MANAGER') {
      document.getElementById('manager-section').classList.remove('hidden');
    }
  })
  .catch(err => alert(err.message));
}

// Logout
function logout() {
  token = '';
  userRole = '';
  document.getElementById('header-buttons').classList.add('hidden');
  document.getElementById('login-section').classList.remove('hidden');
  document.getElementById('products-section').classList.add('hidden');
  document.getElementById('manager-section').classList.add('hidden');
  document.getElementById('products-body').innerHTML = '';
}

// Load Products
function loadProducts() {
  if (!token) return alert('Login first');

  fetch('/products', { headers: { 'Authorization': 'Bearer ' + token } })
    .then(safeJsonFetch)
    .then(data => {
      const tbody = document.getElementById('products-body');
      tbody.innerHTML = '';

      data.forEach(p => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
          <td><input type="text" value="${p.name}" id="name-${p.id}" /></td>
          <td><input type="number" value="${p.quantity}" id="qty-${p.id}" /></td>
          <td><input type="number" value="${p.price}" id="price-${p.id}" /></td>
          <td>
            ${userRole === 'MANAGER' ? `
              <button onclick="updateProduct('${p.id}')">💾</button>
              <button onclick="deleteProduct('${p.id}')">🗑️</button>
            ` : ''}
          </td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => alert(err.message));
}

// Update product
function updateProduct(id) {
  const name = document.getElementById(`name-${id}`).value;
  const quantity = document.getElementById(`qty-${id}`).value;
  const price = document.getElementById(`price-${id}`).value;

  fetch(`/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ name, quantity, price })
  })
  .then(safeJsonFetch)
  .then(() => loadProducts())
  .catch(err => alert(err.message));
}

// Delete product
function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;

  fetch(`/products/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': 'Bearer ' + token }
  })
  .then(safeJsonFetch)
  .then(() => loadProducts())
  .catch(err => alert(err.message));
}
// Add new product
function addProduct() {
  const name = document.getElementById('new-name').value.trim();
  const quantity = document.getElementById('new-quantity').value;
  const price = document.getElementById('new-price').value;

  if (!name || !quantity || !price) return alert('All fields are required');

  fetch('/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ name, quantity, price })
  })
  .then(safeJsonFetch)
  .then(newProduct => {
    // Add the new product row to the table
    const tbody = document.getElementById('products-body');
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td><input type="text" value="${newProduct.name}" id="name-${newProduct.id}" /></td>
      <td><input type="number" value="${newProduct.quantity}" id="qty-${newProduct.id}" /></td>
      <td><input type="number" value="${newProduct.price}" id="price-${newProduct.id}" /></td>
      <td>
        <button onclick="updateProduct('${newProduct.id}')">💾</button>
        <button onclick="deleteProduct('${newProduct.id}')">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);

    // Clear input fields
    document.getElementById('new-name').value = '';
    document.getElementById('new-quantity').value = '';
    document.getElementById('new-price').value = '';
  })
  .catch(err => alert(err.message));
}


// Toggle Dark/Light Mode
function toggleTheme() {
  const body = document.body;
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark');
    body.classList.add('light');
    localStorage.setItem('theme', 'light');
  }
}
