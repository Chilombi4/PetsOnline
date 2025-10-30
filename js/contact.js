// Renderiza el formulario de contacto con validación de correo institucional
function renderContacto() {
  const content = `
    <h2>Contacto</h2>
    <form id="contactForm" novalidate>
      <div class="mb-3">
        <label class="form-label">Nombre</label>
        <input type="text" id="nombre" class="form-control" required>
        <div class="text-danger" id="err-nombre"></div>
      </div>
      <div class="mb-3">
        <label class="form-label">Correo institucional</label>
        <input type="email" id="correo" class="form-control" placeholder="tu.nombre@duocuc.cl" required>
        <div class="text-danger" id="err-correo"></div>
      </div>
      <div class="mb-3">
        <label class="form-label">Mensaje</label>
        <textarea id="mensaje" class="form-control" rows="3" required></textarea>
        <div class="text-danger" id="err-mensaje"></div>
      </div>
      <button class="btn btn-primary" type="submit">Enviar</button>
    </form>
    <div class="alert alert-success mt-3 d-none" id="successMsg">
      Mensaje enviado correctamente. ¡Gracias!
    </div>
  `;
  document.getElementById('app-content').innerHTML = content;

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    let valid = true;
    document.getElementById('err-nombre').textContent = '';
    document.getElementById('err-correo').textContent = '';
    document.getElementById('err-mensaje').textContent = '';
    document.getElementById('successMsg').classList.add('d-none');

    if (!nombre) { document.getElementById('err-nombre').textContent = 'Nombre es obligatorio'; valid = false; }
    if (!correo) {
      document.getElementById('err-correo').textContent = 'Correo es obligatorio';
      valid = false;
    } else if (!/^[A-Za-z0-9._%+-]+@duocuc\.cl$/.test(correo)) {
      document.getElementById('err-correo').textContent = 'Debe ser correo institucional (@duocuc.cl)';
      valid = false;
    }
    if (!mensaje) { document.getElementById('err-mensaje').textContent = 'Mensaje es obligatorio'; valid = false; }

    if (valid) {
      document.getElementById('successMsg').classList.remove('d-none');
      e.target.reset();
    }
  });
}

