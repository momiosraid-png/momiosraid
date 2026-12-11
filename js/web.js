/* =========================================================
   JAVASCRIPT DE MOMIOS RAID (sirve para todas las páginas)
   JavaScript = lo que la web HACE.
   ========================================================= */


/* ---------- 1. Cabecera y pie comunes ----------
   En vez de copiar el menú en las 9 páginas, se escribe UNA vez aquí
   y se mete en cada página. Si añades una página al menú, solo lo cambias aquí. */
const ENLACES_MENU = [
    ["quienes-somos.html", "Quiénes somos"],
    ["edicion-2027.html", "Edición 2027 marzo"],
    ["edicion-2027-octubre.html", "Edición 2027 octubre"],
    ["preguntas.html", "Preguntas"],
    ["normas.html", "Normas"],
    ["momiostv.html", "MomiosTV"],
    ["rallytracker.html", "RallyTracker"],
    ["editor/", "Editor"],          // Editor de Roadbook: pide usuario y contraseña (editor/index.html)
    ["galeria.html", "Galería"],
    ["contacto.html", "Contacto"]
];

/* Redes sociales: [nombre, enlace, dibujo del icono en SVG].
   Los dibujos son de simple-icons (iconos libres de las marcas). */
const REDES = [
    ["Instagram", "https://www.instagram.com/momios_raid/", "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"],
    ["Facebook", "https://www.facebook.com/profile.php?id=61559690175838", "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"],
    ["TikTok", "https://www.tiktok.com/@momiosraid", "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"],
    ["YouTube", "https://www.youtube.com/@momiosraid", "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"],
    ["X", "https://x.com/desert_trophy_r", "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"],
    ["WhatsApp", "https://api.whatsapp.com/send?phone=34619959609&text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20Momios%20Raid", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"]
];

// Crea la fila de iconos de redes (se usa en el pie, el menú del móvil y donde haya data-redes)
function htmlRedes() {
    return '<div class="redes">' + REDES.map(function (r) {
        return '<a href="' + r[1] + '" target="_blank" rel="noopener" aria-label="' + r[0] + '" title="' + r[0] + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + r[2] + '"/></svg></a>';
    }).join("") + "</div>";
}

// ¿En qué página estamos? (lo dice el atributo data-pagina del <body>)
const paginaActual = document.body.dataset.pagina;
const esPortada = paginaActual === "inicio";

const cabecera = document.getElementById("cabecera");
cabecera.innerHTML =
    '<a class="logo" href="index.html"><img src="fotos/logo-web.png" alt="Momios Raid, inicio"></a>' +
    '<button class="boton-menu" id="boton-menu" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '<nav class="menu" id="menu" aria-label="Principal">' +
    ENLACES_MENU.map(function (e) {
        // El editor solo se ofrece en ordenador: en móvil y tablet se oculta (ver v2.css)
        const clase = e[0] === "editor/" ? "solo-ordenador" : (e[0] === paginaActual + ".html" ? "activo" : "");
        const activo = clase ? ' class="' + clase + '"' : "";
        return '<a href="' + e[0] + '"' + activo + ">" + e[1] + "</a>";
    }).join("") +
    '<a class="boton boton-naranja boton-pequeno" href="inscripciones.html">Inscripciones</a>' +
    htmlRedes() +          // solo se ven en el menú del móvil (ver estilos.css)
    "</nav>";

const pie = document.getElementById("pie");
pie.innerHTML =
    '<div class="contenedor">' +
    '<div class="pie-columnas">' +
    '<div><img src="fotos/logo-web.png" alt="Momios Raid"><p>Raid solidario sin ánimo de lucro por el desierto de Marruecos. Organiza el A.C. Vega Baja Racing Team.</p></div>' +
    '<div><h3>El raid</h3><ul>' +
    '<li><a href="edicion-2027.html">Edición 2027 marzo</a></li>' +
    '<li><a href="edicion-2027-octubre.html">Edición 2027 octubre</a></li>' +
    '<li><a href="inscripciones.html">Inscripciones</a></li>' +
    '<li><a href="quienes-somos.html">Quiénes somos</a></li>' +
    '<li><a href="galeria.html">Galería</a></li>' +
    '<li><a href="momiostv.html">MomiosTV</a></li></ul></div>' +
    '<div><h3>Información</h3><ul>' +
    '<li><a href="preguntas.html">Preguntas frecuentes</a></li>' +
    '<li><a href="normas.html">Normas de participación</a></li>' +
    '<li><a href="aviso-legal.html">Aviso legal</a></li>' +
    '<li><a href="cookies.html">Política de cookies</a></li>' +
    '<li><a href="privacidad.html">Política de privacidad</a></li></ul></div>' +
    '<div><h3>Síguenos</h3>' + htmlRedes() +
    '<ul style="margin-top: 16px;"><li><a href="mailto:momiosraid@gmail.com">momiosraid@gmail.com</a></li>' +
    '<li><a href="tel:+34619959609">619 95 96 09</a></li></ul></div>' +
    "</div>" +
    '<div class="pie-final"><div class="pie-creditos"><p>© ' + new Date().getFullYear() + " Momios Raid · A.C. Vega Baja Racing Team · Vega Baja (Alicante)</p><p class=\"pie-autora\">Creado y diseñado por Christina Monera</p></div>" +
    '<nav class="pie-legal" aria-label="Información legal"><a href="aviso-legal.html">Aviso legal</a><a href="privacidad.html">Política de privacidad</a><a href="cookies.html">Política de cookies</a><a href="#" data-configurar-cookies>Configurar cookies</a><a href="normas.html">Normas de participación</a></nav></div>' +
    "</div>";


// Cualquier <div data-redes></div> de una página se rellena con los iconos
document.querySelectorAll("[data-redes]").forEach(function (caja) { caja.innerHTML = htmlRedes(); });


/* ---------- 2. La cabecera se vuelve clara al bajar ---------- */
function revisarCabecera() {
    // En las páginas interiores siempre clara; en la portada, solo al bajar
    if (!esPortada || window.scrollY > 60) {
        cabecera.classList.add("con-fondo");
    } else {
        cabecera.classList.remove("con-fondo");
    }
}
window.addEventListener("scroll", revisarCabecera);
revisarCabecera();


/* ---------- 3. Menú del móvil ---------- */
const botonMenu = document.getElementById("boton-menu");
botonMenu.addEventListener("click", function () {
    const abierto = cabecera.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
});
document.querySelectorAll("#menu a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        cabecera.classList.remove("menu-abierto");
        botonMenu.setAttribute("aria-expanded", false);
    });
});


