// PASO 1. DOM: seleccionar elementos del plan nutricional y del motor IA (Integrante 2).
const formulario = document.querySelector('#form-nutricional');
const inputNombre = document.querySelector('#nombre-tarea');
const selectCategoria = document.querySelector('#categoria-tarea');
const selectPrioridad = document.querySelector('#prioridad-tarea');
const contenedorMensajes = document.querySelector('#mensaje-feedback');
const listaTareas = document.querySelector('#lista-tareas');

const gridSugerencias = document.querySelector('#grid-sugerencias');
const resumenPerfilIA = document.querySelector('#resumen-perfil-ia');

// PASO 2. Catálogo de platos con balance nutricional y explicación HAI.
const catalogoSugerencias = [
  {
    id: 'lentejas-limon',
    nombre: 'Lentejas con espinaca y gotas de limón',
    kcal: 360,
    proteina: '21g',
    aptitudes: ['prevencion-anemia', 'vegetariano', 'vegano', 'omnivoro'],
    sinAlergeno: ['lactosa', 'gluten'],
    motivo: 'Alto aporte de hierro no hemo y vitamina C para mejorar su absorción según tu objetivo.'
  },
  {
    id: 'pescado-quinoa',
    nombre: 'Pescado a la plancha con quinoa y brócoli',
    kcal: 410,
    proteina: '32g',
    aptitudes: ['energia', 'equilibrio', 'omnivoro'],
    sinAlergeno: ['lactosa', 'gluten'],
    motivo: 'Combina proteína magra y carbohidratos de absorción lenta para energía sostenida.'
  },
  {
    id: 'bowl-garbanzos',
    nombre: 'Bowl de garbanzos, pepino, tomate y palta',
    kcal: 340,
    proteina: '16g',
    aptitudes: ['bajar-peso', 'vegetariano', 'vegano', 'omnivoro'],
    sinAlergeno: ['lactosa', 'gluten'],
    motivo: 'Rico en fibra y grasas saludables que favorecen la saciedad con aporte calórico moderado.'
  },
  {
    id: 'tofu-verduras',
    nombre: 'Salteado de tofu firme con pimientos y ajonjolí',
    kcal: 330,
    proteina: '22g',
    aptitudes: ['bajar-peso', 'prevencion-anemia', 'vegetariano', 'vegano', 'omnivoro'],
    sinAlergeno: ['lactosa', 'gluten'],
    motivo: 'Buena densidad proteica vegetal y calcio sin lácteos, ideal para mantener el balance diario.'
  },
  {
    id: 'pollo-camote',
    nombre: 'Pechuga de pollo al horno con camote y ensalada',
    kcal: 390,
    proteina: '34g',
    aptitudes: ['energia', 'equilibrio', 'bajar-peso', 'omnivoro'],
    sinAlergeno: ['lactosa', 'gluten'],
    motivo: 'Porción equilibrada de proteína magra, betacarotenos y fibra para comidas principales.'
  }
];

let indicesMostrados = [0, 1, 2];

function obtenerPerfilGuardado() {
  try {
    return JSON.parse(localStorage.getItem('perfilSaludODS3')) || {
      preferencias: 'omnivoro',
      alergias: 'Ninguna',
      objetivo: 'equilibrio'
    };
  } catch (e) {
    return { preferencias: 'omnivoro', alergias: 'Ninguna', objetivo: 'equilibrio' };
  }
}

function esPlatoCompatible(plato, perfil) {
  const alergiaTexto = (perfil.alergias || '').toLowerCase();
  const tieneRestriccion = plato.sinAlergeno.some(
    (ing) => alergiaTexto.includes(ing)
  );
  return !tieneRestriccion;
}

function renderizarSugerencias() {
  if (!gridSugerencias) return;
  const perfil = obtenerPerfilGuardado();

  if (resumenPerfilIA) {
    resumenPerfilIA.textContent = `Perfil: ${perfil.preferencias} · Objetivo: ${perfil.objetivo}`;
  }

  gridSugerencias.innerHTML = '';

  indicesMostrados.forEach((idxCatalogo, slotIndex) => {
    const plato = catalogoSugerencias[idxCatalogo % catalogoSugerencias.length];
    const compatible = esPlatoCompatible(plato, perfil);
    const explicacion = compatible
      ? plato.motivo
      : `${plato.motivo} (Nota: revisa tu alergia "${perfil.alergias}" antes de consumir).`;

    const card = document.createElement('article');
    card.className = 'tarjeta-sugerencia';
    card.innerHTML = `
      <h4>${plato.nombre}</h4>
      <p class="meta-nutricion"><strong>${plato.kcal} kcal</strong> · Proteína: ${plato.proteina}</p>
      <details class="explicacion-ia">
        <summary>¿Por qué este plato?</summary>
        <p>${explicacion}</p>
      </details>
      <button type="button" class="btn-reemplazar" data-slot="${slotIndex}">
        Reemplazar sugerencia
      </button>
    `;
    gridSugerencias.appendChild(card);
  });
}

if (gridSugerencias) {
  gridSugerencias.addEventListener('click', function (evento) {
    const boton = evento.target.closest('.btn-reemplazar');
    if (!boton) return;
    const slot = Number(boton.dataset.slot);
    indicesMostrados[slot] = (indicesMostrados[slot] + 1) % catalogoSugerencias.length;
    renderizarSugerencias();
  });
}

document.addEventListener('perfilSaludActualizado', renderizarSugerencias);
renderizarSugerencias();

// PASO 3. Funciones originales del registro de hábitos / tareas (US02).
function mostrarMensaje(texto, esError = false) {
  if (!contenedorMensajes) return;
  contenedorMensajes.textContent = texto;
  contenedorMensajes.hidden = false;
  contenedorMensajes.className = esError ? 'mensaje error' : 'mensaje exito';
}

function crearElementoTarea(nombre, categoria, prioridad) {
  if (!listaTareas) return;
  const li = document.createElement('li');
  li.className = 'item-tarea';
  li.innerHTML = `
    <div>
      <strong>${nombre}</strong>
      <div class="detalles">Categoría: ${categoria}</div>
    </div>
    <span class="badge">Prioridad: ${prioridad}</span>
  `;
  listaTareas.prepend(li);
}

if (formulario) {
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = inputNombre.value.trim();
    const categoria = selectCategoria.value;
    const prioridad = selectPrioridad.value;

    const camposPendientes = [];
    if (!nombre) camposPendientes.push('Nombre de la tarea');
    if (!categoria) camposPendientes.push('Categoría');
    if (!prioridad) camposPendientes.push('Prioridad');

    if (camposPendientes.length > 0) {
      mostrarMensaje(
        `Por favor, completa los siguientes campos obligatorios: ${camposPendientes.join(', ')}.`,
        true
      );
      return;
    }

    crearElementoTarea(nombre, categoria, prioridad);
    mostrarMensaje('¡Tarea/Hábito registrado con éxito en tu plan nutricional!', false);
    formulario.reset();
  });
}