// PASO 1. DOM: elementos del validador multimodal (Integrante 3).
const inputAlimentoHai = document.querySelector('#input-alimento-hai');
const tipoMuestraHai = document.querySelector('#tipo-muestra-hai');
const btnValidarAlimento = document.querySelector('#btn-validar-alimento');
const panelDiagnosticoHai = document.querySelector('#panel-diagnostico-hai');
const tituloDiagnostico = document.querySelector('#titulo-diagnostico');
const badgeClasificacion = document.querySelector('#badge-clasificacion');
const previewAlimentoHai = document.querySelector('#preview-alimento-hai');
const confianzaAlimento = document.querySelector('#confianza-alimento');
const ingredientesDetectados = document.querySelector('#ingredientes-detectados');
const motivoClasificacion = document.querySelector('#motivo-clasificacion');
const inputCorregirIngrediente = document.querySelector('#input-corregir-ingrediente');
const btnCorregirIngrediente = document.querySelector('#btn-corregir-ingrediente');

const muestrasAlimentos = {
  'ensalada-garbanzos': {
    titulo: 'Bowl de garbanzos, espinaca y palta',
    estado: 'Apto',
    claseBadge: 'badge-apto',
    confianza: '94%',
    ingredientes: ['garbanzos', 'espinaca', 'palta', 'aceite de oliva'],
    motivo: 'Aporta fibra, micronutrientes y grasas saludables alineadas con una dieta equilibrada.'
  },
  'yogurt-griego': {
    titulo: 'Yogurt natural y granola con lactosa',
    estado: 'Consumo moderado',
    claseBadge: 'badge-moderado',
    confianza: '88%',
    ingredientes: ['yogurt con lactosa', 'avena', 'miel'],
    motivo: 'Buena fuente proteica, pero conviene moderar porciones o verificar tolerancia a la lactosa.'
  },
  'snack-ultraprocesado': {
    titulo: 'Snack frito con exceso de sodio y azúcar',
    estado: 'Evitar',
    claseBadge: 'badge-evitar',
    confianza: '91%',
    ingredientes: ['harina refinada', 'aceite vegetal refinado', 'exceso de sodio', 'azúcar añadida'],
    motivo: 'Alto contenido de ingredientes ultraprocesados; conviene priorizar alternativas frescas.'
  }
};

function aplicarClasificacionSegunIngredientes(listaIngredientes, confianzaTexto = '91%') {
  if (!panelDiagnosticoHai) return;
  const textoMinusculas = listaIngredientes.join(', ').toLowerCase();

  let estado = 'Apto';
  let claseBadge = 'badge-apto';
  let motivo = 'Ingredientes compatibles con hábitos alimenticios saludables.';

  if (textoMinusculas.includes('ultraprocesado') || textoMinusculas.includes('exceso de sodio') || textoMinusculas.includes('azúcar añadida')) {
    estado = 'Evitar';
    claseBadge = 'badge-evitar';
    motivo = 'Contiene ingredientes con alto aporte calórico o de sodio/azúcar añadida.';
  } else if (textoMinusculas.includes('lactosa') || textoMinusculas.includes('azúcar')) {
    estado = 'Consumo moderado';
    claseBadge = 'badge-moderado';
    motivo = 'Recomendable ajustar según tus intolerancias o metas calóricas diarias.';
  }

  panelDiagnosticoHai.hidden = false;
  if (badgeClasificacion) {
    badgeClasificacion.textContent = estado;
    badgeClasificacion.className = `badge-estado ${claseBadge}`;
  }
  if (confianzaAlimento) confianzaAlimento.textContent = confianzaTexto;
  if (ingredientesDetectados) ingredientesDetectados.textContent = listaIngredientes.join(', ');
  if (motivoClasificacion) motivoClasificacion.textContent = motivo;
}

if (btnValidarAlimento) {
  btnValidarAlimento.addEventListener('click', function () {
    const archivo = inputAlimentoHai && inputAlimentoHai.files ? inputAlimentoHai.files[0] : null;
    if (archivo && previewAlimentoHai) {
      previewAlimentoHai.src = URL.createObjectURL(archivo);
      previewAlimentoHai.hidden = false;
    } else if (previewAlimentoHai) {
      previewAlimentoHai.hidden = true;
    }

    const clave = tipoMuestraHai ? tipoMuestraHai.value : 'ensalada-garbanzos';
    const muestra = muestrasAlimentos[clave] || muestrasAlimentos['ensalada-garbanzos'];

    if (tituloDiagnostico) {
      tituloDiagnostico.textContent = archivo ? `Foto analizada (${archivo.name})` : muestra.titulo;
    }
    aplicarClasificacionSegunIngredientes(muestra.ingredientes, muestra.confianza);
  });
}

