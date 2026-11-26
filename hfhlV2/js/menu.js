// PASO 1. DOM: menú responsive y mini-pestañas superpuestas.
const botonMenu = document.querySelector('#boton-menu');
const navegacion = document.querySelector('#navegacion');
const textoMenu = document.querySelector('#texto-menu');
const marcaEnlace = document.querySelector('.marca');

const pantallaMovil = window.matchMedia('(max-width: 600px)');

function cambiarMenu(abrir) {
  if (!navegacion || !botonMenu || !textoMenu) return;
  navegacion.hidden = pantallaMovil.matches && !abrir;
  botonMenu.setAttribute('aria-expanded', String(abrir));
  botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  textoMenu.textContent = abrir ? 'Cerrar' : 'Menú';
}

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
  });
}

if (marcaEnlace) {
  marcaEnlace.addEventListener('click', function () {
    cambiarMenu(false);
  });
}

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && pantallaMovil.matches && navegacion && !navegacion.hidden) {
    cambiarMenu(false);
    if (botonMenu) botonMenu.focus();
  }
});

function ajustarPantalla() {
  if (!navegacion || !botonMenu) return;
  cambiarMenu(false);
}
pantallaMovil.addEventListener('change', ajustarPantalla);
ajustarPantalla();

// PASO 2. Control de las 4 mini-pestañas superpuestas con devolución de foco.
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

// PASO 3. Botón flotante central inferior: 10 platos, archivo y cámara móvil.
const platosRapidos = {
  'ensalada-cesar': {
    nombre: 'Ensalada César con Pollo',
    nutrientes: '350 kcal · Proteínas: 25g · Grasas: 15g',
    consejo: 'Buena fuente de proteínas magras. Modera el aderezo para mantenerla ligera.',
    imagen: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&auto=format&fit=crop&q=80'
  },
  'bowl-quinoa': {
    nombre: 'Bowl de Quinoa y Verduras',
    nutrientes: '310 kcal · Carbohidratos complejos: 45g · Fibra: 8g',
    consejo: 'Aporta energía sostenida y aminoácidos esenciales para todo el día.',
    imagen: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80'
  },
  'guiso-lentejas': {
    nombre: 'Guiso de Lentejas Andino',
    nutrientes: '380 kcal · Hierro: Alto · Proteínas vegetales: 20g',
    consejo: 'Rico en hierro y fibra; acompáñalo con limón para potenciar la absorción de hierro.',
    imagen: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop&q=80'
  },
  'pescado-plancha': {
    nombre: 'Pescado a la Plancha con Arroz Integral',
    nutrientes: '400 kcal · Omega 3: Alto · Proteínas: 30g',
    consejo: 'Favorece la salud cardiovascular y aporta carbohidratos de digestión lenta.',
    imagen: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80'
  },
  'avena-frutas': {
    nombre: 'Bowl de Avena con Frutas y Chía',
    nutrientes: '280 kcal · Fibra soluble: Alta · Antioxidantes: Sí',
    consejo: 'Ideal para desayuno o media tarde por su efecto saciante y aporte de fibra.',
    imagen: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&auto=format&fit=crop&q=80'
  },
  'tortilla-espinaca': {
    nombre: 'Tortilla de Espinacas',
    nutrientes: '220 kcal · Proteína: 14g · Vitaminas A y C',
    consejo: 'Opción ligera y rica en micronutrientes esenciales.',
    imagen: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80'
  },
  'pechuga-brocoli': {
    nombre: 'Pechuga Asada con Brócoli',
    nutrientes: '300 kcal · Proteínas: 35g · Carbohidratos: Bajos',
    consejo: 'Excelente aporte proteico combinado con antioxidantes vegetales.',
    imagen: 'https://images.unsplash.com/photo-1604908176997-125f2596f3ed?w=600&auto=format&fit=crop&q=80'
  },
  'salmon-esparragos': {
    nombre: 'Salmón al Horno con Espárragos',
    nutrientes: '420 kcal · Omega 3: Muy alto · Proteínas: 32g',
    consejo: 'Grasas saludables que apoyan el bienestar cardiovascular y cerebral.',
    imagen: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80'
  },
  'sopa-verduras': {
    nombre: 'Sopa de Verduras Casera',
    nutrientes: '150 kcal · Hidratación: Alta · Fibra: 6g',
    consejo: 'Ligera, hidratante y rica en vitaminas de vegetales variados.',
    imagen: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=80'
  },
  'pasta-integral': {
    nombre: 'Pasta Integral con Tomate y Albahaca',
    nutrientes: '360 kcal · Carbohidratos complejos: 60g · Fibra: 7g',
    consejo: 'Libera energía gradualmente; suma una porción de vegetales frescos.',
    imagen: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&auto=format&fit=crop&q=80'
  }
};

