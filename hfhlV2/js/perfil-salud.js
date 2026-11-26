// PASO 1. DOM: localizar elementos del formulario y controles de voz (Integrante 1).
const formPerfil = document.querySelector('#form-perfil');
const selectPreferencias = document.querySelector('#preferencias');
const selectObjetivo = document.querySelector('#objetivo');
const inputAlergias = document.querySelector('#alergias');
const btnGenerar = document.querySelector('#btn-generar');
const contenedorResultado = document.querySelector('#resultado-plan');
const textoDetallePlan = document.querySelector('#detalle-plan');

const btnVozPerfil = document.querySelector('#btn-voz-perfil');
const estadoVoz = document.querySelector('#estado-voz');
const cajaTranscripcion = document.querySelector('#caja-transcripcion');
const transcripcionEditable = document.querySelector('#transcripcion-editable');
const btnAplicarVoz = document.querySelector('#btn-aplicar-voz');
const btnLimpiarVoz = document.querySelector('#btn-limpiar-voz');

// PASO 2. Validar campos obligatorios para habilitar el botón manual.
function validarFormulario() {
  if (!selectPreferencias || !selectObjetivo || !btnGenerar) return;
  const preferenciaValida = selectPreferencias.value !== '';
  const objetivoValido = selectObjetivo.value !== '';

  if (preferenciaValida && objetivoValido) {
    btnGenerar.removeAttribute('disabled');
  } else {
    btnGenerar.setAttribute('disabled', 'true');
  }
}

// PASO 3. Interpretar frase dictada en lenguaje natural y rellenar campos.
function interpretarDictado(texto) {
  const frase = texto.toLowerCase();

  // Detectar preferencia dietética
  if (frase.includes('vegano') || frase.includes('vegana')) {
    selectPreferencias.value = 'vegano';
  } else if (frase.includes('vegetariano') || frase.includes('vegetariana')) {
    selectPreferencias.value = 'vegetariano';
  } else if (frase.includes('omnivoro') || frase.includes('omnívoro') || frase.includes('todo')) {
    selectPreferencias.value = 'omnivoro';
  }

  // Detectar objetivo de salud
  if (frase.includes('bajar de peso') || frase.includes('adelgazar') || frase.includes('calor')) {
    selectObjetivo.value = 'bajar-peso';
  } else if (frase.includes('anemia') || frase.includes('hierro')) {
    selectObjetivo.value = 'prevencion-anemia';
  } else if (frase.includes('energ')) {
    selectObjetivo.value = 'energia';
  } else if (frase.includes('equilibr')) {
    selectObjetivo.value = 'equilibrio';
  }

  // Detectar alergias o intolerancias comunes
  const alergiasDetectadas = [];
  if (frase.includes('lactosa')) alergiasDetectadas.push('lactosa');
  if (frase.includes('gluten')) alergiasDetectadas.push('gluten');
  if (frase.includes('frutos secos') || frase.includes('maní') || frase.includes('mani')) {
    alergiasDetectadas.push('frutos secos');
  }
  if (frase.includes('mariscos')) alergiasDetectadas.push('mariscos');

  if (alergiasDetectadas.length > 0) {
    inputAlergias.value = alergiasDetectadas.join(', ');
  }

  validarFormulario();
}

// PASO 4. Configurar Web Speech API (con respaldo manual si no está disponible).
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
let reconocimiento = null;
let escuchando = false;

if (SpeechRecognitionAPI && btnVozPerfil) {
  reconocimiento = new SpeechRecognitionAPI();
  reconocimiento.lang = 'es-PE';
  reconocimiento.interimResults = true;
  reconocimiento.continuous = false;

  reconocimiento.addEventListener('start', function () {
    escuchando = true;
    btnVozPerfil.setAttribute('aria-pressed', 'true');
    btnVozPerfil.textContent = '⏹ Detener dictado';
    if (estadoVoz) estadoVoz.textContent = 'Escuchando... habla con claridad.';
    if (cajaTranscripcion) cajaTranscripcion.hidden = false;
  });

  reconocimiento.addEventListener('result', function (evento) {
    let textoCapturado = '';
    for (let i = 0; i < evento.results.length; i++) {
      textoCapturado += evento.results[i][0].transcript;
    }
    if (transcripcionEditable) {
      transcripcionEditable.value = textoCapturado;
    }
  });

  reconocimiento.addEventListener('error', function () {
    if (estadoVoz) {
      estadoVoz.textContent = 'No se pudo capturar audio; puedes escribir o editar abajo.';
    }
    if (cajaTranscripcion) cajaTranscripcion.hidden = false;
  });

  reconocimiento.addEventListener('end', function () {
    escuchando = false;
    btnVozPerfil.setAttribute('aria-pressed', 'false');
    btnVozPerfil.textContent = '🎤 Dictar por voz';
    if (estadoVoz && transcripcionEditable && transcripcionEditable.value.trim()) {
      estadoVoz.textContent = 'Revisa o corrige el texto antes de aplicarlo.';
    } else if (estadoVoz) {
      estadoVoz.textContent = 'Dictado inactivo';
    }
  });

  btnVozPerfil.addEventListener('click', function () {
    if (escuchando) {
      reconocimiento.stop();
    } else {
      reconocimiento.start();
    }
  });
} else if (btnVozPerfil) {
  btnVozPerfil.addEventListener('click', function () {
    if (cajaTranscripcion) cajaTranscripcion.hidden = false;
    if (estadoVoz) {
      estadoVoz.textContent = 'Voz no soportada en este navegador; escribe tu frase para autocompletar.';
    }
  });
}

if (btnAplicarVoz && transcripcionEditable) {
  btnAplicarVoz.addEventListener('click', function () {
    const texto = transcripcionEditable.value.trim();
    if (!texto) return;
    interpretarDictado(texto);
    if (estadoVoz) estadoVoz.textContent = 'Campos autocompletados; revísalos antes de guardar.';
  });
}

if (btnLimpiarVoz && transcripcionEditable) {
  btnLimpiarVoz.addEventListener('click', function () {
    transcripcionEditable.value = '';
    if (estadoVoz) estadoVoz.textContent = 'Transcripción limpiada.';
  });
}

// PASO 5. Eventos manuales y guardado de perfil.
if (selectPreferencias) selectPreferencias.addEventListener('change', validarFormulario);
if (selectObjetivo) selectObjetivo.addEventListener('change', validarFormulario);

if (formPerfil) {
  formPerfil.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const datosPerfil = {
      preferencias: selectPreferencias.value,
      alergias: inputAlergias.value.trim() || 'Ninguna',
      objetivo: selectObjetivo.value
    };

    localStorage.setItem('perfilSaludODS3', JSON.stringify(datosPerfil));

    let recomendacion = `¡Perfil guardado con éxito! Preferencia: ${datosPerfil.preferencias} | Objetivo: ${datosPerfil.objetivo}.`;
    if (datosPerfil.alergias !== 'Ninguna') {
      recomendacion += ` Restricciones consideradas: ${datosPerfil.alergias}.`;
    }

    textoDetallePlan.textContent = recomendacion;
    contenedorResultado.removeAttribute('hidden');

    // Notificar a plan-nutricional.js para actualizar recomendaciones explicables
    document.dispatchEvent(new CustomEvent('perfilSaludActualizado', { detail: datosPerfil }));
  });
}