if (btnCorregirIngrediente && inputCorregirIngrediente) {
  btnCorregirIngrediente.addEventListener('click', function () {
    const nuevoIngrediente = inputCorregirIngrediente.value.trim();
    if (!nuevoIngrediente) return;

    const actuales = ingredientesDetectados && ingredientesDetectados.textContent !== '--'
      ? ingredientesDetectados.textContent.split(',').map((s) => s.trim())
      : [];
    actuales.push(nuevoIngrediente);
    aplicarClasificacionSegunIngredientes(actuales, '96% (corregido)');
    inputCorregirIngrediente.value = '';
  });
}

// PASO 2. DOM: elementos del asistente conversacional flotante (Integrante 4).
const btnAbrirChat = document.querySelector('#btn-abrir-chat');
const panelChat = document.querySelector('#panel-chat');
const btnMinimizarChat = document.querySelector('#btn-minimizar-chat');
const btnReiniciarChat = document.querySelector('#btn-reiniciar-chat');
const mensajesChat = document.querySelector('#mensajes-chat');
const chipsChat = document.querySelectorAll('.chip-chat');

const respuestasGuia = {
  inicio: {
    texto: 'Te sugiero empezar en <strong>Perfil de Salud</strong> para registrar tus objetivos, luego revisar tu <strong>Plan Nutricional</strong> y usar <strong>Validar alimento</strong> antes de comer.',
    destino: '#perfil-salud'
  },
  sustitucion: {
    texto: 'Puedes sustituir parte del arroz blanco por quinoa, lentejas o porciones extras de verduras frescas para sumar fibra y saciedad.',
    destino: '#plan-nutricional'
  },
  perfil: {
    texto: 'Te llevo a la sección de <strong>Perfil de Salud</strong>, donde puedes dictar por voz o completar tus preferencias manualmente.',
    destino: '#perfil-salud'
  },
  validar: {
    texto: 'Te llevo a <strong>Validación Rápida de Alimentos</strong> para revisar una etiqueta o plato.',
    destino: '#validador-alimentos'
  }
};

function agregarBurbuja(html, tipo = 'bot') {
  if (!mensajesChat) return;
  const div = document.createElement('div');
  div.className = tipo === 'bot' ? 'burbuja-bot' : 'burbuja-usuario';
  div.innerHTML = html;
  mensajesChat.appendChild(div);
  mensajesChat.scrollTop = mensajesChat.scrollHeight;
}

function iniciarConversacionChat() {
  if (!mensajesChat) return;
  mensajesChat.innerHTML = '';
  agregarBurbuja('¡Hola! Soy tu guía de <strong>Happy Food, Happy Life</strong>. Elige una opción rápida para orientarte.');
}

if (btnAbrirChat && panelChat) {
  btnAbrirChat.addEventListener('click', function () {
    const abierto = !panelChat.hidden;
    panelChat.hidden = abierto;
    btnAbrirChat.setAttribute('aria-expanded', String(!abierto));
    if (!abierto && mensajesChat && mensajesChat.children.length === 0) {
      iniciarConversacionChat();
    }
  });
}

if (btnMinimizarChat && panelChat && btnAbrirChat) {
  btnMinimizarChat.addEventListener('click', function () {
    panelChat.hidden = true;
    btnAbrirChat.setAttribute('aria-expanded', 'false');
  });
}

if (btnReiniciarChat) {
  btnReiniciarChat.addEventListener('click', iniciarConversacionChat);
}

chipsChat.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const clave = chip.dataset.pregunta;
    const etiquetaUsuario = chip.textContent;
    agregarBurbuja(etiquetaUsuario, 'usuario');

    const respuesta = respuestasGuia[clave];
    if (respuesta) {
      agregarBurbuja(respuesta.texto, 'bot');
      const seccion = document.querySelector(respuesta.destino);
      if (seccion) {
        seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

iniciarConversacionChat();

const pestanaGuia = document.querySelector('#pestana-guia');

chipsChat.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const clave = chip.dataset.pregunta;
    const etiquetaUsuario = chip.textContent;
    agregarBurbuja(etiquetaUsuario, 'usuario');

    const respuesta = respuestasGuia[clave];
    if (respuesta) {
      agregarBurbuja(respuesta.texto, 'bot');
      if (pestanaGuia && pestanaGuia.open) {
        pestanaGuia.close();
      }
      const seccion = document.querySelector(respuesta.destino);
      if (seccion) {
        seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});


chipsChat.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const clave = chip.dataset.pregunta;
    const etiquetaUsuario = chip.textContent;
    agregarBurbuja(etiquetaUsuario, 'usuario');

    const respuesta = respuestasGuia[clave];
    if (respuesta) {
      agregarBurbuja(respuesta.texto, 'bot');
      const destinoModal = document.querySelector(respuesta.modalDestino);
      if (destinoModal && typeof destinoModal.showModal === 'function') {
        if (pestanaGuia && pestanaGuia.open) pestanaGuia.close();
        destinoModal.showModal();
      }
    }
  });
});