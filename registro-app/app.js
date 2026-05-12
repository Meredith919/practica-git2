const form = document.getElementById('registroForm');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const edad = document.getElementById('edad').value.trim();
  const telefono = document.getElementById('telefono').value.trim();

  if (!nombre || !edad || !telefono) {
    mensaje.textContent = 'Por favor completa todos los campos.';
    mensaje.style.color = '#d72b2b';
    return;
  }

  mensaje.textContent = `¡Hola ${nombre}! Tu edad es ${edad} y tu teléfono es ${telefono}.`; 
  mensaje.style.color = '#0b7d3f';
});
