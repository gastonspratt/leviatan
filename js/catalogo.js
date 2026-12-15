/* CATÁLOGO — Leviatán (música y cómics)
   Cambios respecto de la versión anterior:
   - Búsqueda con retardo (no dispara una consulta por cada tecla) y por palabras sueltas.
   - Las tarjetas se dibujan de una sola vez y de a 24 ("Ver más").
   - Portadas y precios se buscan en cola, con límite de consultas simultáneas, y
     la cola se descarta al cambiar de búsqueda.
   - Mientras se busca una portada se muestra un esqueleto, no "SIN PORTADA".
   - Un fallo de red ya no se guarda para siempre como "sin portada".
   - Los cómics sin precio muestran "Precio a consultar". */

const URL_SHEET =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR_LPxA_j_r4zr2_LJAlf03uqkXrW2uj1dZE-diFxU8TD0ta0uh5_CFFoZdmbPVdCAJfg6dOfyjWVgt/pub?gid=0&single=true&output=csv";

const URL_SHEET_COMICS =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR_LPxA_j_r4zr2_LJAlf03uqkXrW2uj1dZE-diFxU8TD0ta0uh5_CFFoZdmbPVdCAJfg6dOfyjWVgt/pub?gid=2096118978&single=true&output=csv";

const URL_PROXY_DISCOGS = "https://leviatan-portadas.f-g-spratt.workers.dev";
const URL_PROXY_COMICS = "https://leviatan-portadas.f-g-spratt.workers.dev/comic";
const WHATSAPP_NUMERO = "5493584283858";

const CACHE_KEY = "leviatan_portadas_cache_v3";
const CACHE_COMICS_KEY = "leviatan_comic_ovni_cache_v2";
const CACHE_NEGATIVO_MS = 6 * 60 * 60 * 1000;
const POR_PAGINA = 24;
const PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function leerCache(k) {
    try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch { return {}; }
}
function guardarCache(k, o) {
    try { localStorage.setItem(k, JSON.stringify(o)); } catch { /* sin espacio: se ignora */ }
}
try { localStorage.removeItem("leviatan_portadas_cache_v2"); } catch { /* nada */ }

let cachePortadas = leerCache(CACHE_KEY);
let cachePortadasComics = leerCache(CACHE_COMICS_KEY);

function claveItem(artista, album) {
    return ((artista || "") + "___" + (album || "")).toLowerCase().trim();
}

function claveComic(item) {
    const isbn = limpiarISBN(item["Código universal"]);
    if (isbn) return `isbn_${isbn}`;
    return ("comic_" + (item["Título"] || "") + "___" + (item.Serie || "") + "___" + (item["Número"] || "")).toLowerCase().trim();
}

function tieneImagenValida(valor) {
    const v = (valor || "").trim().toLowerCase();
    if (!v) return false;
    if (v.includes("sin-portada") || v.includes("sin_portada") || v === "sinportada") return false;
    return true;
}

function obtenerRutaImagen(valor) {
    if (!tieneImagenValida(valor)) return "img/sin-portada.png";
    const imagen = valor.trim();
    if (imagen.startsWith("http://") || imagen.startsWith("https://")) return imagen;
    if (imagen.startsWith("img/")) return imagen;
    return `img/${imagen}`;
}

function limpiarISBN(valor) {
    return (valor || "").toString().replace(/[^0-9Xx]/g, "").trim();
}

