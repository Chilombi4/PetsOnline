function renderListado() {
  const content = `
    <h2>Listado de Productos</h2>
    <div class="mb-3" id="filterButtons"></div>
    <div class="row" id="productos"></div>
  `;
  document.getElementById('app-content').innerHTML = content;
  renderFilters();
  renderProductos('Todos');
}

function renderFilters() {
  const categorias = ['Todos', ...new Set(PRODUCTS.map(p => p.categoria))];
  const filterContainer = document.getElementById('filterButtons');
  filterContainer.innerHTML = categorias.map(cat =>
    `<button class="btn btn-outline-secondary btn-sm filtro" data-cat="${cat}">${cat}</button>`
  ).join(' ');

  document.querySelectorAll('.filtro').forEach(btn => {
    btn.addEventListener('click', e => {
      renderProductos(e.target.dataset.cat);
      document.querySelectorAll('.filtro').forEach(b => b.classList.remove('btn-secondary'));
      e.target.classList.add('btn-secondary');
    });
  });
}

function renderProductos(categoria) {
  const contenedor = document.getElementById('productos');
  contenedor.innerHTML = '';
  const filtrados = categoria === 'Todos'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.categoria === categoria);

  filtrados.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-3';
    col.innerHTML = `
      <div class="card h-100">
        <img src="${p.imagen}" class="card-img-top" alt="${p.nombre}" style="height:200px;object-fit:cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.nombre}</h5>
          <p class="card-text">Precio: $${p.precio}</p>
          <div class="mt-auto">
            <button class="btn btn-primary btn-sm agregar" data-id="${p.id}">Agregar</button>
          </div>
        </div>
      </div>
    `;
    contenedor.appendChild(col);
  });

  document.querySelectorAll('.agregar').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = parseInt(e.target.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      Cart.add(product);
    });
  });
}



