/* ==========================================================
   LEVIATÁN · páginas de catálogo (música, cómics, libros, objetos)
   Requiere css/leviatan-base.css. Las tarjetas las genera
   js/catalogo.js dentro de #resultados.
   ========================================================== */

.lv-catalog { width: 100%; max-width: 1600px; margin: 0 auto; padding: 72px 7vw 110px; }

.lv-catalog-heading { display: flex; justify-content: space-between; align-items: end; gap: 30px; margin-bottom: 34px; }
.lv-catalog-heading .eyebrow { margin-bottom: 18px; }
.lv-catalog-heading h1 {
  margin: 0;
  color: var(--lv-paper);
  font-size: clamp(2.2rem, 4.6vw, 4rem) !important;
  line-height: 1.05 !important;
  text-transform: uppercase;
}
.lv-catalog-heading > p { max-width: 360px; margin: 0 4vw 5px 20px; color: var(--lv-muted); font-size: .95rem; line-height: 1.7; }

/* Buscador */
.lv-search-panel { margin: 0 0 24px; padding: 22px 24px 24px; border: 1px solid var(--lv-line); background: var(--lv-panel); }
.lv-search-meta, .lv-results-label {
  display: flex; justify-content: space-between; gap: 15px;
  color: #8da5a8; font: 700 .78rem "Rajdhani", sans-serif; letter-spacing: .14em; text-transform: uppercase;
}
.lv-search-meta { margin-bottom: 14px; }
.lv-search {
  display: flex; align-items: center; gap: 13px; width: 100%; min-height: 56px; padding: 0 16px;
  border: 1px solid rgba(133, 185, 191, .3); background: #030708;
}
.lv-search:focus-within { border-color: var(--leviatan-ice); }
.lv-search-icon { color: var(--leviatan-ice); font-size: 24px; line-height: 1; }
#buscador {
  width: 100%; min-width: 0; padding: 14px 0; border: 0; outline: 0; background: transparent;
  color: var(--lv-paper); font: 500 16px "Exo 2", sans-serif; /* 16px evita el zoom automático en iPhone */
}
#buscador:focus-visible { outline: none; }
#buscador::placeholder { color: #6f8588; }
.lv-results-label { margin: 0 0 17px; padding-bottom: 12px; border-bottom: 1px solid var(--lv-line); }

/* Grilla y tarjetas */
.lv-catalog #resultados { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; align-items: stretch; }
.lv-catalog #resultados .card {
  min-width: 0; overflow: hidden; display: flex; flex-direction: column;
  border: 1px solid var(--lv-line); background: linear-gradient(145deg, #0d181c, #04090b); box-shadow: none;
  transition: border-color .2s, transform .2s;
}
.lv-catalog #resultados .card:hover { border-color: rgba(121, 220, 231, .7); transform: translateY(-3px); }
.lv-catalog #resultados .card img {
  width: 100%; aspect-ratio: 1 / 1; object-fit: contain; padding: 12px;
  border-bottom: 1px solid var(--lv-line); background: #030708;
}
.lv-catalog #resultados .card-body { display: flex; flex: 1; min-height: 205px; flex-direction: column; padding: 14px; }
.lv-catalog #resultados .card h3 {
  margin: 0 0 8px; color: var(--leviatan-ice);
  font: 700 .8rem/1.5 "Rajdhani", sans-serif !important; letter-spacing: .1em !important; text-transform: uppercase;
}
.lv-catalog #resultados .card p { margin: 0 0 6px; color: var(--lv-muted); font-size: .8rem; line-height: 1.55; overflow-wrap: anywhere; }
.lv-catalog #resultados .card p strong { color: var(--lv-paper); font-size: .95rem; }
.lv-catalog #resultados .precio-container { margin: 10px 0 13px; }
.lv-catalog #resultados .precio,
.lv-catalog #resultados .precio-bonificado {
  display: inline-block; padding: 6px 10px; border: 1px solid rgba(121, 220, 231, .35);
  background: #0a1418; color: var(--lv-paper); font: 700 1.1rem "Rajdhani", sans-serif; box-shadow: none;
}

/* Botones de la tarjeta: misma placa metálica que el resto del sitio */
.lv-catalog #resultados .btn-agregar-catalogo,
.lv-catalog #resultados .btn-whatsapp {
  display: flex; align-items: center; justify-content: center; width: 100%; min-height: 42px;
  padding: 9px 18px; border: 1px solid rgba(121, 220, 231, .5); color: #e9f7f7;
  font: 700 .8rem "Rajdhani", sans-serif; letter-spacing: .12em; text-transform: uppercase;
  text-align: center; text-decoration: none; cursor: pointer; box-sizing: border-box;
  clip-path: polygon(0 50%, 8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%);
  transition: box-shadow .2s;
}
.lv-catalog #resultados .btn-agregar-catalogo { margin: 0 0 9px; background: linear-gradient(135deg, #16414a, #0b2026); }
.lv-catalog #resultados .btn-whatsapp { margin: auto 0 0; background: #071114; border-color: rgba(121, 220, 231, .3); }
.lv-catalog #resultados .btn-agregar-catalogo:hover:not(:disabled),
.lv-catalog #resultados .btn-whatsapp:hover { box-shadow: 0 0 22px rgba(71, 194, 207, .22); }
.lv-catalog #resultados .btn-agregar-catalogo:disabled { cursor: default; opacity: .55; }

.lv-catalog #resultados .sin-resultados {
  grid-column: 1 / -1; padding: 40px 20px; border: 1px dashed var(--lv-line); color: var(--lv-muted); text-align: center;
}

/* La promoción local de General Cabrera no se muestra en Música. */
body[data-catalogo="musica"] .lv-catalog #resultados .beneficio-local-slot { display: none !important; }

@media (max-width: 1100px) { .lv-catalog #resultados { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (max-width: 900px) {
  .lv-catalog-heading { display: block; }
  .lv-catalog-heading > p { margin: 18px 0 0; }
  .lv-catalog #resultados { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .lv-catalog { padding: 80px 22px; }
  .lv-search-panel { padding: 17px; }
  .lv-search-meta, .lv-results-label { flex-direction: column; gap: 8px; }
  .lv-catalog #resultados { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .lv-catalog #resultados .card-body { min-height: 190px; padding: 11px; }
  .lv-catalog #resultados .card p { font-size: .75rem; }
}
@media (max-width: 360px) { .lv-catalog #resultados { grid-template-columns: 1fr; } }

/* ---------- Estados de carga ---------- */
.lv-catalog #resultados .card img.lv-loading {
  background: linear-gradient(110deg, #0a1418 30%, #12252b 50%, #0a1418 70%) 0 0 / 200% 100%;
  animation: lv-shimmer 1.3s linear infinite;
}
@keyframes lv-shimmer { to { background-position: -200% 0; } }

/* ---------- "Ver más" ---------- */
.lv-more { grid-column: 1 / -1; display: flex; justify-content: center; padding: 26px 0 4px; }
.lv-more__btn {
  min-height: 48px; padding: 12px 38px; cursor: pointer; color: #e9f7f7;
  border: 1px solid rgba(121, 220, 231, .55); background: linear-gradient(135deg, #16414a, #0b2026);
  font: 700 .85rem "Rajdhani", sans-serif; letter-spacing: .14em;
  clip-path: polygon(0 50%, 6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%);
}
.lv-more__btn:hover { box-shadow: 0 0 24px rgba(71, 194, 207, .22); }
