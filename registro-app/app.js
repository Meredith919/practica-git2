const form = document.getElementById('registroForm');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const usuario = document.getElementById('usuario').value.trim();
  const contraseña = document.getElementById('contraseña').value.trim();

  if (!usuario || !contraseña) {
    mensaje.textContent = 'Por favor completa todos los campos.';
    mensaje.style.color = '#d72b2b';
    return;
  }

  mensaje.textContent = `¡Hola ${usuario}! Has iniciado sesión correctamente.`; 
  mensaje.style.color = '#0b7d3f';
});
