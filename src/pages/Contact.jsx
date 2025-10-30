import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', correo: '', mensaje: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'Nombre es obligatorio';
    if (!form.correo.trim()) e.correo = 'Correo es obligatorio';
    else if (!/^\S+@\S+\.\S+$/.test(form.correo)) e.correo = 'Formato de correo inválido';
    if (!form.mensaje.trim()) e.mensaje = 'Mensaje es obligatorio';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSuccess(true);
    } else setSuccess(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Nombre</label>
        <input aria-label="nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})}/>
        {errors.nombre && <div role="alert">{errors.nombre}</div>}
      </div>
      <div>
        <label>Correo</label>
        <input aria-label="correo" value={form.correo} onChange={e => setForm({...form, correo: e.target.value})}/>
        {errors.correo && <div role="alert">{errors.correo}</div>}
      </div>
      <div>
        <label>Mensaje</label>
        <textarea aria-label="mensaje" value={form.mensaje} onChange={e => setForm({...form, mensaje: e.target.value})}/>
        {errors.mensaje && <div role="alert">{errors.mensaje}</div>}
      </div>
      <button type="submit">Enviar</button>
      {success && <div>Mensaje enviado</div>}
    </form>
  );
}