function escapeHtml(valor) {
    return (valor || "").toString()
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function escapeAttribute(valor) {
    return escapeHtml(valor).replace(/`/g, "&#096;");
}

function obtenerConfigAdmin() {
    try {
        return JSON.parse(localStorage.getItem("leviatan_config_v1") || '{"porcentaje":0,"mostrarTachado":true}');
    } catch {
        return { porcentaje: 0, mostrarTachado: true };
    }
}

function parsearPrecio(valor) {
    if (valor === null || valor === undefined) return null;
    let texto = String(valor).trim();
    if (!texto) return null;
    texto = texto.replace(/[^0-9,.-]/g, "");
    if (texto.includes(",") && texto.includes(".")) {
        if (texto.lastIndexOf(",") > texto.lastIndexOf(".")) texto = texto.replace(/\./g, "").replace(",", ".");
        else texto = texto.replace(/,/g, "");
    } else if (/^-?\d{1,3}[.,]\d{3}$/.test(texto)) {
        texto = texto.replace(/[.,]/g, "");
    } else if (texto.includes(",")) {
        texto = texto.replace(/\./g, "").replace(",", ".");
    } else if ((texto.match(/\./g) || []).length > 1) {
        texto = texto.replace(/\./g, "");
    }
    const numero = Number(texto);
    return Number.isFinite(numero) ? numero : null;
}

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(valor);
}

function obtenerPrecioComic(item) {
    const base = parsearPrecio(item.Precio);
    if (base === null) return { base: null, final: null, porcentaje: 0 };
    const config = obtenerConfigAdmin();
    const porcentaje = Math.max(0, Number(config.porcentaje) || 0);
    return { base, final: base * (1 - porcentaje / 100), porcentaje };
}

function renderizarPrecio(item) {
    const precio = item.Tipo === "COMIC"
        ? obtenerPrecioComic(item)
        : { base: parsearPrecio(item.Precio), final: parsearPrecio(item.Precio), porcentaje: 0 };

    if (precio.final === null) return "";

    if (item.Tipo !== "COMIC" || precio.porcentaje <= 0) {
        return `<div class="precio">${escapeHtml(formatearPrecio(precio.final))}</div>`;
    }

    const config = obtenerConfigAdmin();
    const tachado = config.mostrarTachado !== false
        ? `<span class="precio-tachado">${escapeHtml(formatearPrecio(precio.base))}</span>` : "";

    return `<div class="precio-container">${tachado}<span class="precio-bonificado">${escapeHtml(formatearPrecio(precio.final))}</span><span class="tag-descuento">-${precio.porcentaje}%</span></div>`;
}

function armarLinkWhatsApp(item) {
    let mensaje;
    if (item.Tipo === "COMIC") {
        const titulo = [item["Título"], item.Serie ? `(${item.Serie})` : "", item["Número"] ? `Nº ${item["Número"]}` : ""].filter(Boolean).join(" ");
        const precio = obtenerPrecioComic(item);
        mensaje = `Hola! Te consulto por este cómic:\n${titulo}` + (precio.final !== null ? `\nPrecio: ${formatearPrecio(precio.final)}` : "");
    } else {
        mensaje = `Hola! Te consulto por este disco:\n${item.Artista} - ${item.Album}` + (item.Precio ? `\nPrecio: ${item.Precio}` : "");
    }
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

function limpiarParaBusqueda(texto) {
    return (texto || "")
        .replace(/\(.*?\)/g, "").replace(/\[.*?\]/g, "")
        .replace(/\b(reedicion|reedición|bootleg|vinilo|vinyl|lp|cd|remaster(izado)?|edicion|edición|import|importado)\b/gi, "")
        .replace(/\s+/g, " ").trim();
}

async function buscarPortadaDiscogs(artista, album) {
    try {
        const a = encodeURIComponent(limpiarParaBusqueda(artista));
        const b = encodeURIComponent(limpiarParaBusqueda(album));
        const resp = await fetch(`${URL_PROXY_DISCOGS}?artist=${a}&album=${b}`);
        if (!resp.ok) return null;
        const data = await resp.json();
        return data.cover || null;
    } catch (e) {
        console.warn("Discogs falló:", artista, album, e);
        return null;
    }
}

async function buscarPortadaItunes(artista, album) {
    try {
        const termino = encodeURIComponent(`${limpiarParaBusqueda(artista)} ${limpiarParaBusqueda(album)}`);
        const resp = await fetch(`https://itunes.apple.com/search?term=${termino}&entity=album&limit=1`);
        if (!resp.ok) return null;
        const data = await resp.json();
        if (data.results && data.results.length > 0 && data.results[0].artworkUrl100) {
            return data.results[0].artworkUrl100.replace("100x100bb", "600x600bb");
        }
        return null;
    } catch (e) {
        console.warn("iTunes falló:", artista, album, e);
        return null;
    }
}

// Devuelve { url, deCache }. Lo encontrado se recuerda siempre; lo NO encontrado, solo 6 horas.
async function buscarPortada(artista, album) {
    const clave = claveItem(artista, album);
    const g = cachePortadas[clave];
    if (g && (g.url || Date.now() - (g.t || 0) < CACHE_NEGATIVO_MS)) {
        return { url: g.url || null, deCache: true };
    }
    let url = await buscarPortadaDiscogs(artista, album);
    if (!url) url = await buscarPortadaItunes(artista, album);
    cachePortadas[clave] = { url: url || null, t: Date.now() };
    guardarCache(CACHE_KEY, cachePortadas);
    return { url, deCache: false };
}

async function buscarDatosComic(item) {
    const clave = claveComic(item);
    const guardado = cachePortadasComics[clave];

    if (guardado) {
        const vigente = guardado.cover || guardado.precio || Date.now() - (guardado.t || 0) < CACHE_NEGATIVO_MS;
        if (vigente) return { ...guardado, deCache: true };
    }

    const params = new URLSearchParams();
    const isbn = limpiarISBN(item["Código universal"]);
    if (isbn) params.set("isbn", isbn);
    if (item.Franquicia) params.set("franquicia", item.Franquicia);
    if (item.SerieOriginal) params.set("serie", item.SerieOriginal);
    if (item["Número"]) params.set("numero", item["Número"]);

    try {
        const resp = await fetch(`${URL_PROXY_COMICS}?${params}`);
        if (!resp.ok) {
            console.warn("Proxy de cómics respondió:", resp.status, clave);
            return { cover: null, precio: null };
        }
        const data = await resp.json();
        const resultado = {
            cover: data.cover || null,
            precio: Number(data.precio) > 0 ? Number(data.precio) : null,
            t: Date.now()
        };
        cachePortadasComics[clave] = resultado;
        guardarCache(CACHE_COMICS_KEY, cachePortadasComics);
        return resultado;
    } catch (e) {
        console.warn("Proxy de cómics falló:", clave, e);
        return { cover: null, precio: null };
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const buscador = document.getElementById("buscador");
    const resultados = document.getElementById("resultados");
    if (!buscador || !resultados) return;

    const pagina = document.body.dataset.catalogo || "todo";
    const MAX_ACTIVOS = pagina === "comics" ? 3 : pagina === "musica" ? 1 : 2;
    const cantidadDestacados = pagina === "musica" ? 10 : 12;

    let catalogo = [];
    const porClave = new Map();
    let listaActual = [];
    let visibles = 0;
    let cola = [];
    let activos = 0;

    const claveDe = item => item.Tipo === "COMIC" ? claveComic(item) : claveItem(item.Artista, item.Album);
    const esperar = ms => new Promise(r => setTimeout(r, ms));

    /* ---------- Búsqueda por palabras sueltas ---------- */
    function normalizarTexto(t) {
        return (t || "").toString().toLowerCase().normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    }

    function pajar(item) {
        if (item._p) return item._p;
        const campos = item.Tipo === "COMIC"
            ? [item["Título"], item.Serie, item.Franquicia, item.SerieOriginal, item["Número"], item.Editorial,
               item.Guion, item.Arte, item.Origen, item["Código universal"], item["Año de lanzamiento"]]
            : [item.Artista, item.Album, item.Sello, item.Origen, item["Año de lanzamiento"]];
        const spaced = " " + normalizarTexto(campos.join(" ")) + " ";
        item._p = [spaced, spaced.replace(/ /g, "")];
        return item._p;
    }

    function filtrar(texto) {
        const tokens = normalizarTexto(texto).split(" ").filter(Boolean);
        return catalogo.filter(item => {
            const [sp, cp] = pajar(item);
            return tokens.every(t => t.length <= 2 ? sp.includes(" " + t + " ") : (sp.includes(t) || cp.includes(t)));
        });
    }

    function obtenerDestacados(cantidad) {
        const copia = [...catalogo];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia.slice(0, cantidad);
    }

    /* ---------- Beneficio General Cabrera ---------- */
    function renderBeneficio(card, item, activo) {
        const slot = card.querySelector(".beneficio-local-slot");
        if (!slot) return;
        // La promoción de General Cabrera no corresponde a CDs.
        if (!item || item.Tipo !== "COMIC" || !activo) { slot.innerHTML = ""; return; }
        const base = obtenerPrecioComic(item).final;
        if (base === null || base === undefined || !Number.isFinite(Number(base))) {
            slot.innerHTML = '<span class="beneficio-local-aviso">15% adicional y envío gratis en General Cabrera</span>';
            return;
        }
        const local = Number(base) * 0.85;
        slot.innerHTML = `<span class="beneficio-local-aviso">General Cabrera: ${escapeHtml(formatearPrecio(local))} · 15% adicional + envío gratis</span>`;
    }

    function actualizarPreciosLocales() {
        const activo = localStorage.getItem("leviatan_cabrera_local_v1") === "true";
        document.querySelectorAll(".card[data-card]").forEach(card => {
            renderBeneficio(card, porClave.get(card.dataset.card), activo);
        });
    }
    document.addEventListener("leviatan:local-change", actualizarPreciosLocales);

    /* ---------- Tarjetas ---------- */
    function tarjetaHTML(item) {
        const esComic = item.Tipo === "COMIC";
        const titulo = esComic ? (item["Título"] || "") : (item.Album || "");
        const subtitulo = esComic
            ? [item.Serie, item["Número"] ? `Nº ${item["Número"]}` : ""].filter(Boolean).join(" · ")
            : (item.Artista || "");
        const editorialOSello = esComic ? (item.Editorial || "") : (item.Sello || "");
        const anio = item["Año de lanzamiento"] || "";
        const clave = claveDe(item);

        const necesitaPortada = !tieneImagenValida(item.Imagen);
        const necesitaPrecio = esComic && parsearPrecio(item.Precio) === null;
        const imagen = necesitaPortada ? PLACEHOLDER : obtenerRutaImagen(item.Imagen);

        const precioHTML = renderizarPrecio(item) ||
            (necesitaPrecio
                ? '<span class="precio-cargando">Buscando precio…</span>'
                : '<span class="precio-consultar">Precio a consultar</span>');

        const precioDato = esComic ? obtenerPrecioComic(item).final : parsearPrecio(item.Precio);

        return `
        <article class="card" data-card="${escapeAttribute(clave)}">
            <img data-key="${escapeAttribute(clave)}" src="${escapeAttribute(imagen)}" alt="${escapeHtml(titulo)}"
                 ${necesitaPortada ? 'class="lv-loading"' : ""} loading="lazy" decoding="async"
                 onerror="this.onerror=null;this.classList.remove('lv-loading');this.src='img/sin-portada.png'">
            <div class="card-body">
                <h3>${escapeHtml(subtitulo)}</h3>
                <p><strong>${escapeHtml(titulo)}</strong></p>
                <p>${escapeHtml(editorialOSello)}</p>
                ${esComic && item.Guion ? `<p><strong>Guion:</strong> ${escapeHtml(item.Guion)}</p>` : ""}
                ${esComic && item.Arte ? `<p><strong>Arte:</strong> ${escapeHtml(item.Arte)}</p>` : ""}
                <p>${escapeHtml(item.Origen || "")}</p>
                ${anio ? `<p>${escapeHtml(anio)}</p>` : ""}
                <p>${escapeHtml(item.Estado || "")}</p>
                <div class="precio-slot">${precioHTML}</div>
                <div class="beneficio-local-slot" data-local-precio="${escapeAttribute(clave)}"></div>
                <button type="button" class="btn-agregar-catalogo" data-agregar="${escapeAttribute(clave)}"
                    data-tipo="${esComic ? "COMIC" : "CD"}"
                    data-artista="${escapeAttribute(item.Artista || "")}" data-album="${escapeAttribute(item.Album || "")}"
                    data-titulo="${escapeAttribute(item["Título"] || "")}" data-serie="${escapeAttribute(item.Serie || "")}"
                    data-numero="${escapeAttribute(item["Número"] || "")}" data-editorial="${escapeAttribute(item.Editorial || "")}"
                    data-estado="${escapeAttribute(item.Estado || "")}"
                    data-precio="${Number(precioDato) || 0}">AGREGAR A LA COMANDA</button>
                <a class="btn-whatsapp" href="${escapeAttribute(armarLinkWhatsApp(item))}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
            </div>
        </article>`;
    }

    function actualizarPrecioTarjeta(card, item) {
        const slot = card.querySelector(".precio-slot");
        if (slot) slot.innerHTML = renderizarPrecio(item) || '<span class="precio-consultar">Precio a consultar</span>';
        const boton = card.querySelector("[data-agregar]");
        if (boton) {
            const final = item.Tipo === "COMIC" ? obtenerPrecioComic(item).final : parsearPrecio(item.Precio);
            boton.dataset.precio = String(Number(final) || 0);
        }
        const wsp = card.querySelector(".btn-whatsapp");
        if (wsp) wsp.href = armarLinkWhatsApp(item);
        renderBeneficio(card, item, localStorage.getItem("leviatan_cabrera_local_v1") === "true");
    }

    /* ---------- Cola de portadas y precios ---------- */
    async function resolverPendiente(t) {
        const { item, clave, necesitaPortada, necesitaPrecio } = t;
        let url = null;
        let deCache = false;

        try {
            if (item.Tipo === "COMIC") {
                const d = await buscarDatosComic(item);
                deCache = Boolean(d.deCache);
                if (d.cover && necesitaPortada) url = d.cover;
                if (d.precio && parsearPrecio(item.Precio) === null) item.Precio = String(d.precio);
            } else {
                const r = await buscarPortada(item.Artista, item.Album);
                url = r.url;
                deCache = r.deCache;
            }
        } catch (e) {
            console.warn("No se pudo completar:", clave, e);
        } finally {
            document.querySelectorAll(`[data-card="${CSS.escape(clave)}"]`).forEach(card => {
                if (necesitaPortada) {
                    const img = card.querySelector("img");
                    if (img) {
                        img.classList.remove("lv-loading");
                        img.src = url || "img/sin-portada.png";
                    }
                }
                if (necesitaPrecio) actualizarPrecioTarjeta(card, item);
            });
        }

        if (!deCache) await esperar(item.Tipo === "COMIC" ? 600 : 1100);
    }

    function bombear() {
        while (activos < MAX_ACTIVOS && cola.length) {
            const t = cola.shift();
            activos++;
            resolverPendiente(t).finally(() => { activos--; bombear(); });
        }
    }

    /* ---------- Resultados ---------- */
    function agregarTarjetas() {
        const lote = listaActual.slice(visibles, visibles + POR_PAGINA);
        const previo = resultados.querySelector(".lv-more");
        if (previo) previo.remove();

        resultados.insertAdjacentHTML("beforeend", lote.map(tarjetaHTML).join(""));
        visibles += lote.length;

        if (visibles < listaActual.length) {
            resultados.insertAdjacentHTML("beforeend",
                `<div class="lv-more"><button type="button" class="lv-more__btn">VER MÁS · ${listaActual.length - visibles} RESTANTES</button></div>`);
        }

        lote.forEach(item => {
            const necesitaPortada = !tieneImagenValida(item.Imagen);
            const necesitaPrecio = item.Tipo === "COMIC" && parsearPrecio(item.Precio) === null;
            if (necesitaPortada || necesitaPrecio) {
                cola.push({ item, clave: claveDe(item), necesitaPortada, necesitaPrecio });
            }
        });

        actualizarPreciosLocales();
        document.dispatchEvent(new Event("leviatan:catalogo-renderizado"));
        bombear();
    }

    function mostrarResultados(lista) {
        cola = []; // lo que no empezó a buscarse de la lista anterior se descarta
        listaActual = lista;
        visibles = 0;

        if (lista.length === 0) {
            resultados.style.display = "block";
            resultados.innerHTML = '<div class="sin-resultados">No se encontraron resultados. Probá con otra palabra o escribinos por WhatsApp.</div>';
            return;
        }
        resultados.style.display = "grid";
        resultados.innerHTML = "";
        agregarTarjetas();
    }

    resultados.addEventListener("click", e => {
        if (e.target.closest(".lv-more__btn")) agregarTarjetas();
    });

    /* ---------- Carga de datos ---------- */
    function normalizarComic(item) {
        const franquicia = (item.Franquicia || "").trim();
        const serie = (item.Serie || "").trim();

        const normalizarEncabezado = texto => String(texto || "").normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

        const buscarColumna = (fila, expresion) => {
            const clave = Object.keys(fila).find(nombre => expresion.test(normalizarEncabezado(nombre)));
            return clave ? String(fila[clave] || "").trim() : "";
        };

        const guion = item.Guion || item.Guionista || item["Guión"] || item["Guionistas"] ||
            buscarColumna(item, /guion|guionista|script|writer|escrit/);

        const arte = item.Arte || item.Dibujante || item.Dibujantes || item.Dibujo || item.Dibujos ||
            item.Ilustrador || item.Ilustradora || item.Ilustracion || item.Artista || item.Artistas ||
            item.Penciller || item.Penciler || item.Inker || item.Lapices || item.Lapiz ||
            buscarColumna(item, /arte|dibuj|ilustr|lapiz|pencil|penciller|penciler|inker|artist|artistico|artistica/);

        // Imagen: la columna Imagen, o cualquier otra celda que sea claramente una URL de imagen.
        const propia = String(item.Imagen || "").trim();
        const pareceImagen = v => /^https?:\/\//i.test(v) && (
            v === propia ||
            /\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(v) ||
            /googleusercontent|cloudinary|imgur|images?\./i.test(v));
        const imagen = [propia, ...Object.values(item)]
            .map(v => (v || "").toString().trim()).find(pareceImagen) || propia;

        return {
            ...item,
            "Título": serie || franquicia,
            Serie: serie ? franquicia : "",
            SerieOriginal: serie,
            Guion: guion,
            Arte: arte,
            "Código universal": item.ISBN || "",
            Imagen: imagen
        };
    }

    function cargarCSV(url, tipo) {
        return new Promise(resolve => {
            Papa.parse(url, {
                download: true, header: true, skipEmptyLines: true,
                complete: resultado => {
                    resolve(resultado.data.map(item => {
                        const fila = { ...item, Tipo: tipo };
                        return tipo === "COMIC" ? normalizarComic(fila) : fila;
                    }));
                },
                error: error => {
                    console.error(`No se pudo cargar ${tipo}:`, error);
                    resolve([]);
                }
            });
        });
    }

    resultados.innerHTML = '<div class="sin-resultados">Cargando catálogo…</div>';
    resultados.style.display = "block";

    Promise.all([cargarCSV(URL_SHEET, "CD"), cargarCSV(URL_SHEET_COMICS, "COMIC")]).then(([cds, comics]) => {
        const catalogoCDs = cds.filter(i => (i.Artista || "").trim() && (i.Album || "").trim());
        const catalogoComics = comics.filter(i => (i["Título"] || "").trim());

        catalogo = pagina === "comics" ? catalogoComics
                 : pagina === "musica" ? catalogoCDs
                 : [...catalogoCDs, ...catalogoComics];

        catalogo.forEach(item => porClave.set(claveDe(item), item));

        if (!catalogo.length) {
            resultados.innerHTML = '<div class="sin-resultados">No pudimos cargar el catálogo. Probá recargar la página.</div>';
            return;
        }
        mostrarResultados(obtenerDestacados(cantidadDestacados));
    });

    /* ---------- Buscador (con retardo) ---------- */
    let temporizador;
    function buscarAhora() {
        if (!catalogo.length) return;
        const texto = buscador.value;
        if (!normalizarTexto(texto)) {
            mostrarResultados(obtenerDestacados(cantidadDestacados));
            return;
        }
        mostrarResultados(filtrar(texto));
    }
    buscador.addEventListener("input", () => {
        clearTimeout(temporizador);
        temporizador = setTimeout(buscarAhora, 200);
    });
    buscador.addEventListener("search", buscarAhora);
});
