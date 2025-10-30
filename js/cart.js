// js/cart.js
const Cart = {
  items: [],

  add(product) {
    const existing = this.items.find(p => p.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
    this.updateCounter();
  },

  remove(productId) {
    this.items = this.items.filter(p => p.id !== productId);
    this.updateCounter();
    this.render();
  },

  updateCounter() {
    GlobalState.counter = this.items.reduce((acc, p) => acc + p.qty, 0);
    GlobalState.update();
  },

  render() {
    const app = document.getElementById('app-content');
    app.innerHTML = `
      <h2>Carrito de Compras</h2>
      <div id="cart-container" class="mt-3"></div>
    `;
    const container = document.getElementById('cart-container');

    if (this.items.length === 0) {
      container.innerHTML = `<p class="text-muted">Tu carrito está vacío 🛒</p>`;
      return;
    }

    this.items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'd-flex align-items-center border-bottom py-2';
      div.innerHTML = `
        <img src="${item.imagen}" alt="${item.nombre}" width="60" height="60" class="me-3 rounded">
        <div class="flex-grow-1">
          <strong>${item.nombre}</strong><br>
          <small>$${item.precio} x ${item.qty}</small>
        </div>
        <button class="btn btn-sm btn-danger" data-id="${item.id}">Eliminar</button>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = parseInt(e.target.dataset.id);
        this.remove(id);
      });
    });
  }
};
