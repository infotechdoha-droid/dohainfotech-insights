/* =====================================================================
   Doha Info Tech · Insights site kit
   One shared file for every page: watermark branding, search, social
   media dock, link to the main website and article-to-article navigation.

   TO ADD A NEW ARTICLE: add one entry to ARTICLES below (newest first).
   It then appears automatically in search, the Updates page list and the
   Previous / Next article bar on every article.
   ===================================================================== */
(function () {
  "use strict";
  var MAIN = "https://www.dohainfotech.com";

  /* ---------- 1. Articles (newest first) ---------- */
  var ARTICLES = [
    { url: "qatar-law-updates-2026.html", date: "2026-11-17", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Amiri-diwan-public-image.jpg/1280px-Amiri-diwan-public-image.jpg",
      tag: { en: "Qatar law", ar: "قوانين قطر" },
      en: "Qatar Law Updates 2026: Ten Steps to Stay Compliant", ar: "تحديثات القوانين في قطر 2026: عشر خطوات للالتزام",
      sum: { en: "The new Traffic Law, the food safety authority, lease registration, Labour Law reforms and draft data laws, verified against official sources.",
             ar: "قانون المرور الجديد وهيئة سلامة الغذاء وتسجيل عقود الإيجار وتعديلات قانون العمل ومشروعات قوانين البيانات، وفق المصادر الرسمية." },
      k: "qatar law legal update traffic law food safety authority lease rent registration labour law non-compete part-time freelance cloud computing data competition child protection shura council amiri diwan gazette al meezan" },
    { url: "cyber-threats-2026.html", date: "2026-11-15", img: "https://images.unsplash.com/photo-1759731929108-2e55ad429042?auto=format&fit=crop&w=1200&h=675&q=80",
      tag: { en: "Cybersecurity", ar: "الأمن السيبراني" },
      en: "Cyber Attacks Right Now: Ten Defences", ar: "الهجمات السيبرانية الآن: عشر خطوات حماية",
      sum: { en: "Edge devices, AI fraud, zero-click phones, connected buildings, supply chains and ransomware, with ten practical defences.",
             ar: "الأجهزة الطرفية والاحتيال بالذكاء الاصطناعي واختراق الهواتف دون نقرة والمباني المتصلة وسلاسل التوريد وبرامج الفدية، مع عشر خطوات حماية عملية." },
      k: "cyber attack ransomware phishing firewall vpn mfa passkey backup supply chain zero-click deepfake fraud" },
    { url: "kids-student-tips.html", date: "2026-11-11", img: "img/kids-hero-morning.jpg",
      tag: { en: "Kids & students", ar: "الأطفال والطلاب" },
      en: "Kids & Student Digital Safety", ar: "السلامة الرقمية للأطفال والطلاب",
      sum: { en: "Ten habits on screen time, device control, AI boundaries, private data and parents monitoring.",
             ar: "عشر عادات حول وقت الشاشة والتحكم بالأجهزة وحدود الذكاء الاصطناعي والبيانات الخاصة ومتابعة الوالدين." },
      k: "kids children students school screen time device control parental controls ai chatgpt privacy personal data parents monitoring bedtime cyberbullying" },
    { url: "travel-security-tips.html", date: "2026-11-08", img: "img/arrival-hall.jpg",
      tag: { en: "Travel", ar: "السفر" },
      en: "Travel Cyber Security: Your Airport Journey", ar: "الأمن السيبراني في السفر: رحلتك في المطار",
      sum: { en: "Nine cyber-safe habits, one at each stop through Hamad International Airport.",
             ar: "تسع عادات رقمية آمنة في كل محطة داخل مطار حمد الدولي." },
      k: "travel airport hamad wifi usb charging qr code boarding pass bluetooth hotspot phishing sms passport" }
  ];

  /* ---------- 2. Pages for search (this site + main website) ---------- */
  var PAGES = [
    { url: "index.html", en: "Insights home", ar: "رؤى", k: "home insights" },
    { url: "2026.html", en: "Our 2026 in review", ar: "عامنا 2026", k: "2026 year in review recap articles academy newsletters updates" },
    { url: "updates.html", en: "Updates & security alerts", ar: "التحديثات والتنبيهات الأمنية", k: "updates alerts latest new" },
    { url: "events.html", en: "Events", ar: "الفعاليات", k: "events webinar summit" },
    { url: "programs.html", en: "Programs", ar: "البرامج", k: "programs ai readiness training" },
    { url: "academy.html", en: "Academy", ar: "الأكاديمية", k: "academy courses career learning" },
    { url: "news.html", en: "News", ar: "الأخبار", k: "news company" },
    { url: "articles.html", en: "Articles", ar: "المقالات", k: "articles blog" },
    { url: "newsletters.html", en: "Newsletters", ar: "النشرات", k: "newsletter subscribe" },
    { url: "case-studies.html", en: "Case studies", ar: "دراسات الحالة", k: "case studies clients" },
    { url: "leadership.html", en: "Leadership", ar: "القيادة", k: "leadership board team" },
    { url: "legal.html", en: "Legal & copyright", ar: "الشؤون القانونية", k: "legal privacy copyright" },
    { url: MAIN + "/", en: "DohaInfoTech.com · Home", ar: "الموقع الرئيسي · الرئيسية", k: "main website home doha info tech", main: 1 },
    { url: MAIN + "/#who", en: "DohaInfoTech.com · About us", ar: "الموقع الرئيسي · من نحن", k: "about company who we are", main: 1 },
    { url: MAIN + "/#solutions", en: "DohaInfoTech.com · Our solutions", ar: "الموقع الرئيسي · حلولنا", k: "solutions services it erp cybersecurity cloud", main: 1 },
    { url: MAIN + "/#sectors", en: "DohaInfoTech.com · Sectors", ar: "الموقع الرئيسي · القطاعات", k: "sectors industries", main: 1 },
    { url: MAIN + "/team", en: "DohaInfoTech.com · Team", ar: "الموقع الرئيسي · الفريق", k: "team people", main: 1 },
    { url: MAIN + "/support", en: "DohaInfoTech.com · Support", ar: "الموقع الرئيسي · الدعم", k: "support help ticket", main: 1 },
    { url: MAIN + "/#contact", en: "DohaInfoTech.com · Contact & consult us", ar: "الموقع الرئيسي · تواصل معنا", k: "contact consult quote phone email", main: 1 }
  ];

  /* ---------- 3. Social media ---------- */
  var SOCIAL = [
    { n: "Facebook", c: "#1877F2", u: "https://www.facebook.com/profile.php?id=61579349902144",
      p: "M14 8.5V6.8c0-.8.5-1 .9-1H17V2.2L14.1 2C10.9 2 10.2 4.4 10.2 6v2.5H8V12h2.2v10H14V12h2.7l.4-3.5z" },
    { n: "Instagram", c: "#E4405F", u: "https://www.instagram.com/dohainfotech",
      p: "M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm4.8-8.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM21 7.3a5.3 5.3 0 0 0-1.4-3.8A5.3 5.3 0 0 0 15.8 2H8.2a5.3 5.3 0 0 0-3.8 1.5A5.3 5.3 0 0 0 3 7.3v9.4a5.3 5.3 0 0 0 1.5 3.8A5.3 5.3 0 0 0 8.2 22h7.6a5.3 5.3 0 0 0 3.8-1.5 5.3 5.3 0 0 0 1.4-3.8zm-1.7 9.5a3.5 3.5 0 0 1-3.5 3.5H8.2a3.5 3.5 0 0 1-3.5-3.5V7.2a3.5 3.5 0 0 1 3.5-3.5h7.6a3.5 3.5 0 0 1 3.5 3.5z" },
    { n: "LinkedIn", c: "#0A66C2", u: "https://www.linkedin.com/company/doha-info-tech",
      p: "M6.9 21H3.3V9h3.6zM5.1 7.4a2.1 2.1 0 1 1 2.1-2.1 2.1 2.1 0 0 1-2.1 2.1zM21 21h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.5V9h3.4v1.6a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5z" },
    { n: "X", c: "#111111", u: "https://x.com/dohainfotech",
      p: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" },
    { n: "TikTok", c: "#000000", u: "https://www.tiktok.com/@doha.info.tech",
      p: "M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V8.9a7.9 7.9 0 0 0 4.4 1.4V7a4.6 4.6 0 0 1-4.4-5z" },
    { n: "WhatsApp", c: "#25D366", u: "https://wa.me/97440478043",
      p: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4 5.1 5.1 0 0 0 3.2.7 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z" }
  ];

  var d = document, b = d.body;
  function ar() { return b.classList.contains("ar"); }
  function bi(o) { return "<en>" + o.en + "</en><ar>" + o.ar + "</ar>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  function same(u) { return u.replace(/\.html$/, "") === here; }
  function svg(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>'; }

  /* ---------- island: search button + main website link ---------- */
  var ib = d.querySelector(".isl .ib"), ig = d.querySelector(".isl .ig");
  if (ib) {
    var sb = d.createElement("button"); sb.type = "button"; sb.className = "dk-sbtn"; sb.setAttribute("aria-label", "Search");
    sb.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
    var hm = d.createElement("a"); hm.className = "dk-hbtn"; hm.href = MAIN + "/"; hm.rel = "noopener";
    hm.setAttribute("aria-label", "DohaInfoTech.com home"); hm.title = "DohaInfoTech.com";
    hm.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>';
    hm.addEventListener("click", function (e) { e.stopPropagation(); });
    var ring = ib.querySelector(".irg"); ib.insertBefore(hm, ring || null); ib.insertBefore(sb, ring || null);
    sb.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); openSearch(); });
  }
  if (ig && !ig.querySelector(".dk-main")) {
    var a = d.createElement("a"); a.href = MAIN + "/"; a.className = "dk-main"; a.rel = "noopener";
    a.innerHTML = '<svg class="ic"><use href="#ic-globe"/></svg><span><en>DohaInfoTech.com</en><ar>الموقع الرئيسي</ar></span>';
    ig.insertBefore(a, ig.firstChild);
  }

  /* ---------- search overlay ---------- */
  var ov = d.createElement("div"); ov.className = "dk-search"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.hidden = true;
  ov.innerHTML = '<div class="dk-sbox"><div class="dk-sin"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>' +
    '<input type="search" autocomplete="off" aria-label="Search"><button type="button" class="dk-x" aria-label="Close">Esc</button></div>' +
    '<div class="dk-res" role="listbox"></div><div class="dk-sfoot"><en>Searching this site and DohaInfoTech.com</en><ar>البحث في هذا الموقع وفي الموقع الرئيسي</ar>' +
    '<span><kbd>/</kbd> <en>to open</en><ar>للفتح</ar></span></div></div>';
  b.appendChild(ov);
  var inp = ov.querySelector("input"), res = ov.querySelector(".dk-res");
  var ALL = ARTICLES.map(function (x) { return { url: x.url, en: x.en, ar: x.ar, sub: x.sum, k: x.k, kind: { en: "Article", ar: "مقال" }, img: x.img }; })
    .concat(PAGES.map(function (x) { return { url: x.url, en: x.en, ar: x.ar, k: x.k, kind: x.main ? { en: "Main website", ar: "الموقع الرئيسي" } : { en: "Page", ar: "صفحة" }, main: x.main }; }));
  function render(q) {
    q = (q || "").toLowerCase().trim(); var words = q.split(/\s+/).filter(Boolean);
    var list = ALL.filter(function (x) {
      if (!words.length) return true;
      var hay = (x.en + " " + x.ar + " " + (x.k || "") + " " + (x.sub ? x.sub.en + " " + x.sub.ar : "")).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    });
    if (!words.length) list = list.slice(0, 8);
    inp.placeholder = ar() ? "ابحث عن مقال أو صفحة…" : "Search articles, pages and DohaInfoTech.com…";
    res.innerHTML = list.length ? list.map(function (x, i) {
      return '<a class="dk-hit' + (i === 0 ? " on" : "") + '" href="' + esc(x.url) + '"' + (x.main ? ' rel="noopener"' : "") + '>' +
        (x.img ? '<img src="' + esc(x.img) + '" alt="">' : '<i>' + (x.main ? "🌐" : "📄") + "</i>") +
        "<span><small>" + bi(x.kind) + "</small><b>" + bi(x) + "</b>" + (x.sub ? "<em>" + bi(x.sub) + "</em>" : "") + "</span></a>";
    }).join("") : '<p class="dk-none"><en>No results. Try “AI”, “Wi-Fi”, “kids” or “contact”.</en><ar>لا توجد نتائج. جرّب «الذكاء الاصطناعي» أو «الأطفال» أو «تواصل».</ar></p>';
  }
  function openSearch() { ov.hidden = false; b.classList.add("dk-lock"); render(inp.value); setTimeout(function () { inp.focus(); }, 30); }
  function closeSearch() { ov.hidden = true; b.classList.remove("dk-lock"); }
  inp.addEventListener("input", function () { render(inp.value); });
  ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".dk-x")) closeSearch(); });
  d.addEventListener("keydown", function (e) {
    var t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if (!ov.hidden) {
      if (e.key === "Escape") closeSearch();
      var hits = [].slice.call(res.querySelectorAll(".dk-hit")), i = hits.findIndex(function (h) { return h.classList.contains("on"); });
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!hits.length) return; hits[i] && hits[i].classList.remove("on"); i = (i + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; hits[i].classList.add("on"); hits[i].scrollIntoView({ block: "nearest" }); }
      if (e.key === "Enter" && hits[i]) { e.preventDefault(); location.href = hits[i].href; }
      return;
    }
    if (!typing && (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); openSearch(); }
  });

  /* ---------- social media dock + footer row ---------- */
  var dock = d.createElement("nav"); dock.className = "dk-dock"; dock.setAttribute("aria-label", "Social media");
  dock.innerHTML = SOCIAL.map(function (s, i) {
    return '<a href="' + s.u + '" target="_blank" rel="noopener" style="--sc:' + s.c + ";--i:" + i + '" aria-label="' + s.n + '">' + svg(s.p) + "<span>" + s.n + "</span></a>";
  }).join("");
  b.appendChild(dock);
  var foot = d.querySelector("footer");
  if (foot) {
    var row = d.createElement("div"); row.className = "dk-frow";
    row.innerHTML = '<a class="dk-home" href="' + MAIN + '/" rel="noopener"><svg class="ic"><use href="#ic-globe"/></svg><en>Visit DohaInfoTech.com</en><ar>زيارة الموقع الرئيسي</ar></a>' +
      '<div class="dk-soc">' + SOCIAL.map(function (s, i) { return '<a href="' + s.u + '" target="_blank" rel="noopener" style="--sc:' + s.c + ";--i:" + i + '" aria-label="' + s.n + '">' + svg(s.p) + "</a>"; }).join("") + "</div>" +
      '<button type="button" class="dk-fsearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><en>Search</en><ar>بحث</ar></button>';
    var fb = foot.querySelector(".fb"); foot.insertBefore(row, fb || null);
    row.querySelector(".dk-fsearch").addEventListener("click", openSearch);
  }

  /* ---------- previous / next article bar ---------- */
  var idx = ARTICLES.findIndex(function (x) { return same(x.url); });
  var main = d.getElementById("main");
  if (idx > -1 && main) {
    var newer = ARTICLES[idx - 1], older = ARTICLES[idx + 1];
    function card(x, dir) {
      if (!x) return '<a class="dk-pn dk-all" href="updates.html"><small><en>' + (dir === "p" ? "Newer" : "Older") + '</en><ar>' + (dir === "p" ? "الأحدث" : "الأقدم") + '</ar></small><b><en>See all updates</en><ar>كل التحديثات</ar></b><span>→</span></a>';
      return '<a class="dk-pn ' + dir + '" href="' + x.url + '"><img src="' + x.img + '" alt=""><span><small>' + (dir === "p" ? "<en>← Newer article</en><ar>المقال الأحدث →</ar>" : "<en>Older article →</en><ar>← المقال الأقدم</ar>") +
        "</small><b>" + bi(x) + "</b></span></a>";
    }
    var bar = d.createElement("section"); bar.className = "dk-pnbar"; bar.setAttribute("aria-label", "More articles");
    bar.innerHTML = '<div class="dk-pnin"><div class="dk-pnh"><span><en>KEEP READING</en><ar>تابع القراءة</ar></span><a href="updates.html"><en>All updates</en><ar>كل التحديثات</ar> →</a></div><div class="dk-png">' + card(newer, "p") + card(older, "n") + "</div></div>";
    var credits = d.getElementById("credits");
    if (credits) credits.parentNode.insertBefore(bar, credits); else main.appendChild(bar);
  }

  /* ---------- updates page: build list automatically from ARTICLES ---------- */
  var ulist = d.querySelector("[data-dk-list]");
  if (ulist) {
    ulist.innerHTML = ARTICLES.map(function (x) {
      var dt = new Date(x.date + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      return '<a class="cd t3" href="' + x.url + '"><figure class="cv"><img src="' + x.img + '" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span class="pill up">' + bi(x.tag) + '</span></figure>' +
        '<div class="cb"><div class="mt"><span><b style="color:inherit">' + dt + '</b></span><span><en>Security alert</en><ar>تنبيه أمني</ar></span></div><h3>' + bi(x) + "</h3><p>" + bi(x.sum) + '</p><span class="go"><en>Read the alert</en><ar>اقرأ التنبيه</ar><svg class="ic"><use href="#ic-arrow"/></svg></span></div></a>';
    }).join("");
  }
})();

/* ---- Google Analytics 4 (property "Doha Info Tech", stream "Doha Info Tech websites") ----
   Counts visits on journey.dohainfotech.com in the same property as www.dohainfotech.com.
   Advertising features stay off: no ad storage, no ad personalisation, no Google signals. */
(function(){
  var ID='G-V625S0T014';
  if(window.__ditGA)return;window.__ditGA=1;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,linker:{domains:['dohainfotech.com','www.dohainfotech.com','journey.dohainfotech.com','infotech.com.qa']}});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  (document.head||document.documentElement).appendChild(s);
})();
