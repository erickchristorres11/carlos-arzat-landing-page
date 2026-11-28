/* =========================================================
   Motor de la proyección de retiro
   Réplica de las fórmulas del libro "ANF Actualizado - IMSS":
   - Panel de Afore: corrida mensual de la subcuenta RCV (IMSS Ley 97).
   - Panel de PPR:   motor mensual del PPR Optimaxx Plus (Allianz).
   - Cálculo ISR:    devolución anual de ISR por deducir el PPR (Art. 151).
   - Panel de Retiro: fondo = AFORE + PPR + beneficio fiscal acumulado.
   Si cambian los supuestos del Excel, se actualizan las constantes de abajo.
   ========================================================= */
(function (global) {
  'use strict';

  /* ---------- Parámetros del sistema (Panel de Afore · motor) ---------- */
  // UMA diaria oficial (pestaña Análisis UMA)
  var UMA = { 2016: 73.04, 2017: 75.49, 2018: 80.60, 2019: 84.49, 2020: 86.88,
              2021: 89.62, 2022: 96.22, 2023: 103.74, 2024: 108.57, 2025: 113.14, 2026: 117.31 };
  var UMA_ULTIMO = 2026;
  // Crecimiento de la UMA: promedio de las 3 variaciones anuales más recientes
  var UMA_CREC = ((UMA[2024] / UMA[2023] - 1) + (UMA[2025] / UMA[2024] - 1) + (UMA[2026] / UMA[2025] - 1)) / 3;

  var SM_DIARIO = 315.04;       // Salario mínimo diario 2026
  var RETIRO_PATRON = 0.02;     // Ramo de Retiro (% SBC)
  var CEAV_TRAB = 0.01125;      // CEAV trabajador (% SBC)
  var TOPE_UMA = 25;            // Tope de cotización (veces UMA)
  var DIA_ENTERO = 17;          // Día límite de entero de las cuotas
  var DIAS_SALARIO = 30;        // Días para el salario diario (IMSS)
  // Integración del SBC (Art. 27 y 30 LSS)
  var AGUINALDO = 15, VACACIONES = 12, PRIMA_VAC = 0.25, OTRAS_PREST = 0;
  var FACTOR_INT = 1 + (AGUINALDO + VACACIONES * PRIMA_VAC) / 365;
  // Supuestos del cliente que el Excel deja en 0
  var INC_SALARIO = 0, AP_VOL = 0, INC_AP_VOL = 0;
  var EDAD_MAX_AFORE = 65;      // El motor del Afore no proyecta después de los 65

  // Cuota patronal CEAV por rango de SBC (veces UMA) y año, 2023–2030
  var CEAV_LIM = [0, 1.01, 1.51, 2.01, 2.51, 3.01, 3.51, 4.01];
  var CEAV_TABLA = [
    [0.0315, 0.0315, 0.0315, 0.0315, 0.0315, 0.0315, 0.0315, 0.0315],
    [0.03281, 0.03413, 0.03544, 0.03676, 0.03807, 0.03939, 0.0407, 0.04202],
    [0.03575, 0.04, 0.04426, 0.04851, 0.05276, 0.05701, 0.06126, 0.06552],
    [0.03751, 0.04353, 0.04954, 0.05556, 0.06157, 0.06759, 0.0736, 0.07962],
    [0.03869, 0.04588, 0.05306, 0.06025, 0.06744, 0.07463, 0.08182, 0.08901],
    [0.03953, 0.04756, 0.05559, 0.06362, 0.07165, 0.07968, 0.08771, 0.09574],
    [0.04016, 0.04882, 0.05748, 0.06614, 0.0748, 0.08346, 0.09212, 0.10078],
    [0.04241, 0.05331, 0.06422, 0.07513, 0.08604, 0.09695, 0.10786, 0.11875]
  ];
  // Cuota Social del Gobierno ($ por día cotizado, año base)
  var CUOTA_SOCIAL = [10.75, 10, 9.25, 8.5, 7.75, 7, 6.25, 0];

  // Rendimiento neto histórico (IRN) por AFORE; escenario conservador = IRN − 2 %
  var AFORES = [
    ['Profuturo', 0.0953], ['SURA', 0.0898], ['Inbursa', 0.089], ['XXI-Banorte', 0.0887],
    ['Invercap', 0.0858], ['Banamex', 0.0828], ['Principal', 0.0804], ['Azteca', 0.0772],
    ['PensionISSSTE', 0.0767], ['Coppel', 0.0739]
  ];
  var AJUSTE_CONSERVADOR = 0.02;

  /* ---------- Parámetros del PPR Optimaxx Plus (Panel de PPR · motor) ---------- */
  var PPR_MESES = 564;            // 47 años de corrida mensual
  var PPR_MESES_INICIAL = 18;     // Meses del período inicial
  var PPR_INFLACION = 0.0421;
  var PPR_BONO_TASA = Math.min(PPR_INFLACION + 0.05, 0.09);  // sobretasa 5 %, tope 9 %
  var PPR_GESTION = 0.001;        // mensual
  var PPR_ADMIN = 0.009;          // trimestral vencido
  var PPR_COSTO_UDIS = 15;        // UDIS mensuales (saldo comprometido)
  var PPR_UDI_INICIAL = 8.897671;
  var PPR_REINVERSION_ISR = 0.0755;
  // Bono de fidelidad (% de la aportación del 1er año) por plazo y aportación anualizada
  var BONO_PLAZO = [10, 15, 20];
  var BONO_APORT = [24000, 36000, 60000, 90000];
  var BONO_TABLA = [
    [0.05, 0.15, 0.25, 0.35],
    [0.30, 0.40, 0.50, 0.60],
    [0.55, 0.65, 0.75, 1.00]
  ];
  // Art. 151: deducción máxima anual = 5 UMA anuales (UMA de la pestaña PPR)
  var DEDUCCION_MAX = 113.14 * 5 * 365;

  // Tarifa ISR mensual 2026 (pestaña Cálculo ISR): [límite inferior, cuota fija, % excedente]
  var ISR_TARIFA = [
    [0.01, 0, 0.0192], [844.60, 16.22, 0.064], [7168.52, 420.95, 0.1088],
    [12598.03, 1011.68, 0.16], [14644.65, 1339.14, 0.1792], [17533.64, 1856.84, 0.2136],
    [35362.84, 5665.16, 0.2352], [55736.69, 10457.09, 0.30], [106410.51, 25659.23, 0.32],
    [141880.67, 37009.69, 0.34], [425642.00, 133488.54, 0.35]
  ];

  /* ---------- Utilidades tipo Excel ---------- */
  // MATCH(x, lista, 1): posición del mayor valor <= x (−1 si no hay)
  function matchAprox(x, lista) {
    var k = -1;
    for (var i = 0; i < lista.length; i++) if (lista[i] <= x) k = i;
    return k;
  }
  function diasDelMes(y, m) { return new Date(y, m + 1, 0).getDate(); }
  // DATEDIF(a, b, "Y") con fechas {y, m (0-11), d}
  function aniosCumplidos(a, b) {
    var n = b.y - a.y;
    if (b.m < a.m || (b.m === a.m && b.d < a.d)) n--;
    return n;
  }
  // EDATE: suma meses y recorta al último día del mes
  function edate(f, meses) {
    var t = f.y * 12 + f.m + meses, y = Math.floor(t / 12), m = t - y * 12;
    return { y: y, m: m, d: Math.min(f.d, diasDelMes(y, m)) };
  }
  function hoyDe(fecha) {
    var h = fecha || new Date();
    return { y: h.getFullYear(), m: h.getMonth(), d: h.getDate() };
  }
  function umaDelAnio(y) {
    if (UMA[y]) return UMA[y];
    return UMA[UMA_ULTIMO] * Math.pow(1 + UMA_CREC, y - UMA_ULTIMO);
  }

  function irnConservador(nombre) {
    for (var i = 0; i < AFORES.length; i++) if (AFORES[i][0] === nombre) return AFORES[i][1] - AJUSTE_CONSERVADOR;
    return 0;
  }

  // Edad actual en años cumplidos (Panel de Afore: DATEDIF(nacimiento, hoy, "Y"))
  function edadActual(nac, hoy) { return aniosCumplidos(nac, hoy); }

  /* ---------- Panel de Afore: corrida mensual de la subcuenta RCV ----------
     Devuelve el saldo al retiro y la serie mensual de saldos. */
  function afore(o) {
    var hoy = o.hoy, nac = o.nacimiento;
    var y0 = hoy.y, inicioIdx = hoy.y * 12 + hoy.m;          // 1° del mes en curso
    var edadFin = Math.min(o.edadRetiro, EDAD_MAX_AFORE);
    var finIdx = (nac.y + edadFin) * 12 + nac.m;            // mes en que cumple la edad de retiro
    var meses = Math.max(0, finIdx - inicioIdx + 1);
    var uma0 = umaDelAnio(y0);
    var rm = Math.pow(1 + o.irn, 1 / 12) - 1;

    var saldo = o.saldo, serie = [saldo], aportado = 0;
    var devP = 0, devT = 0, devG = 0, entP = 0, entT = 0, entG = 0;
    for (var c = 1; c <= meses; c++) {
      var t = inicioIdx + c - 1, yr = Math.floor(t / 12), mes = t - yr * 12 + 1;
      var n = yr - y0, dias = diasDelMes(yr, mes - 1);
      var uma = uma0 * Math.pow(1 + UMA_CREC, n);
      var smin = SM_DIARIO * Math.pow(1 + UMA_CREC, n);
      var salDiario = o.salario * Math.pow(1 + INC_SALARIO, n) / DIAS_SALARIO;
      var sbc = Math.min(Math.max(salDiario * FACTOR_INT + OTRAS_PREST * Math.pow(1 + INC_SALARIO, n) / DIAS_SALARIO, smin), TOPE_UMA * uma);
      var renglon = sbc <= smin ? 0 : matchAprox(sbc / uma, CEAV_LIM);
      var col = Math.max(2023, Math.min(yr, 2030)) - 2023;
      var ceavPat = CEAV_TABLA[renglon][col];

      // Cuotas devengadas en el mes
      var xP = sbc * dias * (RETIRO_PATRON + ceavPat);
      var xT = sbc * dias * CEAV_TRAB;
      var xG = CUOTA_SOCIAL[renglon] * dias * Math.pow(1 + UMA_CREC, n);

      // Entero bimestral en meses impares (lo devengado hasta el mes anterior);
      // el último mes se entera todo lo pendiente.
      var mP = 0, mT = 0, mG = 0;
      if (c === meses) {
        mP = devP + xP - entP; mT = devT + xT - entT; mG = devG + xG - entG;
      } else if (mes % 2 === 1) {
        mP = devP - entP; mT = devT - entT; mG = devG - entG;
      }
      devP += xP; devT += xT; devG += xG;
      entP += mP; entT += mT; entG += mG;

      var vol = AP_VOL * Math.pow(1 + INC_AP_VOL, n);
      var entero = mP + mT + mG;
      var factorDep = Math.max(0, dias - DIA_ENTERO) / dias;
      var rend = (saldo + entero * factorDep + vol / 2) * rm;
      saldo = saldo + entero + vol + rend;
      aportado += entero + vol;
      serie.push(saldo);
    }
    return { saldo: saldo, meses: meses, aportado: aportado, serie: serie };
  }

  /* ---------- Cálculo ISR: devolución anual por deducir el PPR (Art. 151) ---------- */
  function isrMensual(base) {
    var k = -1;
    for (var i = 0; i < ISR_TARIFA.length; i++) if (ISR_TARIFA[i][0] <= base) k = i;
    if (k < 0) return 0;
    return ISR_TARIFA[k][1] + (base - ISR_TARIFA[k][0]) * ISR_TARIFA[k][2];
  }
  function devolucionIsr(salario, aportMensual) {
    if (salario <= 0) return 0;
    var ded = Math.min(aportMensual, salario * 0.10, DEDUCCION_MAX / 12);
    return (isrMensual(salario) - isrMensual(salario - ded)) * 12;
  }

  /* ---------- Panel de PPR: motor mensual del Optimaxx Plus ----------
     Devuelve, por año póliza, el saldo del fondo y el beneficio fiscal acumulado. */
  function ppr(o) {
    var inicio = edate(o.hoy, 1);                       // EDATE(HOY(), 1)
    var edadIni = aniosCumplidos(o.nacimiento, inicio);
    var aport = o.aportacion, anual = aport * 12, plazo = o.plazo;
    var rm = Math.pow(1 + o.tasa, 1 / 12) - 1;
    var rmBono = Math.pow(1 + PPR_BONO_TASA, 1 / 12) - 1;
    var fP = matchAprox(plazo, BONO_PLAZO), fA = matchAprox(anual, BONO_APORT);
    var bono = (fP < 0 || fA < 0) ? 0 : BONO_TABLA[fP][fA] * anual;
    var ben = devolucionIsr(o.salario, aport);

    var si = 0, sc = 0, sb = 0, anios = [], benAcum = 0;
    for (var h = 1; h <= PPR_MESES; h++) {
      var ap = h <= plazo * 12 ? aport : 0;
      var udi = PPR_UDI_INICIAL * Math.pow(1 + PPR_INFLACION, (h - 1) / 12);
      var trimestre = h % 3 === 0;

      // Saldo inicial (meses 1–18)
      var siAp = h <= PPR_MESES_INICIAL ? ap : 0;
      var siR = si * rm, siG = -(si + siR + siAp) * PPR_GESTION;
      var siA = trimestre ? -(si + siR + siAp + siG) * PPR_ADMIN : 0;
      si = si + siAp + siR + siG + siA;

      // Saldo comprometido (mes 19 en adelante)
      var scAp = h > PPR_MESES_INICIAL ? ap : 0;
      var scR = sc * rm, scG = -(sc + scR + scAp) * PPR_GESTION;
      var scF = (sc + scAp > 0) ? -PPR_COSTO_UDIS * udi : 0;
      sc = sc + scAp + scR + scG + scF;

      // Bono de fidelidad (se libera en los primeros 12 meses)
      var bLib = (h <= 12 && ap > 0) ? bono / 12 : 0;
      var bR = sb * rmBono, bG = -(sb + bR + bLib) * PPR_GESTION;
      var bA = trimestre ? -(sb + bR + bLib + bG) * PPR_ADMIN : 0;
      sb = sb + bLib + bR + bG + bA;

      if (h % 12 === 0) {
        var k = h / 12;
        var dev = (k <= plazo && anual > 0) ? ben : 0;
        benAcum = benAcum * (1 + PPR_REINVERSION_ISR) + dev;
        anios.push({ anio: k, edad: edadIni + k, fondo: si + sc + sb, beneficio: benAcum });
      }
    }
    return { edadInicio: edadIni, anios: anios, devolucionAnual: ben, bono: bono };
  }

  /* ---------- Panel de Retiro: AFORE + PPR + beneficio fiscal a la edad de retiro ---------- */
  function proyectar(o) {
    var hoy = o.hoy || hoyDe();
    var nac = { y: o.anioNac, m: o.mesNac - 1, d: 1 };
    var edad = edadActual(nac, hoy);
    var a = afore({ hoy: hoy, nacimiento: nac, edadRetiro: o.edadRetiro, saldo: o.saldoAfore,
                    salario: o.salario, irn: irnConservador(o.afore) });
    var p = ppr({ hoy: hoy, nacimiento: nac, aportacion: o.aportPpr, plazo: o.plazo,
                  tasa: o.tasaPpr, salario: o.salario });

    function pprEnEdad(e) {
      for (var i = 0; i < p.anios.length; i++) if (p.anios[i].edad === e) return p.anios[i];
      return null;
    }
    var fin = pprEnEdad(o.edadRetiro);
    var fondoPpr = fin ? fin.fondo : 0, beneficio = fin ? fin.beneficio : 0;

    // Serie anual para la gráfica: de hoy (i = 0) a la edad de retiro
    var n = Math.max(1, o.edadRetiro - edad), serie = [];
    for (var j = 0; j <= n; j++) {
      var af = a.serie[Math.min(j * 12, a.serie.length - 1)];
      var pp = j === n ? fin : pprEnEdad(edad + j);
      serie.push({ afore: af, ppr: pp ? pp.fondo + pp.beneficio : 0 });
    }
    serie[n] = { afore: a.saldo, ppr: fondoPpr + beneficio };

    return {
      edad: edad, anios: n, irn: irnConservador(o.afore),
      afore: a.saldo, ppr: fondoPpr, beneficio: beneficio,
      total: a.saldo + fondoPpr + beneficio,
      devolucionAnual: p.devolucionAnual, serie: serie
    };
  }

  var api = { proyectar: proyectar, afores: AFORES, irnConservador: irnConservador,
              edadActual: edadActual, hoy: hoyDe };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.RetiroMotor = api;
})(this);