/* ---------- 4. Los elementos aparecen al bajar ---------- */
// Espera a que las fotos de dentro estén cargadas (como mucho 2 segundos).
// Si no, la animación se hace sobre un hueco vacío y la foto aparece de golpe después.
function fotosCargadas(elemento) {
    const cargas = Array.from(elemento.querySelectorAll("img")).map(function (img) {
        img.loading = "eager";                                   // que empiece a cargar ya
        if (img.complete && img.naturalWidth) return Promise.resolve();
        return new Promise(function (listo) {
            img.addEventListener("load", listo, { once: true });
            img.addEventListener("error", listo, { once: true });
        });
    });
    const limite = new Promise(function (listo) { setTimeout(listo, 2000); });
    return Promise.race([Promise.all(cargas), limite]);
}

// Nombre largo a propósito: v2.js ya usa "mostrar" para el visor de fotos y se pisarían
function mostrarAlBajar(elemento) {
    fotosCargadas(elemento).then(function () {
        const retraso = Number(elemento.dataset.retraso || 0);
        elemento.style.transitionDelay = retraso + "s";
        // "entrando" activa la transición de entrada; "visible" es el estado final
        elemento.classList.add("entrando", "visible");
        // Al terminar la entrada, quitamos "entrando" y el retraso: así el elemento
        // recupera sus propias transiciones (subir al pasar el ratón, etc.) sin esperas
        setTimeout(function () {
            elemento.classList.remove("entrando");
            elemento.style.transitionDelay = "";
        }, (retraso + 1.1) * 1000);
    });
}

const vigilante = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            vigilante.unobserve(entrada.target);
            mostrarAlBajar(entrada.target);
        }
    });
}, { threshold: 0.12, rootMargin: "0px 0px 120px 0px" });   // empieza a preparar un poco antes de que se vea

