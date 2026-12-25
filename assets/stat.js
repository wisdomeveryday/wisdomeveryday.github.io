// Лічильник відвідувань: лише кількість і джерело, без імен, email та cookies. Дані — аркуш «Статистика».
// Свої заходи не рахувати: один раз відкрити на своєму пристрої адресу сайту з ?ya=1 (увімкнути назад — ?ya=0).
(function () {
  var URL_ = "https://script.google.com/macros/s/AKfycbziwapIhBf2tJnNHk60p4h504Dj9qCrNPg27mKwMqSg_SiVqbn0am4okCyqJZ6LevGV/exec";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  var q = new URLSearchParams(location.search), me = q.get("ya");
  if (me === "1" || me === "0") {
    ls("we_me", me);
    var n = document.createElement("div");
    n.textContent = me === "1" ? "Готово: заходи з цього пристрою не рахуються." : "Готово: заходи з цього пристрою знову рахуються.";
    n.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99;padding:14px 18px;border-radius:12px;background:#e2c483;color:#1c140d;font:600 16px Inter,sans-serif;text-align:center";
    document.body.appendChild(n); setTimeout(function () { n.remove(); }, 8000);
  }
  if (ls("we_me") === "1" || navigator.webdriver || location.hostname !== "wisdomeveryday.github.io") return;
  function source() {
    var ua = navigator.userAgent, h = "", u = (q.get("utm_source") || "").toLowerCase();
    try { h = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ""; } catch (e) {}
    if (h === location.hostname) h = "";
    var t = u + " " + h;
    if (/instagram|(^| )ig( |$)/.test(t) || /Instagram/.test(ua)) return 1;
    if (/facebook|fb\.|messenger|(^| )fb( |$)/.test(t) || q.has("fbclid") || /FBAN|FBAV/.test(ua)) return 0;
    if (/youtu/.test(t)) return 2;
    if (/pinterest|pin\.it/.test(t) || /Pinterest/.test(ua)) return 3;
    if (/tiktok/.test(t)) return 4;
    if (/patreon/.test(t)) return 5;
    if (/google\./.test(t)) return 6;
    return h || u ? 7 : 8;
  }
  var s = ss("we_src"); if (s === null) { s = String(source()); ss("we_src", s); }
  function send(e) {
    if (ss("we_" + e)) return; ss("we_" + e, "1");
    try { fetch(URL_ + "?e=" + e + "&s=" + s, { mode: "no-cors", keepalive: true, credentials: "omit" }).catch(function () {}); } catch (x) {}
  }
  function visit() {
    send("v");
    var left = 15, t = setInterval(function () { if (document.visibilityState === "visible" && --left <= 0) { clearInterval(t); send("r"); } }, 1000);
  }
  if (document.visibilityState === "visible") visit();
  else document.addEventListener("visibilitychange", function f() { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", f); visit(); } });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-buy]")) send("b"); }, true);
})();
