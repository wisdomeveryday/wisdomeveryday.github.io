// Новорічна акція: великий відлік, кулі на нитках, ялинкові гілки, сніг. Кінець — WE_CONFIG.NY_END.
(function () {
  var C = window.WE_CONFIG || {}, END = Date.parse(C.NY_END || "2026-12-31T23:59:59+02:00");
  if (Date.now() > END) { document.documentElement.classList.add("ny-off"); return; }
  function f(n, a, b, c) { var y = n % 100, z = n % 10; return y > 10 && y < 20 ? c : z === 1 ? a : z > 1 && z < 5 ? b : c; }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var ms = END - Date.now(); if (ms <= 0) { location.reload(); return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3);
    document.querySelectorAll("[data-ny-count]").forEach(function (e) {
      var q = function (k) { return e.querySelector(k); };
      q("[data-d]").textContent = d; q("[data-d]").nextElementSibling.textContent = f(d, "день", "дні", "днів");
      q("[data-h]").textContent = p2(h); q("[data-h]").nextElementSibling.textContent = f(h, "година", "години", "годин");
      q("[data-m]").textContent = p2(m); q("[data-m]").nextElementSibling.textContent = f(m, "хвилина", "хвилини", "хвилин");
      q("[data-s]").textContent = p2(s); q("[data-s]").nextElementSibling.textContent = f(s, "секунда", "секунди", "секунд");
    });
    var t = d > 0 ? d + " " + f(d, "день", "дні", "днів") + " " + h + " " + f(h, "година", "години", "годин") : h + " " + f(h, "година", "години", "годин") + " " + m + " " + f(m, "хвилина", "хвилини", "хвилин");
    document.querySelectorAll("[data-ny-left]").forEach(function (e) { e.textContent = t; });
  }
  tick(); setInterval(tick, 1000);

  var sky = document.querySelector(".ny-sky");
  if (!sky) return;
  // ялинкова гілка (SVG): стовбур + голки
  function fir() {
    var w = 400, h = 260, out = "", r = 7;
    function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    function branch(x0, y0, x1, y1, len, dens) {
      out += '<path d="M' + x0 + ',' + y0 + ' L' + x1 + ',' + y1 + '" stroke="#3b2a17" stroke-width="3"/>';
      var n = Math.round(Math.hypot(x1 - x0, y1 - y0) / dens);
      for (var i = 0; i < n; i++) {
        var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, ang = Math.atan2(y1 - y0, x1 - x0), L = len * (1 - t * .45);
        [-1, 1].forEach(function (sgn) {
          var a = ang + sgn * (0.75 + rnd() * .25), xe = x + Math.cos(a) * L, ye = y + Math.sin(a) * L;
          var col = ["#1d3b2a", "#24473a", "#2c5541", "#183324"][Math.floor(rnd() * 4)];
          out += '<path d="M' + x.toFixed(1) + ',' + y.toFixed(1) + ' L' + xe.toFixed(1) + ',' + ye.toFixed(1) + '" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/>';
        });
      }
    }
    branch(0, 20, 360, 150, 44, 5);
    branch(110, 60, 210, 230, 30, 6);
    branch(220, 100, 340, 60, 26, 6);
    branch(40, 32, 120, 0, 22, 6);
    // золоті кульки-ягоди
    [[300, 136, 9], [170, 182, 7], [330, 72, 6]].forEach(function (c) {
      out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="url(#g)"/>';
    });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '"><defs><radialGradient id="g" cx=".35" cy=".3"><stop offset="0" stop-color="#fff5d0"/><stop offset=".4" stop-color="#e2c483"/><stop offset="1" stop-color="#8a6326"/></radialGradient></defs>' + out + '</svg>';
  }
  ["l", "r"].forEach(function (side) { var d = document.createElement("div"); d.className = "fir ny " + side; d.innerHTML = fir(); sky.appendChild(d); });
  // кулі на нитках (по боках, щоб не закривати людину на горі)
  [[9, 120, 46], [17, 70, 34, "red"], [25, 160, 40], [33, 95, 28], [67, 100, 30], [75, 165, 42], [83, 75, 34, "red"], [91, 130, 46]].forEach(function (b, i) {
    var e = document.createElement("div"); e.className = "bauble" + (b[3] ? " " + b[3] : "");
    e.style.left = b[0] + "%"; e.style.setProperty("--l", b[1] + "px"); e.style.setProperty("--s", b[2] + "px");
    e.style.animationDelay = (-i * 0.7) + "s"; e.innerHTML = "<i></i>"; sky.appendChild(e);
  });
  // сніг
  for (var k = 0; k < 40; k++) {
    var s = document.createElement("span"); s.className = "snow"; s.textContent = k % 4 ? "•" : "❄";
    s.style.left = (Math.random() * 100) + "%"; s.style.fontSize = (k % 4 ? 4 + Math.random() * 6 : 10 + Math.random() * 10) + "px";
    s.style.animationDuration = (9 + Math.random() * 12) + "s"; s.style.animationDelay = (-Math.random() * 20) + "s"; sky.appendChild(s);
  }
})();
