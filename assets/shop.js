// Wisdom Everyday — оформлення замовлення: 2 товари (курс і 80 карток), рахунок ФОП + QR НБУ.
(function () {
  "use strict";
  var C = window.WE_CONFIG, T = Object.assign({}, window.WE_I18N.ua, {
    cAgree: "Погоджуюсь з умовами <a href=\"oferta.html\" target=\"_blank\">публічної оферти</a> і з тим, що надання послуги почнеться одразу після оплати. Розумію, що після надсилання посилання на файли втрачаю право на відмову від договору й повернення коштів (ст. 21 Закону «Про захист прав споживачів»).",
    nextSteps: ["Відскануйте QR-код камерою телефону або натисніть «Відкрити в банку» (якщо ви з телефона).", "Оплатіть у своєму банку — всі поля вже заповнені.", "Після оплати просто закрийте це вікно. Протягом 24 годин на {email} прийде лист із посиланням на файли."],
    invNote: "Послуга надається після зарахування коштів: посилання на файли надсилається на вказаний email протягом 24 годин. Оплата цього рахунку означає згоду з умовами публічної оферти на сайті wisdomeveryday.github.io."
  });
  var $ = function (id) { return document.getElementById(id); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function money(v) { return String(Math.round(v * 100) / 100) + " грн"; }
  function pad(x) { return (x < 10 ? "0" : "") + x; }
  function orderCode() {
    var d = new Date(), a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "";
    for (var i = 0; i < 4; i++) r += a[Math.floor(Math.random() * a.length)];
    return "WE-" + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + r;
  }
  function today() { var d = new Date(); return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear(); }
  // Сума прописом (гривні, до 999 999)
  function words(sum) {
    var o = ["", "один", "два", "три", "чотири", "п'ять", "шість", "сім", "вісім", "дев'ять", "десять", "одинадцять", "дванадцять", "тринадцять", "чотирнадцять", "п'ятнадцять", "шістнадцять", "сімнадцять", "вісімнадцять", "дев'ятнадцять"];
    var t = ["", "", "двадцять", "тридцять", "сорок", "п'ятдесят", "шістдесят", "сімдесят", "вісімдесят", "дев'яносто"];
    var h = ["", "сто", "двісті", "триста", "чотириста", "п'ятсот", "шістсот", "сімсот", "вісімсот", "дев'ятсот"];
    function tri(x, fem) {
      var r = [h[Math.floor(x / 100)]], y = x % 100;
      if (y < 20) r.push(fem && y === 1 ? "одна" : fem && y === 2 ? "дві" : o[y]);
      else { r.push(t[Math.floor(y / 10)]); var z = y % 10; r.push(fem && z === 1 ? "одна" : fem && z === 2 ? "дві" : o[z]); }
      return r.filter(Boolean).join(" ");
    }
    function form(x, f1, f2, f5) { var y = x % 100, z = x % 10; return y > 10 && y < 20 ? f5 : z === 1 ? f1 : z > 1 && z < 5 ? f2 : f5; }
    var g = Math.floor(sum), k = Math.round((sum - g) * 100), th = Math.floor(g / 1000), u = g % 1000, r = [];
    if (th) r.push(tri(th, true), form(th, "тисяча", "тисячі", "тисяч"));
    if (u || !g) r.push(u ? tri(u, true) : "нуль");
    r.push(form(g, "гривня", "гривні", "гривень"), pad(k), form(k, "копійка", "копійки", "копійок"));
    var s = r.filter(Boolean).join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function uah(v) { return v.toFixed(2).replace(".", ","); }
  // QR НБУ, формат 002 (UTF-8): https://bank.gov.ua/qr/<base64url>
  function nbuLink(sum, purpose) {
    var amount = "UAH" + (Math.round(sum * 100) % 100 ? sum.toFixed(2) : String(Math.round(sum)));
    var s = ["BCD", "002", "1", "UCT", "", C.FOP_NAME, C.FOP_IBAN.replace(/\s/g, ""), amount, C.FOP_TAX_ID, "", "", purpose].join("\n");
    return "https://bank.gov.ua/qr/" + btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function qrImg(text) { var q = qrcode(0, "M"); q.addData(text); q.make(); return q.createDataURL(6, 2); }

  function openCheckout(key) {
    var P = C.PRODUCTS[key];
    $("dlg").className = "";
    $("dlgBody").innerHTML =
      (C.ORDER_URL ? "" : '<p class="warn">' + esc(T.setup) + "</p>") +
      "<h2>" + esc(T.cTitle) + "</h2>" +
      '<div class="row"><span>Товар</span><span>' + esc(P.title) + "</span></div>" +
      '<p class="nums">' + esc(P.note) + "</p>" +
      '<div class="row"><span>' + esc(T.cTotal) + "</span><span><b>" + money(P.uah) + "</b></span></div>" +
      '<label for="em">' + esc(T.cEmail) + "</label>" +
      '<input type="email" id="em" autocomplete="email" placeholder="' + esc(T.cEmailPh) + '" value="' + esc(store("we_email") || "") + '">' +
      '<label class="agree"><input type="checkbox" id="agree"><span>' + T.cAgree + "</span></label>" +
      '<p class="err" id="emErr"></p><button class="btn" id="send">' + esc(T.cSend) + "</button>";
    $("dlg").showModal();
    $("send").onclick = function () {
      var em = $("em").value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $("emErr").textContent = T.cBadEmail; return; }
      if (!$("agree").checked) { $("emErr").textContent = T.cNeedAgree; return; }
      store("we_email", em);
      var code = orderCode();
      var order = { code: code, invoice: code, date: today(), lang: "ua", email: em, item: key, product: P.title,
        cards: "", count: 1, total: P.uah, currency: "UAH", agree: true, ts: new Date().toISOString() };
      function done() { showDone(order, P); }
      if (!C.ORDER_URL) { done(); return; }
      var btn = $("send"); btn.disabled = true; btn.textContent = T.cSending; $("emErr").textContent = "";
      fetch(C.ORDER_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.ok) throw new Error("bad");
          order.invoice = d.invoice; if (d.date) order.date = d.date; done();
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = T.cSend;
          $("emErr").textContent = fmt(T.cFail, { email: C.CONTACT_EMAIL });
        });
    };
  }
  function invoiceHtml(o, P, purpose, link) {
    var name = fmt(T.service, { what: P.service });
    return '<div class="inv" id="inv">' +
      "<h3>" + esc(fmt(T.invTitle, { no: o.invoice, date: o.date })) + "</h3>" +
      '<div class="inv-grid"><span>' + esc(T.invSeller) + "</span><span><b>" + esc(C.FOP_FULL) + "</b><br>" + esc(C.FOP_ADDR) +
      "<br>" + esc(T.invTax) + " " + esc(C.FOP_TAX_ID) + "<br>р/р " + esc(C.FOP_IBAN) + "<br>" + esc(C.FOP_BANK) +
      "<br>тел. " + esc(C.FOP_PHONE) + " · " + esc(C.CONTACT_EMAIL) + "<br>" + esc(T.invNoVat) + "</span>" +
      "<span>" + esc(T.invBuyer) + "</span><span>" + esc(fmt(T.invBuyerTxt, { email: o.email })) + "</span></div>" +
      '<table><tr><th>№</th><th>' + esc(T.invName) + "</th><th>" + esc(T.invUnit) + '</th><th class="n">' + esc(T.invQty) +
      '</th><th class="n">' + esc(T.invPrice) + '</th><th class="n">' + esc(T.invSum) + "</th></tr>" +
      "<tr><td>1</td><td>" + esc(name) + "</td><td>" + esc(T.invUnitVal) + '</td><td class="n">1</td><td class="n">' + uah(o.total) +
      '</td><td class="n">' + uah(o.total) + "</td></tr></table>" +
      '<p class="inv-small">' + esc(P.note) + "</p>" +
      '<p class="inv-total"><b>' + esc(T.invTotal) + " " + uah(o.total) + " грн</b><br>" + esc(T.invNoVat2) + "</p>" +
      '<p class="inv-words">' + esc(T.invWords) + " " + esc(words(o.total)) + ".</p>" +
      '<div class="inv-pay"><img alt="QR" src="' + qrImg(link) + '"><div><b>' + esc(T.pHow) + "</b><p>" + esc(T.pScan) + "</p><p><b>" +
      esc(T.pPurpose) + ":</b><br>" + esc(purpose) + "</p></div></div>" +
      '<p class="inv-note">' + esc(T.invNote) + "</p></div>";
  }
  function showDone(o, P) {
    var purpose = fmt(T.purpose, { no: o.invoice, date: o.date }), link = nbuLink(o.total, purpose);
    $("dlgBody").innerHTML = (C.ORDER_URL ? "" : '<p class="warn">' + esc(T.setup) + "</p>") +
      "<h2>" + esc(T.pTitle) + "</h2>" +
      '<div class="row"><span>' + esc(T.pSum) + "</span><span><b>" + money(o.total) + "</b></span></div>" +
      '<ol class="next">' + T.nextSteps.map(function (s) { return "<li>" + esc(fmt(s, { email: o.email })) + "</li>"; }).join("") + "</ol>" +
      '<a class="btn btn-link" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(T.pOpen) + "</a>" +
      '<button class="btn btn-ghost" id="savePdf">' + esc(T.pSave) + "</button>" +
      '<p class="note">' + esc(T.pOnly) + "</p>" +
      invoiceHtml(o, P, purpose, link) +
      '<button class="btn" id="doneClose">' + esc(T.close) + "</button>";
    $("dlg").className = "inv-dlg";
    $("doneClose").onclick = function () { $("dlg").close(); };
    $("savePdf").onclick = function () { document.body.classList.add("printing"); window.print(); document.body.classList.remove("printing"); };
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]");
    if (!b) return;
    e.preventDefault(); openCheckout(b.getAttribute("data-buy"));
  });
})();
