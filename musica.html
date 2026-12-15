/* ==========================================================
   LEVIATÁN · script compartido (todas las páginas)
   - Menú móvil
   - Botón flotante de WhatsApp
   - Promo para cabrerenses (ventana grande al ingresar)
   - Animación y aviso al agregar productos al pedido
   ========================================================== */
(function () {
  'use strict';

  /* ---------- CONFIGURACIÓN ---------- */
  var WA_NUMBER = '5493584283858';
  var WA_TEXT = 'Hola Leviatán, vi la web y quería consultar por...';
  var INSTAGRAM = 'https://www.instagram.com/tiendaleviatan/';
  var LOCAL_KEY = 'leviatan_cabrera_local_v1'; // el mismo que usa carrito.js

  var PROMO = {
    activa: true,
    kicker: 'General Cabrera · Córdoba',
    titulo: 'Promo para',
    tituloEm: 'cabrerenses',
    texto: 'Si sos de General Cabrera, tenés 15% adicional sobre el precio final y envío gratis en cómics, libros y objetos.',
    aviso: 'No aplica a CDs.',
    botonActivar: 'Activar mi beneficio',
    botonActivarYVer: 'Activar y ver cómics',
    botonCerrar: 'Ahora no'
  };

  var reducirMovimiento = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- WhatsApp ---------- */
  var waValido = /^\d{10,15}$/.test(WA_NUMBER);
  function waUrl(texto) {
    return waValido ? 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(texto) : INSTAGRAM;
  }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waUrl(a.getAttribute('data-wa-text') || WA_TEXT);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  window.LEVIATAN = { whatsapp: waValido ? WA_NUMBER : null, whatsappUrl: waUrl(WA_TEXT) };

  if (waValido && !document.querySelector('.wa-float')) {
    var f = document.createElement('a');
    f.className = 'wa-float';
    f.href = waUrl(WA_TEXT);
    f.target = '_blank';
    f.rel = 'noopener';
    f.setAttribute('aria-label', 'Consultar por WhatsApp');
    f.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg><span>CONSULTAR</span>';
    document.body.appendChild(f);
  }

  /* ---------- Aviso (toast) ---------- */
  var toast, toastTimer;
  function mostrarToast(texto, conLink) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'lv-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    var href = document.getElementById('comanda') ? '#comanda' : 'index.html#comanda';
    toast.innerHTML = '<span class="lv-toast__check" aria-hidden="true">✓</span><span class="lv-toast__msg"></span>' +
      (conLink ? '<a class="lv-toast__link" href="' + href + '">VER PEDIDO</a>' : '');
    toast.querySelector('.lv-toast__msg').textContent = texto;
    var link = toast.querySelector('.lv-toast__link');
    if (link) {
      link.addEventListener('click', function (e) {
        var abrir = document.getElementById('leviatan-cart-open');
        if (abrir) { e.preventDefault(); abrir.click(); }
      });
    }
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3400);
  }

  /* ---------- Promo para cabrerenses ---------- */
  function esLocalActivo() {
    try { return localStorage.getItem(LOCAL_KEY) === 'true'; } catch (e) { return false; }
  }

  function activarBeneficio(irACatalogo) {
    try { localStorage.setItem(LOCAL_KEY, 'true'); } catch (e) {}
    var chk = document.getElementById('leviatan-local-check');
    if (chk) chk.checked = true;
    document.dispatchEvent(new Event('leviatan:local-change'));
    if (irACatalogo) { window.location.href = 'comics.html'; return; }
    mostrarToast('Beneficio activado: 15% adicional + envío gratis', false);
  }

  function mostrarPromo() {
    var enCatalogo = !!document.body.getAttribute('data-catalogo');
    var previo = document.activeElement;

    var ov = document.createElement('div');
    ov.className = 'lv-promo';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-labelledby', 'lv-promo-title');

    var box = document.createElement('div');
    box.className = 'lv-promo__box';

    var cerrar = document.createElement('button');
    cerrar.type = 'button';
    cerrar.className = 'lv-promo__close';
    cerrar.setAttribute('aria-label', 'Cerrar');
    cerrar.textContent = '×';

    var k = document.createElement('p');
    k.className = 'lv-promo__kicker';
    k.textContent = PROMO.kicker;

    var h = document.createElement('h2');
    h.id = 'lv-promo-title';
    h.appendChild(document.createTextNode(PROMO.titulo + ' '));
    var em = document.createElement('em');
    em.textContent = PROMO.tituloEm.toUpperCase();
    h.appendChild(em);

    var t = document.createElement('p');
    t.className = 'lv-promo__text';
    t.textContent = PROMO.texto;

    var n = document.createElement('p');
    n.className = 'lv-promo__note';
    n.textContent = PROMO.aviso;

    var acc = document.createElement('div');
    acc.className = 'lv-promo__actions';
    var si = document.createElement('button');
    si.type = 'button';
    si.className = 'button button-solid';
    si.textContent = (enCatalogo ? PROMO.botonActivar : PROMO.botonActivarYVer).toUpperCase();
    var no = document.createElement('button');
    no.type = 'button';
    no.className = 'lv-promo__link';
    no.textContent = PROMO.botonCerrar.toUpperCase();
    acc.appendChild(si);
    acc.appendChild(no);

    [cerrar, k, h, t, n, acc].forEach(function (el) { box.appendChild(el); });
    ov.appendChild(box);
    document.body.appendChild(ov);
    document.body.classList.add('lv-promo-open');
    requestAnimationFrame(function () { ov.classList.add('is-in'); });
    si.focus();

    function cerrarPromo() {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('lv-promo-open');
      ov.classList.remove('is-in');
      setTimeout(function () { ov.remove(); }, 300);
      if (previo && previo.focus) { try { previo.focus(); } catch (e) {} }
    }
    function onKey(e) { if (e.key === 'Escape') cerrarPromo(); }
    document.addEventListener('keydown', onKey);
    cerrar.addEventListener('click', cerrarPromo);
    no.addEventListener('click', cerrarPromo);
    ov.addEventListener('click', function (e) { if (e.target === ov) cerrarPromo(); });
    si.addEventListener('click', function () {
      cerrarPromo();
      activarBeneficio(!enCatalogo);
    });
    try { sessionStorage.setItem('lv-promo-vista', '1'); } catch (e) {}
  }

  // Una vez por sesión; nunca en Música (no aplica a CDs); no si ya lo activó; después del intro.
  function iniciarPromo() {
    if (!PROMO.activa) return;
    if (document.body.getAttribute('data-catalogo') === 'musica') return;
    if (esLocalActivo()) return;
    try { if (sessionStorage.getItem('lv-promo-vista') === '1') return; } catch (e) {}
    var intentos = 0;
    (function esperar() {
      if (document.getElementById('leviatan-intro') && intentos++ < 60) { setTimeout(esperar, 300); return; }
      setTimeout(mostrarPromo, 700);
    })();
  }
  iniciarPromo();

  /* ---------- Animación al agregar al pedido ---------- */
  function buscarCarrito() {
    return document.getElementById('leviatan-cart-open') || document.querySelector('[data-cart-target]');
  }

  function volar(card, boton, destino) {
    var img = card && card.querySelector('img');
    var o = (img || boton).getBoundingClientRect();
    var d = destino ? destino.getBoundingClientRect()
      : { left: innerWidth - 70, top: innerHeight - 70, width: 48, height: 48 };
    var tam = Math.max(44, Math.min(88, o.width));
    var ox = o.left + o.width / 2, oy = o.top + o.height / 2;
    var dx = d.left + d.width / 2 - ox, dy = d.top + d.height / 2 - oy;

    var g = document.createElement('div');
    g.className = 'lv-fly';
    g.style.width = g.style.height = tam + 'px';
    g.style.left = (ox - tam / 2) + 'px';
    g.style.top = (oy - tam / 2) + 'px';
    var src = img && (img.currentSrc || img.src);
    if (src && src.indexOf('data:') !== 0) g.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")';
    document.body.appendChild(g);

    var anim = g.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx * 0.45 + 'px,' + (dy * 0.45 - 90) + 'px) scale(.85)', opacity: 1, offset: 0.45 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.18)', opacity: .5 }
    ], { duration: 800, easing: 'cubic-bezier(.45,.05,.3,1)' });
    anim.onfinish = function () {
      g.remove();
      if (destino && destino.animate) {
        destino.animate([
          { transform: 'scale(1)', filter: 'none' },
          { transform: 'scale(1.22)', filter: 'drop-shadow(0 0 14px rgba(121,220,231,.9))' },
          { transform: 'scale(1)', filter: 'none' }
        ], { duration: 520, easing: 'ease-out' });
      }
    };
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.btn-agregar-catalogo, .btn-agregar');
    if (!btn || btn.disabled) return;

    var card = btn.closest('.card, .mini');
    var nombreEl = card && card.querySelector('.mini__album, p strong');
    var nombre = nombreEl ? nombreEl.textContent.trim().slice(0, 42) : '';

    mostrarToast(nombre ? '“' + nombre + '” agregado a tu pedido' : 'Agregado a tu pedido', true);
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (er) {}

    if (card) {
      card.classList.remove('lv-card-added');
      void card.offsetWidth;
      card.classList.add('lv-card-added');
      setTimeout(function () { card.classList.remove('lv-card-added'); }, 1000);
    }
    if (!reducirMovimiento && btn.animate) volar(card, btn, buscarCarrito());
  }, true);
})();
