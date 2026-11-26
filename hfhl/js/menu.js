// PASO 1. DOM: localizar elementos del menú y modales.
const botonMenu = document.querySelector('#boton-menu');
const navegacion = document.querySelector('#navegacion');
const textoMenu = document.querySelector('#texto-menu');
const submenu = document.querySelector('#resolver');
const marcaEnlace = document.querySelector('.marca');

const btnFlotantePlato = document.querySelector('#btn-flotante-plato');
const modalSubida = document.querySelector('#modalSubida');
const modalAnalisis = document.querySelector('#modalAnalisis');
const btnAnalizarPlato = document.querySelector('#btn-analizar-plato');
const btnCancelarModal = document.querySelector('#btn-cancelar-modal');
const btnCerrarAnalisis = document.querySelector('#btn-cerrar-analisis');
const inputFotoPlato = document.querySelector('#input-foto-plato');
const imgResultadoPlato = document.querySelector('#img-resultado-plato');

// PASO 2. Límite de pantalla móvil coincidente con CSS.
const pantallaMovil = window.matchMedia('(max-width: 600px)');

// PASO 3. Abrir o cerrar el menú principal.
function cambiarMenu(abrir) {
  if (!navegacion || !botonMenu || !textoMenu) return;
  navegacion.hidden = pantallaMovil.matches && !abrir;
  botonMenu.setAttribute('aria-expanded', String(abrir));
  botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  textoMenu.textContent = abrir ? 'Cerrar' : 'Menú';

  if (!abrir && submenu) {
    submenu.open = false;
  }
}

// PASO 4. Eventos de clic y teclado en el menú.
if (botonMenu) {
  botonMenu.addEventListener('click', function () {
    const estaAbierto = botonMenu.getAttribute('aria-expanded') === 'true';
    cambiarMenu(!estaAbierto);
  });
}

if (navegacion) {
  navegacion.addEventListener('click', function (evento) {
    const enlace = evento.target.closest('a');
    if (!enlace) return;

    cambiarMenu(false);

    const ruta = enlace.getAttribute('href');
    const destino = ruta && ruta.startsWith('#') ? document.querySelector(ruta) : null;
    if (destino) {
      destino.focus({ preventScroll: true });
    }
  });
}

if (marcaEnlace) {
  marcaEnlace.addEventListener('click', function () {
    cambiarMenu(false);
    const inicio = document.querySelector('#inicio');
    if (inicio) inicio.focus({ preventScroll: true });
  });
}

document.addEventListener('keydown', function (evento) {
  if (evento.key !== 'Escape') return;

  if (pantallaMovil.matches && navegacion && !navegacion.hidden) {
    cambiarMenu(false);
    if (botonMenu) botonMenu.focus();
  } else if (submenu && submenu.open) {
    submenu.open = false;
    const summary = submenu.querySelector('summary');
    if (summary) summary.focus();
  }
});

function ajustarPantalla() {
  if (!navegacion || !botonMenu) return;
  const focoEstabaEnNavegacion = navegacion.contains(document.activeElement);
  const focoEstabaEnBoton = document.activeElement === botonMenu;
  cambiarMenu(false);

  if (pantallaMovil.matches && focoEstabaEnNavegacion) {
    botonMenu.focus();
  } else if (!pantallaMovil.matches && focoEstabaEnBoton) {
    const primerEnlace = navegacion.querySelector('a');
    if (primerEnlace) primerEnlace.focus();
  }
}

pantallaMovil.addEventListener('change', ajustarPantalla);
ajustarPantalla();

// PASO 5. Eventos de los modales de subida y análisis de plato.
if (btnFlotantePlato && modalSubida) {
  btnFlotantePlato.addEventListener('click', function () {
    modalSubida.showModal();
  });
}

if (btnCancelarModal && modalSubida) {
  btnCancelarModal.addEventListener('click', function () {
    modalSubida.close();
  });
}

if (btnAnalizarPlato && modalSubida && modalAnalisis) {
  btnAnalizarPlato.addEventListener('click', function () {
    const archivo = inputFotoPlato && inputFotoPlato.files ? inputFotoPlato.files[0] : null;
    if (archivo && imgResultadoPlato) {
      imgResultadoPlato.src = URL.createObjectURL(archivo);
    }
    modalSubida.close();
    modalAnalisis.showModal();
  });
}

if (btnCerrarAnalisis && modalAnalisis) {
  btnCerrarAnalisis.addEventListener('click', function () {
    modalAnalisis.close();
  });
}

// PASO 6. Mini-pestañas superpuestas con devolución de foco (Accesibilidad).
const botonesAbrirPestana = document.querySelectorAll('.btn-abrir-pestana');
let ultimoBotonActivador = null;

botonesAbrirPestana.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const idDialogo = boton.getAttribute('data-target');
    const dialogo = idDialogo ? document.getElementById(idDialogo) : null;
    if (dialogo && typeof dialogo.showModal === 'function') {
      ultimoBotonActivador = boton;
      dialogo.showModal();
      const botonCerrar = dialogo.querySelector('.btn-cerrar-pestana');
      if (botonCerrar) botonCerrar.focus();
    }
  });
});

document.querySelectorAll('.mini-pestana').forEach(function (dialogo) {
  const botonCerrar = dialogo.querySelector('.btn-cerrar-pestana');
  if (botonCerrar) {
    botonCerrar.addEventListener('click', function () {
      dialogo.close();
    });
  }

  dialogo.addEventListener('click', function (evento) {
    if (evento.target === dialogo) {
      dialogo.close();
    }
  });

  dialogo.addEventListener('close', function () {
    if (ultimoBotonActivador) {
      ultimoBotonActivador.focus();
      ultimoBotonActivador = null;
    }
  });
});