/* =========================================================
   MOMIOS RAID · VERSIÓN 2
   Mejoras de usabilidad según las 10 heurísticas de Jakob Nielsen.
   Va DESPUÉS de web.js. Cada bloque indica la heurística (H1…H10).
   ========================================================= */

const paginaV2 = document.body.dataset.pagina;

// Nombre de cada página para las migas de pan
const NOMBRES = {
    "quienes-somos": "Quiénes somos", "edicion-2027": "Edición 2027 marzo", "edicion-2027-octubre": "Edición 2027 octubre", "inscripciones": "Inscripciones",
    "preguntas": "Preguntas frecuentes", "normas": "Normas de participación", "momiostv": "MomiosTV",
    "galeria": "Galería", "contacto": "Contacto", "aviso-legal": "Aviso legal",
    "privacidad": "Política de privacidad", "gracias": "Mensaje enviado", "error": "Página no encontrada",
    "cookies": "Política de cookies"
};


/* ---------- H1 · Estado: barra de progreso de lectura ---------- */
const barraLectura = document.createElement("div");
barraLectura.className = "progreso-lectura";
barraLectura.setAttribute("aria-hidden", "true");
document.body.appendChild(barraLectura);


/* ---------- H3 · Control: botón "volver arriba" ---------- */
const botonArriba = document.createElement("button");
botonArriba.className = "volver-arriba";
botonArriba.type = "button";
botonArriba.setAttribute("aria-label", "Volver arriba");
botonArriba.textContent = "↑";
botonArriba.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
document.body.appendChild(botonArriba);


/* ---------- H6 · Reconocer: barra fija de reserva en el móvil ---------- */
let barraReserva = null;
if (paginaV2 !== "inscripciones" && paginaV2 !== "gracias") {
    barraReserva = document.createElement("div");
    barraReserva.className = "barra-reserva";
    barraReserva.innerHTML =
        "<p><strong>12–18 marzo 2027</strong>Desde 2.100 € · 2 momios + coche</p>" +
        '<a class="boton boton-naranja boton-pequeno" href="inscripciones.html">Inscríbete</a>';
    document.body.appendChild(barraReserva);
}

// Un solo "escuchador" de scroll para las tres cosas de arriba
function alHacerScroll() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    barraLectura.style.width = (total > 0 ? window.scrollY / total * 100 : 0) + "%";
    botonArriba.classList.toggle("visible", window.scrollY > 600);
    if (barraReserva) {
        // Aparece al bajar, y se esconde si ya se ve otro botón de reservar en pantalla
        const otroVisible = [...document.querySelectorAll("main .boton-naranja")].some(function (b) {
            const r = b.getBoundingClientRect();
            return r.top < window.innerHeight && r.bottom > 0;
        });
        barraReserva.classList.toggle("visible", window.scrollY > 500 && !otroVisible);
    }
}
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();


/* ---------- H3 · Control: migas de pan ("Inicio › Página") ---------- */
const banner = document.querySelector(".banner .contenedor");
if (banner && NOMBRES[paginaV2]) {
    const migas = document.createElement("nav");
    migas.className = "migas";
    migas.setAttribute("aria-label", "Estás aquí");
    migas.innerHTML = '<ol><li><a href="index.html">Inicio</a></li><li aria-current="page">' + NOMBRES[paginaV2] + "</li></ol>";
    banner.prepend(migas);
}


/* ---------- H3 · Control: cerrar el menú del móvil con la tecla Esc ---------- */
document.addEventListener("keydown", function (e) {
    const cab = document.getElementById("cabecera");
    if (e.key === "Escape" && cab.classList.contains("menu-abierto")) {
        cab.classList.remove("menu-abierto");
        document.getElementById("boton-menu").setAttribute("aria-expanded", false);
        document.getElementById("boton-menu").focus();
    }
});


