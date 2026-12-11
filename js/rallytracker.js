/* =====================================================================
   RALLYTRACKER · demostración de la portada
   Seis "coches" inventados dan vueltas por las dunas del Erg Chebbi sobre
   el mapa de satélite, dejando una estela naranja. Es una SIMULACIÓN para
   enseñar cómo se ve RallyTracker (la página lo avisa).
   ===================================================================== */
const cajaDemo = document.getElementById("mapa-demo");
if (cajaDemo && window.L) {
    iniciarDemo();
}

function iniciarDemo() {
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const centro = [31.135, -3.985];             // dunas del Erg Chebbi, junto a Merzouga

    // Mapa quieto: no se arrastra ni se hace zoom (es un fondo)
    const mapa = L.map(cajaDemo, {
        zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
        boxZoom: false, keyboard: false, touchZoom: false, attributionControl: true
    }).setView(centro, window.innerWidth < 900 ? 11 : 12);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 18, attribution: "Imágenes © Esri, Maxar, Earthstar Geographics"
    }).addTo(mapa);
    // En el ordenador, los coches circulan a la derecha (el texto ocupa la izquierda)
    if (window.innerWidth >= 900) mapa.panBy([-window.innerWidth * .36, 0], { animate: false });
    else mapa.panBy([0, window.innerHeight * .22], { animate: false });   // en el móvil, los coches arriba y el texto abajo

    /* Cada coche sigue un circuito cerrado y suave.
       Para dibujarlo usamos unos pocos puntos y los unimos con curvas (Catmull-Rom). */
    function circuito(semilla, radio) {
        const puntos = [];
        const n = 7;
        for (let i = 0; i < n; i++) {
            const ang = i / n * Math.PI * 2 + semilla;
            const r = radio * (0.6 + 0.4 * Math.abs(Math.sin(semilla * 3 + i * 1.7)));
            puntos.push([centro[0] + Math.sin(ang) * r * .85, centro[1] + Math.cos(ang) * r]);
        }
        return puntos;
    }
    function puntoCurva(p, t) {
        const n = p.length, s = t * n, i = Math.floor(s), u = s - i;
        const p0 = p[(i - 1 + n) % n], p1 = p[i % n], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
        function eje(k) {
            return 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u +
                          (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u * u * u);
        }
        return [eje(0), eje(1)];
    }

    const COCHES = [
        { dorsal: "07", color: "#E8521A", radio: .05, semilla: .3, vuelta: 70 },
        { dorsal: "21", color: "#1D6FD1", radio: .065, semilla: 1.4, vuelta: 85 },
        { dorsal: "12", color: "#E8521A", radio: .04, semilla: 2.6, vuelta: 60 },
        { dorsal: "33", color: "#1D6FD1", radio: .075, semilla: 3.9, vuelta: 95 },
        { dorsal: "04", color: "#E8521A", radio: .055, semilla: 5.1, vuelta: 78 },
        { dorsal: "S1", color: "#0C2A55", radio: .03, semilla: 4.4, vuelta: 50, staff: true }
    ].map(function (c, i) {
        c.camino = circuito(c.semilla, c.radio);
        c.desfase = i / 6;
        c.estela = L.polyline([], { color: c.color, weight: 3, opacity: .85, lineCap: "round", interactive: false }).addTo(mapa);
        c.marca = L.marker(puntoCurva(c.camino, c.desfase), {
            interactive: false, keyboard: false,
            icon: L.divIcon({
                className: "", iconSize: [0, 0],
                html: '<span class="rt-coche' + (c.staff ? " staff" : "") + '" style="--color:' + c.color + '">' + c.dorsal + "</span>"
            })
        }).addTo(mapa);
        return c;
    });

    function pintar(ahora) {
        COCHES.forEach(function (c) {
            const t = ((ahora / 1000) / c.vuelta + c.desfase) % 1;
            c.marca.setLatLng(puntoCurva(c.camino, t));
            // Estela: el último trocito del recorrido
            const estela = [];
            for (let k = 24; k >= 0; k--) estela.push(puntoCurva(c.camino, (t - k * .006 + 1) % 1));
            c.estela.setLatLngs(estela);
        });
    }

    if (sinMovimiento) { pintar(20000); return; }

    // Solo se anima mientras la portada se ve (ahorra batería)
    let visible = true, inicio = performance.now();
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cajaDemo);
    (function bucle(ahora) {
        if (visible) pintar(ahora - inicio + 20000);
        requestAnimationFrame(bucle);
    })(performance.now());
}