const btnFlotantePlato = document.querySelector('#btn-flotante-plato');
const modalSubida = document.querySelector('#modalSubida');
const modalAnalisis = document.querySelector('#modalAnalisis');
const selectPlatoRapido = document.querySelector('#select-plato-rapido');
const inputFotoPlato = document.querySelector('#input-foto-plato');
const btnTomarFotoMovil = document.querySelector('#btn-tomar-foto-movil');
const inputCamaraMovil = document.querySelector('#input-camara-movil');
const btnAnalizarPlato = document.querySelector('#btn-analizar-plato');
const btnCancelarModal = document.querySelector('#btn-cancelar-modal');
const btnVolverMenuPlato = document.querySelector('#btn-volver-menu-plato');
const btnCerrarAnalisis = document.querySelector('#btn-cerrar-analisis');

const nombrePlatoResultado = document.querySelector('#nombre-plato-resultado');
const imgResultadoPlato = document.querySelector('#img-resultado-plato');
const nutrientesPlatoResultado = document.querySelector('#nutrientes-plato-resultado');
const consejoPlatoResultado = document.querySelector('#consejo-plato-resultado');

function mostrarResultadoPlato(plato) {
  if (nombrePlatoResultado) nombrePlatoResultado.textContent = plato.nombre;
  if (imgResultadoPlato) imgResultadoPlato.src = plato.imagen;
  if (nutrientesPlatoResultado) nutrientesPlatoResultado.innerHTML = `<strong>${plato.nutrientes}</strong>`;
  if (consejoPlatoResultado) consejoPlatoResultado.innerHTML = `<em>Consejo amigable:</em> ${plato.consejo}`;
  if (modalSubida && modalSubida.open) modalSubida.close();
  if (modalAnalisis) modalAnalisis.showModal();
}

if (btnFlotantePlato && modalSubida) {
  btnFlotantePlato.addEventListener('click', function () {
    modalSubida.showModal();
  });
}

if (btnTomarFotoMovil && inputCamaraMovil) {
  btnTomarFotoMovil.addEventListener('click', function () {
    inputCamaraMovil.click();
  });
}

if (inputCamaraMovil) {
  inputCamaraMovil.addEventListener('change', function () {
    const foto = inputCamaraMovil.files ? inputCamaraMovil.files[0] : null;
    if (!foto) return;
    mostrarResultadoPlato({
      nombre: 'Plato capturado con cámara',
      nutrientes: '360 kcal estimadas · Proteínas: 22g · Fibra: 7g',
      consejo: 'Buena elección casera. Procura incluir mitad del plato con vegetales frescos.',
      imagen: URL.createObjectURL(foto)
    });
  });
}

if (btnAnalizarPlato) {
  btnAnalizarPlato.addEventListener('click', function () {
    const archivo = inputFotoPlato && inputFotoPlato.files ? inputFotoPlato.files[0] : null;
    const clavePlato = selectPlatoRapido ? selectPlatoRapido.value : '';

    if (clavePlato && platosRapidos[clavePlato]) {
      mostrarResultadoPlato(platosRapidos[clavePlato]);
    } else if (archivo) {
      mostrarResultadoPlato({
        nombre: `Plato analizado (${archivo.name})`,
        nutrientes: '340 kcal estimadas · Proteínas: 20g · Carbohidratos complejos: 42g',
        consejo: '¡Gran paso al revisar tus comidas! Acompáñalo con agua natural.',
        imagen: URL.createObjectURL(archivo)
      });
    } else {
      mostrarResultadoPlato(platosRapidos['bowl-quinoa']);
    }
  });
}

if (btnCancelarModal && modalSubida) {
  btnCancelarModal.addEventListener('click', function () {
    modalSubida.close();
  });
}

if (btnVolverMenuPlato && modalAnalisis && modalSubida) {
  btnVolverMenuPlato.addEventListener('click', function () {
    modalAnalisis.close();
    modalSubida.showModal();
  });
}

if (btnCerrarAnalisis && modalAnalisis) {
  btnCerrarAnalisis.addEventListener('click', function () {
    modalAnalisis.close();
  });
}