/* ---------- H3 y H7 · Visor de fotos con anterior / siguiente y flechas del teclado ---------- */
const visorV2 = document.getElementById("visor");
if (visorV2) {
    const img = document.getElementById("visor-img");
    visorV2.insertAdjacentHTML("beforeend",
        '<button class="visor-nav visor-anterior" type="button" aria-label="Foto anterior">‹</button>' +
        '<button class="visor-nav visor-siguiente" type="button" aria-label="Foto siguiente">›</button>' +
        '<p class="visor-contador" aria-live="polite"></p>');
    const contador = visorV2.querySelector(".visor-contador");
    let lista = [], actual = 0;

    function mostrar(i) {
        actual = (i + lista.length) % lista.length;          // da la vuelta al llegar al final
        const foto = lista[actual];
        img.src = foto.dataset.grande || foto.src;
        img.alt = foto.alt;
        contador.textContent = (actual + 1) + " de " + lista.length;
    }
    // Cuando web.js abre el visor, calculamos en qué foto estamos
    document.addEventListener("click", function (e) {
        const boton = e.target.closest(".galeria button");
        if (!boton) return;
        const galeria = boton.closest(".galeria");
        lista = [...galeria.querySelectorAll("img")];
        mostrar(lista.indexOf(boton.querySelector("img")));
    });
    visorV2.querySelector(".visor-anterior").addEventListener("click", function () { mostrar(actual - 1); });
    visorV2.querySelector(".visor-siguiente").addEventListener("click", function () { mostrar(actual + 1); });
    document.addEventListener("keydown", function (e) {
        if (visorV2.hidden) return;
        if (e.key === "ArrowLeft") mostrar(actual - 1);
        if (e.key === "ArrowRight") mostrar(actual + 1);
    });
}


/* ---------- H3 · Mapa: botón "Ver ruta completa" ---------- */
const botonRuta = document.getElementById("ver-ruta-completa");
if (botonRuta && window.mapaRecorrido) {
    botonRuta.addEventListener("click", function () {
        document.querySelectorAll(".lista-etapas button").forEach(function (b) { b.classList.remove("activa"); });
        window.mapaRecorrido.verEtapa(-1);
    });
}


