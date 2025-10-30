function renderHome() {
  document.getElementById('app-content').innerHTML = `
    <h2>Bienvenido a PetsOnline</h2>
    <p>Aplicación de ejemplo adaptada a los requisitos de la Evaluación Sumativa Nº2.</p>
    <ul>
      <li>Navegación entre páginas sin recargar</li>
      <li>Listado de productos con filtros</li>
      <li>Carrito de compras funcional</li>
      <li>Validación de correo institucional (@duocuc.cl)</li>
    </ul>
  `;
}

function navigateTo(route) {
  if (route === 'home') renderHome();
  if (route === 'listado') renderListado();
  if (route === 'contacto') renderContacto();
  if (route === 'carrito') Cart.render();
}

window.addEventListener('DOMContentLoaded', () => {
  renderHome();

  document.querySelectorAll('[data-route]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const route = e.target.dataset.route;
      navigateTo(route);
    });
  });
});