document.querySelectorAll(".aparece").forEach(function (elemento) {
    // Los "hermanos" son los elementos que están en la misma caja que este
    const hermanos = Array.from(elemento.parentElement.children);
    // ¿En qué posición está este elemento entre sus hermanos? (0, 1, 2…)
    const posicion = hermanos.indexOf(elemento);
    // El primero sale ya, el segundo un poco después, el tercero un poco más tarde…
    elemento.dataset.retraso = (posicion % 4) * 0.12;
    vigilante.observe(elemento);
});


/* ---------- 5. Lista de material obligatorio (solo si existe en la página) ---------- */
const contenedorGrupos = document.getElementById("grupos");
if (contenedorGrupos) {
    const material = [
        ["Documentación", [["Pasaporte", "Vigente al menos 2 meses después del viaje"], ["Carnet de conducir en vigor", "Piloto y copiloto"], ["Permiso de circulación y ficha técnica"], ["Carta verde del seguro"], ["Autorización del propietario", "Solo si el coche no es tuyo"]]],
        ["Ruedas", [["Neumáticos off-road", "Tacos reforzados"], ["2 ruedas de repuesto con llanta"], ["Compresor", "Conexión a mechero o batería"]]],
        ["Rescate en arena", [["2 planchas de desatasco", "Mejor si son rígidas"], ["2 eslingas de 3 m y 2 grilletes"], ["Enganche delantero y trasero"], ["Pala"]]],
        ["Protección del coche", [["Cubrecárter de material duro"], ["Extintor", "2 kg o dos de 1 kg"]]],
        ["Comunicación y electrónica", [["Emisora CB 27 MHz", "Aconsejable también walkie de 2 m"], ["Cámara de grabación delantera"], ["Toma de 12 V y 2 cargadores USB"], ["Dos móviles y una tablet", "Todos Android"], ["Un móvil con tarjeta marroquí"], ["Linternas frontales"]]],
        ["Seguridad y salud", [["Triángulos, luz de emergencia y chaleco"], ["Botiquín completo", "Analgésicos, antiinflamatorio, antidiarreico, protector solar y labial, desinfectante y vendas"]]],
        ["Viaje", [["Agua", "Al menos 2 litros por persona y día"], ["Garrafa de combustible", "Mínimo 10 litros"], ["Ropa de abrigo y neceser"]]],
        ["Solidario", [["20 kg de material escolar", "Más ropa o juguetes si quieres"]]]
    ];

    const CLAVE = "momios-material-2027";
    let guardado = {};
    try { guardado = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { guardado = {}; }
    let total = 0;

    material.forEach(function (grupo, g) {
        const div = document.createElement("div");
        div.className = "grupo";
        div.innerHTML = "<h3>" + grupo[0] + "</h3>";
        grupo[1].forEach(function (cosa, c) {
            const id = "material-" + g + "-" + c;
            total++;
            const detalle = cosa[1] ? "<small>" + cosa[1] + "</small>" : "";
            div.innerHTML +=
                '<label class="item" for="' + id + '">' +
                '<input type="checkbox" id="' + id + '"' + (guardado[id] ? " checked" : "") + ">" +
                "<span>" + cosa[0] + detalle + "</span></label>";
        });
        contenedorGrupos.appendChild(div);
    });

    function actualizarProgreso() {
        let hechas = 0;
        const estado = {};
        contenedorGrupos.querySelectorAll("input").forEach(function (casilla) {
            if (casilla.checked) { hechas++; estado[casilla.id] = true; }
        });
        document.getElementById("contador").textContent = hechas + " de " + total;
        document.getElementById("barra").style.width = (hechas / total * 100) + "%";
        try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { }
    }
    contenedorGrupos.addEventListener("change", actualizarProgreso);
    actualizarProgreso();
}


/* ---------- 6. Galería grande (Edición 2025) ----------
   Las fotos se llaman raid-2025-001.jpg, raid-2025-002.jpg...
   Hay dos tamaños: "mini" para la cuadrícula (carga rápido) y "grande" para el visor.
   Se enseñan de 24 en 24 con el botón "Ver más fotos".
   Si borras una foto, añade su número en data-quitar del galeria.html
   (se pueden poner sueltos o en tramos: "19-27, 39, 40"). */
const galeriaAuto = document.querySelector(".galeria[data-total]");
if (galeriaAuto) {
    const total = Number(galeriaAuto.dataset.total);
    const carpeta = galeriaAuto.dataset.carpeta;
    const botonMas = document.getElementById("ver-mas");

    // Lee "19-27, 39, 40" y lo convierte en la lista de números que NO hay que enseñar
    const quitar = [];
    (galeriaAuto.dataset.quitar || "").split(",").forEach(function (trozo) {
        const partes = trozo.trim().split("-").map(Number);
        if (!partes[0]) return;
        const hastaQuitar = partes[1] || partes[0];
        for (let n = partes[0]; n <= hastaQuitar; n++) quitar.push(n);
    });
    // Números de las fotos que sí existen
    const numeros = [];
    for (let n = 1; n <= total; n++) if (!quitar.includes(n)) numeros.push(n);

    let mostradas = 0;
    function mostrarMas() {
        const hasta = Math.min(mostradas + 24, numeros.length);
        for (let k = mostradas; k < hasta; k++) {
            const numero = String(numeros[k]).padStart(3, "0");      // 7 -> "007"
            const boton = document.createElement("button");
            boton.innerHTML =
                '<img src="' + carpeta + "/mini/raid-2025-" + numero + '.jpg" ' +
                'data-grande="' + carpeta + "/grande/raid-2025-" + numero + '.jpg" ' +
                'alt="Momios Raid 2025, foto ' + (k + 1) + '" loading="lazy">';
            galeriaAuto.appendChild(boton);
        }
        mostradas = hasta;
        botonMas.hidden = mostradas >= numeros.length;
        document.getElementById("contador-fotos").textContent = mostradas + " de " + numeros.length + " fotos";
    }
    botonMas.addEventListener("click", mostrarMas);
    mostrarMas();
}


/* ---------- 7. Visor de fotos (galerías) ---------- */
const visor = document.getElementById("visor");
if (visor) {
    const visorImg = document.getElementById("visor-img");
    // Un solo "escuchador" para todas las fotos, también las que se añaden después
    document.addEventListener("click", function (e) {
        const boton = e.target.closest(".galeria button");
        if (!boton) return;
        const foto = boton.querySelector("img");
        visorImg.src = foto.dataset.grande || foto.src;   // si hay versión grande, usa esa
        visorImg.alt = foto.alt;
        visor.hidden = false;
    });
    function cerrarVisor() { visor.hidden = true; }
    document.getElementById("visor-cerrar").addEventListener("click", cerrarVisor);
    visor.addEventListener("click", function (e) { if (e.target === visor) cerrarVisor(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarVisor(); });
}


/* ---------- 8. Vídeos de YouTube que se cargan al pulsar ----------
   Cada <div class="video" data-id="..."> muestra la miniatura.
   Al pulsar, se cambia por el reproductor de YouTube. */
document.querySelectorAll(".video[data-id]").forEach(function (caja) {
    const id = caja.dataset.id;
    const titulo = caja.dataset.titulo || "Vídeo de Momios Raid";
    caja.innerHTML =
        '<button aria-label="Reproducir: ' + titulo + '">' +
        '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy"></button>';
    function cargarVideo() {
        caja.innerHTML =
            '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1" title="' + titulo + '" ' +
            'allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
    caja.querySelector("button").addEventListener("click", function () {
        // Si no se ha aceptado el contenido externo (banner de cookies), primero lo pedimos
        if (window.MomiosCookies && !window.MomiosCookies.permitido("externo")) {
            const aviso = document.createElement("div");
            aviso.className = "video-permiso";
            aviso.innerHTML =
                "<p>Este vídeo es de YouTube, que puede instalar cookies.</p>" +
                '<button type="button" class="boton boton-naranja boton-pequeno">Aceptar y ver</button>' +
                '<a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Verlo en YouTube</a>';
            aviso.querySelector("button").addEventListener("click", function () {
                window.MomiosCookies.aceptarExterno();
                cargarVideo();
            });
            caja.appendChild(aviso);
            return;
        }
        cargarVideo();
    });
});


/* ---------- 9. Mapa de satélite del recorrido (solo en edicion-2027.html) ----------
   Usa Leaflet (una librería de mapas) y las fotos de satélite de Esri.
   Las líneas unen las ciudades en línea recta: es un trazado ORIENTATIVO,
   no el track real de cada etapa. */
// v2: el mapa se crea con una función para poder usarlo en dos sitios
// (la página Edición 2027 y el recorrido con scroll de la portada).
const CIUDADES = {
    nador: ["Nador", 35.168, -2.933],
    bouarfa: ["Bouarfa", 32.530, -1.959],
    errachidia: ["Er-Rachidia", 31.931, -4.425],
    merzouga: ["Merzouga", 31.099, -4.012],
    midelt: ["Midelt", 32.685, -4.745],
    fez: ["Fez", 34.033, -5.000]
};
// Etapas: [desde, hasta, color] (los mismos colores que en los mapas de la web antigua)
const ETAPAS = [
    ["nador", "bouarfa", "#F5D90A"],
    ["bouarfa", "errachidia", "#E8301A"],
    ["errachidia", "merzouga", "#2F6BFF"],
    ["merzouga", "merzouga", "#3DDC5A"],
    ["merzouga", "midelt", "#FF8A1F"],
    ["midelt", "fez", "#E040C8"]
];

function crearMapaMomios(caja) {
    // Sin zoom con la rueda ni arrastre con un dedo, para no "atrapar" el scroll de la página
    const mapa = L.map(caja, { scrollWheelZoom: false, zoomSnap: 0.25 });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 18,
        attribution: "Imágenes © Esri, Maxar, Earthstar Geographics"
    }).addTo(mapa);

    const lineas = ETAPAS.map(function (etapa) {
        const a = CIUDADES[etapa[0]], b = CIUDADES[etapa[1]];
        let puntos;
        if (etapa[0] === etapa[1]) {
            // Etapa en bucle (Merzouga → Merzouga): un círculo sobre las dunas del Erg Chebbi
            puntos = [];
            for (let i = 0; i <= 24; i++) {
                const ang = i / 24 * Math.PI * 2;
                puntos.push([a[1] + 0.07 - Math.cos(ang) * 0.07, a[2] + 0.02 + Math.sin(ang) * 0.06]);
            }
        } else {
            puntos = [[a[1], a[2]], [b[1], b[2]]];
        }
        // Línea blanca debajo para que el color se vea bien sobre el satélite
        L.polyline(puntos, { color: "#FFFFFF", weight: 8, opacity: .8 }).addTo(mapa);
        return L.polyline(puntos, { color: etapa[2], weight: 5, dashArray: "1 10", lineCap: "round" }).addTo(mapa);
    });

    Object.keys(CIUDADES).forEach(function (clave) {
        const c = CIUDADES[clave];
        const esMeta = clave === "fez", esSalida = clave === "nador";
        L.circleMarker([c[1], c[2]], {
            radius: esMeta || esSalida ? 9 : 7, color: "#FFFFFF", weight: 3,
            fillColor: esMeta ? "#E8521A" : "#123E7A", fillOpacity: 1
        }).addTo(mapa).bindTooltip(c[0] + (esSalida ? " · salida" : esMeta ? " · llegada" : ""),
            { permanent: true, direction: "right", className: "etiqueta-mapa", offset: [8, 0] });
    });

    const todo = L.featureGroup(lineas).getBounds().pad(0.08);
    mapa.fitBounds(todo);

    // Enseña una etapa (número 0–5) o, con -1, la ruta entera
    function verEtapa(i) {
        lineas.forEach(function (l, j) { l.setStyle({ opacity: i < 0 || j === i ? 1 : .2 }); });
        mapa.flyToBounds(i < 0 ? todo : lineas[i].getBounds().pad(0.35), { duration: 1.1, easeLinearity: 0.2 });
    }
    return { mapa: mapa, todo: todo, lineas: lineas, verEtapa: verEtapa };
}

/* Página Edición 2027: mapa + lista de etapas que se pulsan */
const cajaMapa = document.getElementById("mapa-satelite");
if (cajaMapa && window.L) {
    window.mapaRecorrido = crearMapaMomios(cajaMapa);
    const m = window.mapaRecorrido;
    document.querySelectorAll(".lista-etapas button").forEach(function (boton, i) {
        boton.querySelector(".color").style.background = ETAPAS[i][2];
        boton.addEventListener("click", function () {
            const yaActiva = boton.classList.contains("activa");
            document.querySelectorAll(".lista-etapas button").forEach(function (b) { b.classList.remove("activa"); });
            if (!yaActiva) boton.classList.add("activa");
            m.verEtapa(yaActiva ? -1 : i);          // segundo clic: vuelve a ver todo
        });
    });
}