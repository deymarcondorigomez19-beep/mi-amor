// Inicializar animaciones al hacer scroll (AOS)
AOS.init({
  duration: 800,
  once: true
});

// ==========================================
// 1. LISTA DE CANCIONES MP3 (Nombres exactos de la carpeta "music/")
// ==========================================
const canciones = [
  {
    titulo: "Aún Sin Corazón Te Puedo Amar - Ayra Bolivia",
    archivo: "music/AUN SIN CORAZON TE PUEDO AMAR.mp3",
    alerta: "“dame tu mano, jamas te dejare te lo juro amor mio...”"
  },
  {
    titulo: "AMOR ETERNO",
    archivo: "music/Amor eterno - Bonanza Lyrics español.mp3",
    alerta: "“cuando mas me necesites, cuando mas yo te haga falta, contaras siempre conmigo como te lo he prometido”"
  },
  {
    titulo: "LA PROMESA",
    archivo: "music/La Promesa - Bonanza [Letra].mp3"
  },
  {
    titulo: "AMOR SALVAJE",
    archivo: "music/Chaqueño Palavecino - Amor Salvaje.mp3"
  },
  {
    titulo: "Saya sensual",
    archivo: "music/SAYA SENSUAL - KJARKAS LETRA.mp3"
  },
  {
    titulo: "Secreto amor",
    archivo: "music/SECRETO AMOR - PROYECCIÓN LETRA.mp3"
  }
];

let indiceActual = 0;
let estaSonando = false;
let temporizadorAlerta = null;

const audio = document.getElementById("reproductor-audio");
const textoCancion = document.getElementById("cancion-actual");
const btnPlay = document.getElementById("btn-play");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");
const listaContenedor = document.getElementById("lista-canciones");

const alertaCancion = document.getElementById("alerta-cancion");
const alertaTitulo = document.getElementById("alerta-titulo");
const alertaFrase = document.getElementById("alerta-frase");
const btnCerrarAlerta = document.getElementById("cerrar-alerta");

function mostrarAlertaCancion(cancion) {
  if (!cancion.alerta) {
    alertaCancion.classList.remove("visible");
    return;
  }

  alertaTitulo.textContent = `💖 ${cancion.titulo}`;
  alertaFrase.textContent = cancion.alerta;
  alertaCancion.classList.add("visible");

  clearTimeout(temporizadorAlerta);
  temporizadorAlerta = setTimeout(() => {
    alertaCancion.classList.remove("visible");
  }, 7000);
}

btnCerrarAlerta.addEventListener("click", () => {
  alertaCancion.classList.remove("visible");
  clearTimeout(temporizadorAlerta);
  alertaActivaPorVideo = false;
});

function cargarCancion(indice) {
  indiceActual = indice;
  const cancion = canciones[indiceActual];
  audio.src = encodeURI(cancion.archivo);
  textoCancion.textContent = cancion.titulo;
  renderizarLista();
}

function reproducirAudio() {
  audio.play().then(() => {
    btnPlay.textContent = "⏸";
    estaSonando = true;
  }).catch(() => {
    btnPlay.textContent = "▶";
    estaSonando = false;
  });
}

function pausarAudio() {
  audio.pause();
  btnPlay.textContent = "▶";
  estaSonando = false;
}

function reproducirPausar() {
  if (estaSonando) {
    pausarAudio();
  } else {
    reproducirAudio();
  }
}

function renderizarLista() {
  listaContenedor.innerHTML = "";
  canciones.forEach((cancion, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "item-cancion" + (i === indiceActual ? " activa" : "");
    btn.textContent = cancion.titulo;
    btn.addEventListener("click", () => {
      cargarCancion(i);
      reproducirAudio();
      mostrarAlertaCancion(cancion);
    });
    listaContenedor.appendChild(btn);
  });
}

btnPlay.addEventListener("click", () => {
  reproducirPausar();
  if (estaSonando) {
    mostrarAlertaCancion(canciones[indiceActual]);
  }
});

btnAnterior.addEventListener("click", () => {
  const nuevoIndice = (indiceActual - 1 + canciones.length) % canciones.length;
  cargarCancion(nuevoIndice);
  reproducirAudio();
  mostrarAlertaCancion(canciones[nuevoIndice]);
});

btnSiguiente.addEventListener("click", () => {
  const nuevoIndice = (indiceActual + 1) % canciones.length;
  cargarCancion(nuevoIndice);
  reproducirAudio();
  mostrarAlertaCancion(canciones[nuevoIndice]);
});

audio.addEventListener("ended", () => {
  const siguiente = (indiceActual + 1) % canciones.length;
  cargarCancion(siguiente);
  reproducirAudio();
  mostrarAlertaCancion(canciones[siguiente]);
});

cargarCancion(0);

// ==========================================
// 2. CONFETI Y PANTALLA DE BIENVENIDA
// ==========================================
function lanzarConfeti() {
  confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#3b82f6', '#f5c542', '#ffffff', '#60a5fa']
  });
}

