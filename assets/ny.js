// Новорічна пропозиція: відлік, гірлянда, сніжинки. Кінець — WE_CONFIG.NY_END.
(function () {
  var C = window.WE_CONFIG || {}, END = Date.parse(C.NY_END || "2026-12-31T23:59:59+02:00");
  if (Date.now() > END) { document.documentElement.classList.add("ny-off"); return; }
  function left() {
    var ms = END - Date.now(); if (ms <= 0) { location.reload(); return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    function f(n, a, b, c) { var y = n % 100, z = n % 10; return n + " " + (y > 10 && y < 20 ? c : z === 1 ? a : z > 1 && z < 5 ? b : c); }
    var t = d > 0 ? f(d, "день", "дні", "днів") + " " + f(h, "година", "години", "годин") : f(h, "година", "години", "годин") + " " + f(m, "хвилина", "хвилини", "хвилин");
    document.querySelectorAll("[data-ny-left]").forEach(function (e) { e.textContent = t; });
  }
  left(); setInterval(left, 30000);
  // гірлянда
  var top = document.querySelector(".top");
  if (top) {
    var g = document.createElement("div"); g.className = "garland ny"; var w = 1600, n = 34, cols = ["#f3d27a", "#ffb35c", "#fff1c7", "#e9a64a"];
    var path = "M0,2"; for (var i = 0; i < n; i++) { var x1 = (i + .5) * w / n, x2 = (i + 1) * w / n; path += " Q" + x1 + ",14 " + x2 + ",2"; }
    g.innerHTML = '<svg viewBox="0 0 ' + w + ' 24" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="#6b5330" stroke-width="1.4"/></svg>';
    for (var j = 0; j < n; j++) {
      var b = document.createElement("i"), c = cols[j % 4];
      b.style.left = ((j + .5) / n * 100) + "%"; b.style.top = "8px"; b.style.setProperty("--c", c); b.style.setProperty("--g", c + "88");
      b.style.animationDelay = (j * 0.37 % 2.6) + "s"; g.appendChild(b);
    }
    top.style.position = "sticky"; top.appendChild(g);
  }
  // сніжинки в новорічному блоці
  var hero = document.querySelector(".ny-hero");
  if (hero) for (var k = 0; k < 14; k++) {
    var s = document.createElement("span"); s.className = "snow"; s.textContent = k % 3 ? "✦" : "❄";
    s.style.left = (Math.random() * 100) + "%"; s.style.top = "-20px"; s.style.fontSize = (10 + Math.random() * 14) + "px";
    s.style.animationDuration = (14 + Math.random() * 16) + "s"; s.style.animationDelay = (-Math.random() * 30) + "s"; hero.appendChild(s);
  }
})();