/* ---------- Los 20 kg solidarios "cuentan" de 0 a 20 al aparecer ---------- */
const kilos = document.querySelector(".contador-kilos");
if (kilos && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const hasta = Number(kilos.dataset.hasta);
    kilos.textContent = "0";
    new IntersectionObserver(function (entradas, obs) {
        if (!entradas[0].isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        (function paso(ahora) {
            const t = Math.min(1, (ahora - inicio) / 1400);
            kilos.textContent = Math.round(hasta * (1 - Math.pow(1 - t, 3)));   // frena al final
            if (t < 1) requestAnimationFrame(paso);
        })(inicio);
    }, { threshold: 0.6 }).observe(kilos);
}


/* ---------- Recorrido con scroll (portada) ----------
   El mapa se queda quieto a un lado ("sticky") mientras bajas.
   Cada etapa que llega al centro de la pantalla se destaca y el mapa vuela hasta ella.
   H1: siempre se ve en qué etapa estás (número grande y barra de progreso). */
const cajaScroll = document.getElementById("mapa-scroll");
if (cajaScroll && window.L) {
    const m = crearMapaMomios(cajaScroll);
    const pasosRuta = [...document.querySelectorAll(".paso-ruta")];
    const indicador = document.getElementById("etapa-actual");
    const barraRuta = document.querySelector(".ruta-progreso i");
    const fotoEtapa = document.getElementById("foto-etapa");
    let activo = null;

    function activar(paso) {
        if (paso === activo) return;
        activo = paso;
        const i = Number(paso.dataset.etapa);           // -1 = ruta completa, 0…5 = etapas
        pasosRuta.forEach(function (p) { p.classList.toggle("activo", p === paso); });
        m.verEtapa(i);
        indicador.textContent = i < 0 ? "Ruta completa" : "Etapa " + (i + 1) + " de 6";
        barraRuta.style.width = ((i + 1) / 6 * 100) + "%";
        // La foto pequeña de cada etapa cambia con un fundido
        if (fotoEtapa && paso.dataset.foto) {
            fotoEtapa.classList.add("cambiando");
            setTimeout(function () {
                fotoEtapa.src = paso.dataset.foto;
                fotoEtapa.alt = paso.dataset.fotoAlt || "";
                fotoEtapa.classList.remove("cambiando");
            }, 250);
        }
    }

    // La etapa "activa" es la que cruza la franja central de la pantalla
    const vigilanteRuta = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) { if (e.isIntersecting) activar(e.target); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    pasosRuta.forEach(function (p) { vigilanteRuta.observe(p); });

    // También se puede pulsar una etapa para ir a ella
    pasosRuta.forEach(function (p) {
        p.addEventListener("click", function () { p.scrollIntoView({ behavior: "smooth", block: "center" }); });
    });
}


/* ---------- H7 y H10 · Buscador de preguntas frecuentes ---------- */
const buscador = document.getElementById("buscar-preguntas");
if (buscador) {
    const preguntas = [...document.querySelectorAll(".preguntas details")];
    const grupos = [...document.querySelectorAll(".grupo-preguntas")];
    const sinResultados = document.getElementById("sin-resultados");
    // Guardamos el texto original para poder resaltar y "des-resaltar"
    preguntas.forEach(function (d) { d.dataset.original = d.innerHTML; });

    // Quita tildes y mayúsculas para que "vehiculo" encuentre "vehículo"
    function normalizar(t) { return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

    buscador.addEventListener("input", function () {
        const q = normalizar(buscador.value.trim());
        let encontradas = 0;
        preguntas.forEach(function (d) {
            d.innerHTML = d.dataset.original;
            const coincide = !q || normalizar(d.textContent).includes(q);
            d.hidden = !coincide;
            d.open = !!q && coincide;          // abre las que coinciden
            if (coincide) encontradas++;
            if (q && coincide) resaltar(d, q);
        });
        grupos.forEach(function (g) { g.hidden = !g.querySelector("details:not([hidden])"); });
        sinResultados.hidden = encontradas > 0;
        document.getElementById("resultado-busqueda").textContent = !q ? "" : encontradas === 1 ? "1 pregunta encontrada" : encontradas + " preguntas encontradas";
    });

    // Marca en amarillo el texto buscado
    function resaltar(nodo, q) {
        const recorrer = document.createTreeWalker(nodo, NodeFilter.SHOW_TEXT);
        const textos = [];
        while (recorrer.nextNode()) textos.push(recorrer.currentNode);
        textos.forEach(function (t) {
            const i = normalizar(t.data).indexOf(q);
            if (i < 0) return;
            const marca = document.createElement("mark");
            const resto = t.splitText(i);
            resto.splitText(q.length);
            marca.textContent = resto.data;
            resto.replaceWith(marca);
        });
    }

    document.getElementById("abrir-todas").addEventListener("click", function () {
        const abrir = this.dataset.estado !== "abiertas";
        preguntas.forEach(function (d) { if (!d.hidden) d.open = abrir; });
        this.dataset.estado = abrir ? "abiertas" : "";
        this.textContent = abrir ? "Cerrar todas" : "Abrir todas";
    });
}


/* ---------- H5 · Prevenir errores: borrar la lista de material pide confirmación ---------- */
const botonBorrar = document.getElementById("borrar-lista");
if (botonBorrar) {
    const confirmar = document.getElementById("confirmar-borrar");
    botonBorrar.addEventListener("click", function () { confirmar.hidden = false; botonBorrar.hidden = true; });
    document.getElementById("cancelar-borrar").addEventListener("click", function () { confirmar.hidden = true; botonBorrar.hidden = false; });
    document.getElementById("si-borrar").addEventListener("click", function () {
        document.querySelectorAll("#grupos input:checked").forEach(function (c) { c.checked = false; });
        document.getElementById("grupos").dispatchEvent(new Event("change"));   // web.js actualiza la barra y lo guarda
        confirmar.hidden = true; botonBorrar.hidden = false;
    });
}


/* ---------- H5 y H9 · Formularios: errores claros, junto al campo y en español ---------- */
const MENSAJES = {
    valueMissing: "Este campo es obligatorio.",
    typeMismatch: "Revisa el formato. Ejemplo: nombre@correo.com",
    patternMismatch: "Escribe solo números, por ejemplo: 619 95 96 09",
    tooShort: "Escribe un poco más, por favor."
};

document.querySelectorAll("form.formulario").forEach(function (form) {
    form.noValidate = true;                       // usamos nuestros mensajes en lugar de los del navegador
    const aviso = form.querySelector(".aviso-formulario");

    // Cada campo lleva debajo un hueco para su error
    form.querySelectorAll("input:not([type=hidden]):not([name=botcheck]), textarea").forEach(function (campo) {
        const contenedor = campo.closest("label");
        if (!contenedor) return;
        const error = document.createElement("span");
        error.className = "error-campo";
        error.id = campo.id + "-error";
        contenedor.appendChild(error);
        campo.setAttribute("aria-describedby", error.id);
        // Al salir del campo se revisa; al escribir, se quita el error si ya está bien
        campo.addEventListener("blur", function () { revisar(campo); });
        campo.addEventListener("input", function () { if (contenedor.classList.contains("con-error")) revisar(campo); });
    });

    function revisar(campo) {
        const contenedor = campo.closest("label");
        const v = campo.validity;
        let mensaje = "";
        if (!v.valid) {
            mensaje = campo.type === "checkbox" ? "Necesitamos tu permiso para poder responderte." :
                Object.keys(MENSAJES).find(function (k) { return v[k]; }) ? MENSAJES[Object.keys(MENSAJES).find(function (k) { return v[k]; })] : "Revisa este campo.";
        }
        contenedor.classList.toggle("con-error", !!mensaje);
        contenedor.querySelector(".error-campo").textContent = mensaje;
        campo.setAttribute("aria-invalid", !!mensaje);
        return !mensaje;
    }

    form.addEventListener("submit", function (e) {
        const campos = [...form.querySelectorAll("input:not([type=hidden]):not([name=botcheck]), textarea")];
        const malos = campos.filter(function (c) { return !revisar(c); });
        if (malos.length) {
            e.preventDefault();
            aviso.hidden = false;
            aviso.className = "aviso-formulario error";
            aviso.textContent = malos.length === 1 ? "Hay 1 campo por revisar." : "Hay " + malos.length + " campos por revisar.";
            malos[0].focus();
            return;
        }
        // En el ordenador el envío no puede funcionar: lo decimos claramente
        if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") {
            e.preventDefault();
            aviso.hidden = false;
            aviso.className = "aviso-formulario ok";
            aviso.textContent = "Todo correcto. El envío funcionará cuando la web esté publicada.";
            return;
        }
        // Publicado: mostramos que se está enviando y evitamos dobles envíos
        const boton = form.querySelector("button[type=submit]");
        boton.disabled = true;
        boton.textContent = "Enviando…";
    });
});


/* ---------- Vídeo de fondo de la portada ----------
   "Recorta" el vídeo sin tocar el archivo: solo se reproduce entre data-inicio y data-fin
   (en segundos) y al llegar al final vuelve al principio con un fundido suave.
   Así no se pierde calidad, porque no se vuelve a comprimir. */
const videoPortada = document.getElementById("portada-video");
if (videoPortada) {
    const inicio = Number(videoPortada.dataset.inicio || 0);
    const fin = Number(videoPortada.dataset.fin || 0);
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ahorroDatos = navigator.connection && navigator.connection.saveData;

    // Elige la versión del vídeo según la forma de la pantalla:
    // si es más alta que ancha (móvil en vertical), la vertical; si no, la horizontal
    const pantallaVertical = window.matchMedia("(orientation: portrait)").matches;
    const fuente = pantallaVertical ? videoPortada.dataset.vertical : videoPortada.dataset.horizontal;
    if (fuente && !reducir && !ahorroDatos) videoPortada.src = fuente;

    if (reducir || ahorroDatos) {
        videoPortada.remove();                       // se queda la foto fija
    } else {
        videoPortada.addEventListener("loadedmetadata", function () { videoPortada.currentTime = inicio; });
        videoPortada.addEventListener("playing", function () { videoPortada.classList.add("listo"); });
        videoPortada.addEventListener("timeupdate", function () {
            if (!fin) return;
            if (videoPortada.currentTime >= fin - 0.7) videoPortada.classList.add("fundido");   // se apaga un momento…
            if (videoPortada.currentTime >= fin) {
                videoPortada.currentTime = inicio;                                           // …vuelve al principio…
                setTimeout(function () { videoPortada.classList.remove("fundido"); }, 150); // …y se enciende
            }
        });
        videoPortada.addEventListener("ended", function () { videoPortada.currentTime = inicio; videoPortada.play(); });
        videoPortada.play().catch(function () { /* si el navegador no deja reproducir, se queda la foto */ });
        // Si cambias de pestaña el navegador lo pausa; al volver, sigue reproduciéndose
        document.addEventListener("visibilitychange", function () {
            if (document.visibilityState === "visible" && videoPortada.paused) videoPortada.play().catch(function () { });
        });
    }
}
