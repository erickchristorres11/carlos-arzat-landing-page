/* =========================================================
   OPCIONES DE DISEÑO (solo vista previa)
   Panel para probar estilos sobre la página real. Se carga solo con ?temas en la URL
   (por ejemplo index.html?temas o index.html?temas=fintech).
   Para elegir un diseño, ver el comentario al inicio de themes.css.
   ========================================================= */
(function () {
  'use strict';

  var G = 'https://fonts.googleapis.com/css2?family=';
  var TEMAS = [
    { id: 'actual',    nombre: 'Actual',    fuentes: 'Playfair + Poppins', col: ['#fcf9f8', '#2e71f1', '#def4f0'], css: null },
    { id: 'ejecutivo', nombre: 'Ejecutivo', fuentes: 'Source Serif + Inter', col: ['#f7f4ee', '#8a6420', '#14213d'],
      css: G + 'Source+Serif+4:wght@500;600;700&family=Inter:wght@400;500;600&display=swap' },
    { id: 'fintech',   nombre: 'Fintech',   fuentes: 'Space Grotesk + DM Sans', col: ['#f4f7f5', '#0b7a5a', '#0b3d2e'],
      css: G + 'Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600&display=swap' },
    { id: 'calido',    nombre: 'Cálido',    fuentes: 'Fraunces + Nunito Sans', col: ['#fbf3e9', '#b5472f', '#e8efdc'],
      css: G + 'Fraunces:wght@500;600;700&family=Nunito+Sans:wght@400;500;600&display=swap' },
    { id: 'editorial', nombre: 'Editorial', fuentes: 'Newsreader + Work Sans', col: ['#ffffff', '#1a1a1a', '#b0301a'],
      css: G + 'Newsreader:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap' },
    { id: 'marca',     nombre: 'Marca',     fuentes: 'Cormorant + Montserrat', col: ['#faf7f1', '#1B285C', '#D4993F'],
      css: G + 'Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@400;500;600&display=swap' }
  ];

  var root = document.documentElement;
  root.classList.add('temas');

  function load(t) {
    if (!t.css || document.getElementById('tm-font-' + t.id)) return;
    var l = document.createElement('link');
    l.id = 'tm-font-' + t.id; l.rel = 'stylesheet'; l.href = t.css;
    document.head.appendChild(l);
  }

  function apply(id) {
    var t = TEMAS.filter(function (x) { return x.id === id; })[0] || TEMAS[0];
    load(t);
    if (t.id === 'actual') root.removeAttribute('data-tema'); else root.setAttribute('data-tema', t.id);
    Array.prototype.forEach.call(bar.querySelectorAll('.tm-btn'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.id === t.id ? 'true' : 'false');
    });
    try { sessionStorage.setItem('tema', t.id); } catch (e) {}
  }

  var bar = document.createElement('div');
  bar.className = 'tm-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Opciones de diseño');
  bar.innerHTML = '<span class="tm-label">Diseño:</span><div class="tm-list" role="group"></div>' +
    '<button class="tm-close" type="button" aria-label="Minimizar o abrir el panel de diseños" title="Minimizar">×</button>';
  var list = bar.querySelector('.tm-list');

  TEMAS.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tm-btn'; b.dataset.id = t.id; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span class="tm-dot" aria-hidden="true">' +
      t.col.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') +
      '</span><span><span class="tm-name">' + t.nombre + '</span> <span class="tm-fonts">' + t.fuentes + '</span></span>';
    b.addEventListener('click', function () { apply(t.id); });
    list.appendChild(b);
    // Precarga la tipografía al pasar el cursor para que el cambio no parpadee
    b.addEventListener('pointerenter', function () { load(t); });
  });

  bar.querySelector('.tm-close').addEventListener('click', function () { bar.classList.toggle('min'); });
  document.body.appendChild(bar);

  var pedido = (location.search.match(/[?&]temas=([a-z]+)/) || [])[1];
  var guardado = null;
  try { guardado = sessionStorage.getItem('tema'); } catch (e) {}
  apply(pedido || guardado || 'actual');
})();