const pantallaBienvenida = document.getElementById("pantalla-bienvenida");
document.getElementById("btn-abrir").addEventListener("click", () => {
  pantallaBienvenida.classList.add("oculto");
  lanzarConfeti();
  reproducirAudio();
  mostrarAlertaCancion(canciones[indiceActual]);
});

document.getElementById("btn-confeti").addEventListener("click", lanzarConfeti);

// ==========================================
// 3. BOTÓN PEDIR BESO + VIDEO CORTO SIN BUCLE
// ==========================================
const btnPedirBeso = document.getElementById("btn-pedir-beso");
const modalBeso = document.getElementById("modal-beso");
const videoBeso = document.getElementById("video-beso");
const btnCerrarBeso = document.getElementById("cerrar-beso");

let musicaEstabaSonandoAntesDelBeso = false;

function cerrarModalBeso(reanudarMusica = true) {
  modalBeso.classList.remove("abierto");
  modalBeso.setAttribute("aria-hidden", "true");
  videoBeso.pause();
  videoBeso.currentTime = 0;

  if (reanudarMusica && musicaEstabaSonandoAntesDelBeso) {
    reproducirAudio();
  }
  musicaEstabaSonandoAntesDelBeso = false;
}

btnPedirBeso.addEventListener("click", () => {
  musicaEstabaSonandoAntesDelBeso = estaSonando;
  if (estaSonando) {
    pausarAudio();
  }

  lanzarConfeti();
  modalBeso.classList.add("abierto");
  modalBeso.setAttribute("aria-hidden", "false");

  videoBeso.currentTime = 0;
  videoBeso.play().catch(() => {});
});

videoBeso.addEventListener("ended", () => {
  cerrarModalBeso(true);
});

btnCerrarBeso.addEventListener("click", () => {
  cerrarModalBeso(true);
});

modalBeso.addEventListener("click", (e) => {
  if (e.target === modalBeso) {
    cerrarModalBeso(true);
  }
});

// ==========================================
// 4. DOS VIDEOS ESPECIALES + ALERTA DURANTE TODO EL VIDEO
// ==========================================
const botonesVideoEspecial = document.querySelectorAll(".btn-video-especial");
const modalVideoEspecial = document.getElementById("modal-video-especial");
const reproductorVideoEspecial = document.getElementById("reproductor-video-especial");
const tituloVideoEspecial = document.getElementById("titulo-video-especial");
const btnCerrarVideoEspecial = document.getElementById("cerrar-video-especial");

let musicaSonandoAntesDeVideo = false;
let alertaActivaPorVideo = false;

function mostrarAlertaVideo(titulo, frase) {
  if (!frase) {
    ocultarAlertaVideo();
    return;
  }

  clearTimeout(temporizadorAlerta);
  alertaTitulo.textContent = `💌 ${titulo}`;
  alertaFrase.textContent = frase;
  alertaCancion.classList.add("visible");
  alertaActivaPorVideo = true;
}

function ocultarAlertaVideo() {
  alertaActivaPorVideo = false;
  alertaCancion.classList.remove("visible");
}

function cerrarModalVideoEspecial(reanudarMusica = true) {
  modalVideoEspecial.classList.remove("abierto");
  modalVideoEspecial.setAttribute("aria-hidden", "true");
  reproductorVideoEspecial.pause();
  reproductorVideoEspecial.currentTime = 0;
  reproductorVideoEspecial.removeAttribute("src");
  reproductorVideoEspecial.load();

  ocultarAlertaVideo();

  if (reanudarMusica && musicaSonandoAntesDeVideo) {
    reproducirAudio();
  }
  musicaSonandoAntesDeVideo = false;
}

botonesVideoEspecial.forEach((boton) => {
  boton.addEventListener("click", () => {
    const rutaVideo = boton.getAttribute("data-video");
    const titulo = boton.getAttribute("data-titulo");
    const alerta = boton.getAttribute("data-alerta");

    musicaSonandoAntesDeVideo = estaSonando;
    if (estaSonando) {
      pausarAudio();
    }

    tituloVideoEspecial.textContent = titulo;
    reproductorVideoEspecial.src = rutaVideo;
    reproductorVideoEspecial.currentTime = 0;

    modalVideoEspecial.classList.add("abierto");
    modalVideoEspecial.setAttribute("aria-hidden", "false");

    mostrarAlertaVideo(titulo, alerta);

    reproductorVideoEspecial.play().catch(() => {});
  });
});

reproductorVideoEspecial.addEventListener("ended", () => {
  cerrarModalVideoEspecial(true);
});

btnCerrarVideoEspecial.addEventListener("click", () => {
  cerrarModalVideoEspecial(true);
});

modalVideoEspecial.addEventListener("click", (e) => {
  if (e.target === modalVideoEspecial) {
    cerrarModalVideoEspecial(true);
  }
});
