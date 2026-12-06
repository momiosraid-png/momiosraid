/* =========================================================
   BANNER DE COOKIES · MOMIOS RAID
   - Si la persona todavía no ha elegido, sale una barra abajo con
     "Aceptar todo", "Rechazar" y "Configurar".
   - La elección se guarda en el navegador (localStorage) y se puede
     cambiar cuando quiera desde "Configurar cookies" en el pie.
   - El contenido externo (vídeos de YouTube y formulario de JotForm)
     NO se carga hasta que se acepta.
   Para añadir otro tipo (por ejemplo "analitica"), añádelo a CATEGORIAS.
   ========================================================= */

(function () {
    const CLAVE = "momios-consentimiento";
    const VERSION = 1;      // si cambian las categorías, súbelo y se volverá a preguntar

    // Tipos de cookies que se pueden aceptar o rechazar
    const CATEGORIAS = [
        {
            id: "externo",
            nombre: "Contenido externo",
            texto: "Vídeos de YouTube (MomiosTV) y el formulario de inscripción de JotForm. Estos servicios pueden instalar sus propias cookies."
        }
    ];

    // ---------- Leer y guardar la elección ----------
    function leer() {
        try {
            const datos = JSON.parse(localStorage.getItem(CLAVE));
            return datos && datos.version === VERSION ? datos : null;
        } catch (e) { return null; }
    }
    function guardar(permisos) {
        const datos = { version: VERSION, fecha: new Date().toISOString(), permisos: permisos };
        try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { }
        eleccion = datos;
        cerrarBanner();
        cerrarPanel();
        aplicar();
    }
    function todas(valor) {
        const p = {};
        CATEGORIAS.forEach(function (c) { p[c.id] = valor; });
        return p;
    }
    let eleccion = leer();

    // ¿Está permitido este tipo? (lo usan web.js y esta página)
    function permitido(id) { return !!(eleccion && eleccion.permisos && eleccion.permisos[id]); }

    // ---------- La barra de abajo ----------
    const banner = document.createElement("div");
    banner.className = "cookies-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Aviso de cookies");
    banner.innerHTML =
        '<div class="cookies-texto">' +
        "<strong>Usamos cookies solo si nos dejas</strong>" +
        "<p>La web funciona sin ellas. Si aceptas, podrás ver los vídeos de YouTube y el formulario de inscripción, que son de otras empresas. " +
        '<a href="cookies.html">Más información</a></p>' +
        "</div>" +
        '<div class="cookies-botones">' +
        '<button type="button" class="boton boton-borde-azul" data-accion="configurar">Configurar</button>' +
        '<button type="button" class="boton boton-borde-azul" data-accion="rechazar">Rechazar</button>' +
        '<button type="button" class="boton boton-naranja" data-accion="aceptar">Aceptar todo</button>' +
        "</div>";
    document.body.appendChild(banner);

    function abrirBanner() { banner.classList.add("abierto"); document.body.classList.add("con-banner-cookies"); }
    function cerrarBanner() { banner.classList.remove("abierto"); document.body.classList.remove("con-banner-cookies"); }

    // ---------- El panel de "Configurar" ----------
    const panel = document.createElement("div");
    panel.className = "cookies-panel";
    panel.hidden = true;
    panel.innerHTML =
        '<div class="cookies-caja" role="dialog" aria-modal="true" aria-labelledby="cookies-titulo">' +
        '<h2 id="cookies-titulo">Configurar cookies</h2>' +
        "<p>Elige qué permites. Puedes cambiarlo cuando quieras desde «Configurar cookies», al final de cada página.</p>" +
        '<div class="cookies-opcion"><div><strong>Necesarias</strong><p>Guardan tu elección sobre las cookies y la lista de material que vayas marcando. Siempre activas.</p></div>' +
        '<span class="cookies-siempre">Siempre</span></div>' +
        CATEGORIAS.map(function (c) {
            return '<label class="cookies-opcion" for="cookie-' + c.id + '"><div><strong>' + c.nombre + "</strong><p>" + c.texto + "</p></div>" +
                '<input type="checkbox" class="interruptor" id="cookie-' + c.id + '" data-categoria="' + c.id + '"></label>';
        }).join("") +
        '<div class="cookies-botones">' +
        '<button type="button" class="boton boton-borde-azul" data-accion="rechazar">Rechazar todo</button>' +
        '<button type="button" class="boton boton-naranja" data-accion="guardar">Guardar mi elección</button>' +
        "</div></div>";
    document.body.appendChild(panel);

    let ultimoFoco = null;
    function abrirPanel() {
        ultimoFoco = document.activeElement;
        panel.querySelectorAll("[data-categoria]").forEach(function (c) { c.checked = permitido(c.dataset.categoria); });
        panel.hidden = false;
        panel.querySelector("[data-categoria], button").focus();
    }
    function cerrarPanel() {
        if (panel.hidden) return;
        panel.hidden = true;
        if (ultimoFoco) ultimoFoco.focus();
    }
    panel.addEventListener("click", function (e) { if (e.target === panel) cerrarPanel(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) cerrarPanel(); });

    // ---------- Botones ----------
    document.addEventListener("click", function (e) {
        const boton = e.target.closest("[data-accion]");
        if (!boton) return;
        const accion = boton.dataset.accion;
        if (accion === "aceptar") guardar(todas(true));
        if (accion === "rechazar") guardar(todas(false));
        if (accion === "configurar") abrirPanel();
        if (accion === "guardar") {
            const p = {};
            panel.querySelectorAll("[data-categoria]").forEach(function (c) { p[c.dataset.categoria] = c.checked; });
            guardar(p);
        }
    });
    // Cualquier enlace o botón con data-configurar-cookies abre el panel (el del pie, el de la política…)
    // y cualquier botón con data-aceptar-externo acepta el contenido externo (el aviso del formulario)
    document.addEventListener("click", function (e) {
        if (e.target.closest("[data-configurar-cookies]")) { e.preventDefault(); abrirPanel(); }
        if (e.target.closest("[data-aceptar-externo]")) { window.MomiosCookies.aceptarExterno(); }
    });

    // ---------- Contenido externo bloqueado hasta aceptar ----------
    function aplicar() {
        // Formulario de JotForm (inscripciones.html): el iframe lleva la dirección en data-src
        document.querySelectorAll("iframe[data-src]").forEach(function (marco) {
            const aviso = marco.previousElementSibling && marco.previousElementSibling.classList.contains("bloqueo-externo")
                ? marco.previousElementSibling : null;
            if (permitido("externo")) {
                if (!marco.src) marco.src = marco.dataset.src;
                marco.hidden = false;
                if (aviso) aviso.hidden = true;
            } else {
                marco.hidden = true;
                if (aviso) aviso.hidden = false;
            }
        });
    }

    // Para web.js: pedir permiso antes de cargar un vídeo
    window.MomiosCookies = {
        permitido: permitido,
        abrirPanel: abrirPanel,
        aceptarExterno: function () {
            const p = (eleccion && eleccion.permisos) ? Object.assign({}, eleccion.permisos) : todas(false);
            p.externo = true;
            guardar(p);
        }
    };

    if (!eleccion) abrirBanner();
    aplicar();
})();
