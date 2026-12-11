/* =====================================================================
   RECORRIDO "DE VIAJE" DE LA PORTADA
   Idea tomada de la página de ingredientes de Purito: al bajar, el mapa
   se queda quieto y una línea naranja va dibujando la ruta de parada en
   parada. En cada parada cambia la tarjeta (foto, nombre y explicación).

   Cómo funciona, en tres piezas:
   1. PARADAS: los datos de cada ciudad (aquí abajo; se pueden editar).
   2. CAMINO: se calcula una línea suave que une las paradas.
   3. SCROLL: según cuánto has bajado dentro de la sección, se calcula
      hasta dónde llega la línea, dónde se centra el mapa y qué tarjeta se ve.
   ===================================================================== */

/* ---------- 1. PARADAS ----------
   lat / lng: coordenadas. etiqueta: texto corto junto al punto del mapa.
   foto + credito: las fotos de ciudades son de Wikimedia Commons, con licencia libre
   (por eso hay que citar al autor y la licencia, con enlace). */
const PARADAS = [
    {
        ciudad: "Nador", etapa: "Parada 1 · Salida", lat: 35.168, lng: -2.933,
        etiqueta: "Llegada en ferry",
        texto: "El raid empieza al bajar del ferry en Nador, junto a la laguna de Marchica. Primeros trámites, primeras risas y rumbo al sur.",
        foto: "fotos/ruta/nador.jpg", alt: "Paseo marítimo de Nador al atardecer",
        credito: ["Soufiane errami", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nador_corniche.jpg"]
    },
    {
        ciudad: "Bouarfa", etapa: "Parada 2 · Etapa 1", lat: 32.530, lng: -1.959,
        etiqueta: "Llanuras del oriente",
        texto: "Ciudad minera del oriente marroquí, rodeada de llanuras infinitas y montañas peladas. Aquí empiezan las pistas de verdad.",
        foto: "fotos/ruta/bouarfa.jpg", alt: "Vista de Bouarfa entre montañas áridas",
        credito: ["Hajji-abdellatif", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bouarfa_%D8%A8%D9%88%D8%B9%D8%B1%D9%81%D8%A9.JPG"]
    },
    {
        ciudad: "Er-Rachidia", etapa: "Parada 3 · Etapa 2", lat: 31.931, lng: -4.425,
        etiqueta: "Valle del Ziz",
        texto: "La puerta del sur. Desde aquí, el valle del Ziz baja hacia el desierto como un río de palmeras entre cañones de roca.",
        foto: "fotos/ruta/errachidia.jpg", alt: "Palmeral del valle del Ziz entre cañones",
        credito: ["Jorge Franganillo", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Ziz_Valley_(54243669083).jpg"]
    },
    {
        ciudad: "Merzouga", etapa: "Parada 4 · Etapa 3", lat: 31.099, lng: -4.012,
        etiqueta: "Dunas del Erg Chebbi",
        texto: "Dunas de las más altas de Marruecos, que cambian de color con la luz del día. Llegar hasta aquí con tu propio coche no se olvida.",
        foto: "fotos/ruta/merzouga.jpg", alt: "Dunas del Erg Chebbi con la luz de la tarde",
        credito: ["Thomas Fuhrmann", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Erg_Chebbi_in_the_evening_light.jpg"]
    },
    {
        ciudad: "Erg Chebbi", etapa: "Parada 5 · Etapa 4 en bucle", lat: 31.235, lng: -3.96, bucle: true,
        etiqueta: "Día de dunas",
        texto: "Etapa en bucle por la arena, con sus grandes dunas asomando entre los arcos. Planchas, pala y trabajo en equipo: el día que más se recuerda.",
        foto: "fotos/ruta/erg-chebbi.jpg", alt: "Las dunas del Erg Chebbi vistas a través de un arco de adobe",
        credito: ["Momios Raid 2026", "", ""]
    },
    {
        ciudad: "Midelt", etapa: "Parada 6 · Etapa 5", lat: 32.685, lng: -4.745,
        etiqueta: "Atlas Medio",
        texto: "A los pies del Jbel Ayachi, de más de 3.700 metros. Cambiamos la arena por montañas, cedros y aire fresco.",
        foto: "fotos/ruta/midelt.jpg", alt: "Midelt con las montañas del Atlas al fondo",
        credito: ["Innocentsabroad", "dominio público", "https://commons.wikimedia.org/wiki/File:Midelt_ayachi.jpg"]
    },
    {
        ciudad: "Fez", etapa: "Parada 7 · Llegada", lat: 34.033, lng: -5.000,
        etiqueta: "Llegada a la ciudad imperial",
        texto: "Su medina es un laberinto de más de mil años. Aquí termina el viaje: lo celebramos todos juntos con una cena de despedida.",
        foto: "fotos/ruta/fez.jpg", alt: "Tejados de la medina de Fez",
        credito: ["Sim Br", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Looking_Upon_The_Medina_in_Fes,_Morocco.jpg"]
    }
];

const cajaViaje = document.getElementById("mapa-viaje");
if (cajaViaje && window.L) {
    iniciarViaje();
}

function iniciarViaje() {
    const pista = document.querySelector(".viaje-pista");
    const tarjeta = document.querySelector(".viaje-tarjeta");
    const cajaFoto = tarjeta.querySelector(".viaje-foto");
    const navPuntos = document.querySelector(".viaje-puntos");
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = PARADAS.length;

    /* ---------- El mapa: relieve sin nombres, tranquilo, para que mande la ruta ----------
       No se puede arrastrar ni hacer zoom: lo mueve el scroll. */
    const mapa = L.map(cajaViaje, {
        zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
        boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0, fadeAnimation: true
    });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 13, attribution: "Relieve © Esri, USGS, NOAA"
    }).addTo(mapa);

    /* ---------- 2. CAMINO ----------
       Entre dos ciudades dibujamos una curva suave (no una recta), como hace Purito.
       "curva" dice hacia qué lado se dobla y cuánto. */
    function arco(a, b, curva, pasos) {
        const medio = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        // Punto de control: el medio, desplazado en perpendicular a la línea
        const control = [medio[0] - (b[1] - a[1]) * curva, medio[1] + (b[0] - a[0]) * curva];
        const puntos = [];
        for (let i = 1; i <= pasos; i++) {
            const t = i / pasos, u = 1 - t;
            puntos.push([u * u * a[0] + 2 * u * t * control[0] + t * t * b[0],
                         u * u * a[1] + 2 * u * t * control[1] + t * t * b[1]]);
        }
        return puntos;
    }
    const p = PARADAS.map(function (x) { return [x.lat, x.lng]; });
    // Bucle por las dunas: ida por un lado y vuelta por el otro (las dos curvas forman un óvalo)
    const ida = arco(p[3], p[4], .45, 40), vuelta = arco(p[4], p[3], .45, 40);
    // Tramos entre paradas: cada uno termina justo en la parada siguiente
    const tramos = [
        arco(p[0], p[1], .18, 60),          // Nador → Bouarfa
        arco(p[1], p[2], -.16, 60),         // Bouarfa → Er-Rachidia
        arco(p[2], p[3], .2, 50),           // Er-Rachidia → Merzouga
        ida,                                // Merzouga → lo más lejano del bucle
        vuelta.concat(arco(p[3], p[5], -.18, 60)),   // vuelta a Merzouga y → Midelt
        arco(p[5], p[6], .16, 60)           // Midelt → Fez
    ];
    // Unimos todo en un solo camino y apuntamos en qué posición cae cada parada
    const camino = [p[0]];
    const posParada = [0];
    tramos.forEach(function (t) {
        t.forEach(function (pt) { camino.push(pt); });
        posParada.push(camino.length - 1);
    });
    // Distancia acumulada (aproximada) a lo largo del camino, para avanzar a velocidad constante
    const acumulada = [0];
    for (let i = 1; i < camino.length; i++) {
        const dy = camino[i][0] - camino[i - 1][0];
        const dx = (camino[i][1] - camino[i - 1][1]) * Math.cos(camino[i][0] * Math.PI / 180);
        acumulada.push(acumulada[i - 1] + Math.hypot(dx, dy));
    }
    const distParada = posParada.map(function (i) { return acumulada[i]; });

    // Línea de fondo (toda la ruta, discontinua y suave) y línea de avance (naranja, se dibuja)
    L.polyline(camino, { color: "#123E7A", weight: 2, opacity: .45, dashArray: "2 8", lineCap: "round", interactive: false }).addTo(mapa);
    const lineaBlanca = L.polyline([], { color: "#FFFFFF", weight: 9, opacity: .7, lineCap: "round", interactive: false }).addTo(mapa);
    const lineaAvance = L.polyline([], { color: "#E8521A", weight: 4.5, lineCap: "round", lineJoin: "round", interactive: false }).addTo(mapa);
    // La "cabeza" de la línea: un punto naranja con un halo que late
    const cabeza = L.marker(p[0], {
        interactive: false, keyboard: false, zIndexOffset: 1000,
        icon: L.divIcon({ className: "", html: '<span class="viaje-cabeza-punto"></span>', iconSize: [0, 0] })
    }).addTo(mapa);

    // Marcadores de cada parada con su nombre (y su texto corto cuando está activa)
    const marcadores = PARADAS.map(function (x, i) {
        const lado = i === 3 ? " a-la-izquierda" : "";   // Merzouga y las dunas están pegadas: una etiqueta a cada lado
        return L.marker([x.lat, x.lng], {
            interactive: false, keyboard: false,
            icon: L.divIcon({
                className: "", iconSize: [0, 0],
                html: '<div class="parada' + lado + (x.bucle ? " es-bucle" : "") + '"><span class="parada-punto"></span>' +
                      '<div class="parada-texto"><strong>' + x.ciudad + '</strong><small>' + x.etiqueta + "</small></div></div>"
            })
        }).addTo(mapa);
    });

    /* ---------- Puntos de progreso (1 a 7): se pueden pulsar ---------- */
    navPuntos.innerHTML = PARADAS.map(function (x, i) {
        return '<button type="button" data-i="' + i + '" aria-label="Ir a ' + x.ciudad + '"><span>' + (i + 1) + "</span></button>";
    }).join("");
    const botones = [...navPuntos.querySelectorAll("button")];
    botones.forEach(function (b) {
        b.addEventListener("click", function () {
            const i = Number(b.dataset.i);
            const total = pista.offsetHeight - window.innerHeight;
            const inicio = pista.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: inicio + total * i / (N - 1), behavior: sinMovimiento ? "auto" : "smooth" });
        });
    });

    // Precargamos las fotos para que el cambio sea instantáneo
    PARADAS.forEach(function (x) { const img = new Image(); img.src = x.foto; });

    /* ---------- La tarjeta: cambia con un fundido y la foto entra con un zoom suave ---------- */
    let activa = -1;
    function mostrarParada(i) {
        if (i === activa) return;
        const primera = activa === -1;
        activa = i;
        const x = PARADAS[i];

        // Foto nueva encima de la anterior; cuando termina de entrar, se borra la de abajo
        const img = document.createElement("img");
        img.src = x.foto; img.alt = x.alt;
        cajaFoto.appendChild(img);
        requestAnimationFrame(function () { img.classList.add("dentro"); });
        setTimeout(function () {
            while (cajaFoto.children.length > 1) cajaFoto.removeChild(cajaFoto.firstChild);
        }, 900);

        // Textos: salen, se cambian y vuelven a entrar
        tarjeta.classList.add("cambiando");
        setTimeout(function () {
            tarjeta.querySelector(".viaje-etapa").textContent = x.etapa;
            tarjeta.querySelector(".viaje-ciudad").textContent = x.ciudad;
            tarjeta.querySelector(".viaje-descripcion").textContent = x.texto;
            const c = x.credito;
            tarjeta.querySelector(".viaje-credito").innerHTML = c[2]
                ? 'Foto: <a href="' + c[2] + '" target="_blank" rel="noopener">' + c[0] + "</a> · " + c[1] + " · Wikimedia Commons"
                : "Foto: " + c[0];
            tarjeta.classList.remove("cambiando");
        }, primera ? 0 : 280);

        marcadores.forEach(function (m, j) {
            const el = m.getElement() && m.getElement().querySelector(".parada");
            if (!el) return;
            el.classList.toggle("activa", j === i);
            el.classList.toggle("visitada", j < i);
            // Las dos paradas de Merzouga están muy juntas: solo se ve el nombre de la que toca
            el.classList.toggle("callada", (j === 4 && i !== 4) || (j === 3 && i === 4));
        });
        botones.forEach(function (b, j) {
            b.classList.toggle("activo", j === i);
            b.classList.toggle("hecho", j < i);
            if (j === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
        });
    }

    /* ---------- 3. SCROLL → posición en la ruta ---------- */
    // Curva de velocidad: la línea arranca suave y frena al llegar (y se queda quieta un rato en cada parada)
    function suave(u) {
        const t = Math.min(1, Math.max(0, (u - .18) / .64));
        return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    // Punto del camino que está a una distancia d del inicio
    function puntoEn(d) {
        let i = 1;
        while (i < acumulada.length - 1 && acumulada[i] < d) i++;
        const tramo = acumulada[i] - acumulada[i - 1] || 1;
        const f = Math.min(1, Math.max(0, (d - acumulada[i - 1]) / tramo));
        return { i: i, punto: [camino[i - 1][0] + (camino[i][0] - camino[i - 1][0]) * f,
                               camino[i - 1][1] + (camino[i][1] - camino[i - 1][1]) * f] };
    }

    function pintar() {
        const caja = pista.getBoundingClientRect();
        const total = pista.offsetHeight - window.innerHeight;
        const avance = Math.min(1, Math.max(0, -caja.top / total));     // 0 = arriba de la sección, 1 = abajo
        const s = avance * (N - 1);                                     // 0…6: entre qué paradas estamos
        const k = Math.min(N - 2, Math.floor(s));
        const f = suave(s - k);                                         // 0…1 dentro del tramo
        const d = distParada[k] + (distParada[k + 1] - distParada[k]) * f;
        const pos = puntoEn(d);

        // Línea dibujada hasta la cabeza
        const hecho = camino.slice(0, pos.i);
        hecho.push(pos.punto);
        lineaAvance.setLatLngs(hecho);
        lineaBlanca.setLatLngs(hecho);
        cabeza.setLatLng(pos.punto);

        // Cámara: sigue a la cabeza; se aleja un poco en mitad del viaje y se acerca al llegar
        const movil = window.innerWidth < 900;
        const zoomBase = movil ? 7.2 : 8.3;
        const zoom = zoomBase - (sinMovimiento ? 0 : .45 * Math.sin(Math.PI * f));
        // En el ordenador, la ruta va a la derecha (la tarjeta ocupa la izquierda); en el móvil, arriba
        const desplazamiento = movil ? L.point(window.innerWidth * .14, window.innerHeight * .12) : L.point(-window.innerWidth * .17, 0);
        const centro = mapa.unproject(mapa.project(pos.punto, zoom).add(desplazamiento), zoom);
        mapa.setView(centro, zoom, { animate: false });

        mostrarParada(f >= .999 ? k + 1 : k);
    }

    // Repintamos como mucho una vez por fotograma
    let pendiente = false;
    function alMover() {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(function () { pendiente = false; pintar(); });
    }
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", function () { mapa.invalidateSize(); alMover(); });
    pintar();
}
