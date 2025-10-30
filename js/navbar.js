const navbarHTML = `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a href="#" class="navbar-brand" data-route="home">PetsOnline</a>
    <div>
      <a href="#" data-route="home">Inicio</a>
      <a href="#" data-route="listado">Listado</a>
      <a href="#" data-route="contacto">Contacto</a>
      <a href="#" data-route="carrito">🛒 Carrito</a>
    </div>
    <span class="badge bg-light text-dark ms-2" id="contador">0</span>
  </div>
</nav>
`;
document.getElementById('navbar').innerHTML = navbarHTML;

// Estado global del contador
const GlobalState = {
  counter: 0,
  update() {
    document.getElementById('contador').textContent = this.counter;
  }
};
