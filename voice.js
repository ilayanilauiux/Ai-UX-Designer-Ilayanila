/* Voice mode — optional. Listen: the page is read aloud with the visitor's own device voice.
   Talk: simple spoken commands (where the browser supports speech recognition).
   Turning it on switches the site palette from green to the warm coral voice theme. */
(function () {
  "use strict";
  var root = document.documentElement;
  var T = function (s) { return typeof window.t === "function" ? window.t(s) : s; };
  var synth = window.speechSynthesis || null;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = (root.lang || "en").slice(0, 2);
  var LOCALE = { en: "en-GB", de: "de-DE", ar: "ar-SA" }[lang] || "en-GB";
  var KEY = "voice";

  var store = {
    get: function () { try { return localStorage.getItem(KEY) === "on"; } catch (e) { return false; } },
    set: function (on) { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {} }
  };

  /* ---------- UI ---------- */
  var ICON = {
    wave: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="9" width="2.4" height="6" rx="1.2"/><rect x="8" y="5" width="2.4" height="14" rx="1.2"/><rect x="13" y="7.5" width="2.4" height="9" rx="1.2"/><rect x="18" y="10" width="2.4" height="4" rx="1.2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "vx-toggle";
  toggle.innerHTML = ICON.wave;
  function labelToggle(on) { toggle.setAttribute("aria-pressed", String(on)); toggle.setAttribute("aria-label", T(on ? "Turn off voice mode" : "Turn on voice mode")); toggle.title = T("Voice mode"); }

  var dock = document.createElement("div");
  dock.className = "vx-dock";
  dock.hidden = true;
  dock.setAttribute("role", "region");
  dock.setAttribute("aria-label", T("Voice mode"));
  dock.innerHTML =
    '<span class="vx-orb" aria-hidden="true"></span>' +
    '<span class="vx-text"><span class="vx-state"></span><span class="vx-cap" aria-live="polite"></span></span>' +
    '<span class="vx-btns">' +
    '<button type="button" class="vx-btn pri" data-vx="play"></button>' +
    '<button type="button" class="vx-btn" data-vx="stop">' + ICON.stop + '</button>' +
    '<button type="button" class="vx-btn" data-vx="mic">' + ICON.mic + '</button>' +
    '<button type="button" class="vx-btn" data-vx="close">' + ICON.close + '</button>' +
    '</span>';
  var orb = dock.querySelector(".vx-orb"), stateEl = dock.querySelector(".vx-state"), cap = dock.querySelector(".vx-cap");
  var bPlay = dock.querySelector('[data-vx="play"]'), bStop = dock.querySelector('[data-vx="stop"]'), bMic = dock.querySelector('[data-vx="mic"]'), bClose = dock.querySelector('[data-vx="close"]');
  bStop.setAttribute("aria-label", T("Stop")); bStop.title = T("Stop");
  bMic.setAttribute("aria-label", T("Speak a command")); bMic.title = T("Speak a command");
  bClose.setAttribute("aria-label", T("Turn off voice mode")); bClose.title = T("Turn off voice mode");
  if (!SR) bMic.hidden = true;
  if (!synth) { bPlay.hidden = true; bStop.hidden = true; }

  function setState(s, text) { stateEl.textContent = s ? T(s) : ""; if (text !== undefined) cap.textContent = text; }
  function setPlay(playing) { bPlay.innerHTML = playing ? ICON.pause : ICON.play; var l = T(playing ? "Pause" : "Listen to this page"); bPlay.setAttribute("aria-label", l); bPlay.title = l; }
  setPlay(false);

  /* ---------- reading the page ---------- */
  var SECTIONS = { hero: "[data-hero]", about: "#about", work: "#work", skills: "#expertise", experience: "#impact", contact: "#contact" };
  var SKIP = ".sh, .sh-drawer, .sh-sub, nav, .hx-stage, .logo-rail, .marquee, .skm-map, .skm-chips, .skm-tabs, .skm-stats, .badges, [aria-hidden='true'], .vx-dock, .modal, .skip, .loader";
  function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length) && getComputedStyle(el).visibility !== "hidden"; }
  function collect(sel) {
    var host = document.querySelector(sel); if (!host) return [];
    var out = [];
    host.querySelectorAll("h1, h2, h3, h4, p, li, blockquote, figcaption").forEach(function (el) {
      if (el.closest(SKIP) || !visible(el)) return;
      if (out.some(function (o) { return o.el.contains(el); })) return;
      var text = (el.innerText || el.textContent || "").replace(/[✦★☆•·→←↗|]+/g, ", ").replace(/\s+/g, " ").replace(/^[,\s]+|[,\s]+$/g, "").trim();
      if (text.length < 3) return;
      (text.match(/[^.!?؟]+[.!?؟]*\s*/g) || []).forEach(function (s) { s = s.trim(); if (s) out.push({ el: el, text: s }); });
    });
    return out;
  }
  var isHome = !!document.querySelector("[data-hero]");
  function collectAll() {
    if (!isHome) return collect("main") .length ? collect("main") : collect("body");
    var all = []; Object.keys(SECTIONS).forEach(function (k) { all = all.concat(collect(SECTIONS[k])); }); return all;
  }

  var voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang) === 0; });
    var pref = { en: /Samantha|Serena|Karen|Moira|Google UK English Female|Natural|Aria|Jenny|Libby|Sonia/i, de: /Anna|Petra|Katja|Google Deutsch|Natural|Amala/i, ar: /Laila|Maged|Hoda|Google|Natural|Zariyah/i }[lang];
    voice = vs.filter(function (v) { return pref && pref.test(v.name); })[0] || vs.filter(function (v) { return v.localService; })[0] || vs[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

  var queue = [], idx = 0, reading = false, current = null, lvlRaf = 0, speaking = false;
  function mark(el) { if (current && current !== el) current.classList.remove("vx-now"); current = el; if (el) { el.classList.add("vx-now"); el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); } }
  function pulse() {
    cancelAnimationFrame(lvlRaf);
    if (reduce) return;
    (function f(now) { var v = speaking ? 1 + .1 + .1 * Math.abs(Math.sin(now / 95) * Math.sin(now / 41)) : 1; orb.style.setProperty("--lvl", v.toFixed(3)); lvlRaf = requestAnimationFrame(f); })(performance.now());
  }
  function say(text, onend) {
    if (!synth) { cap.textContent = text; if (onend) onend(); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = LOCALE; if (voice) u.voice = voice; u.rate = 1; u.pitch = 1;
    u.onstart = function () { speaking = true; };
    u.onend = u.onerror = function () { speaking = false; if (onend) onend(); };
    cap.textContent = text;
    synth.speak(u);
  }
  function next() {
    if (!reading) return;
    if (idx >= queue.length) { stopReading(); setState("Done", T("That’s the whole page. Say or tap the mic to ask for a section.")); return; }
    var item = queue[idx];
    mark(item.el);
    say(item.text, function () { if (reading) { idx++; next(); } });
  }
  function startReading(list) {
    if (!synth) return;
    synth.cancel(); stopMic();
    queue = list && list.length ? list : collectAll(); idx = list ? 0 : idx >= queue.length ? 0 : idx;
    reading = true; setPlay(true); setState("Reading"); next();
  }
  function pauseReading() { reading = false; if (synth) synth.cancel(); speaking = false; setPlay(false); setState("Paused"); }
  function stopReading() { reading = false; if (synth) synth.cancel(); speaking = false; idx = 0; queue = []; setPlay(false); mark(null); setState("Ready", T("Tap play to listen, or the mic to ask.")); }

  bPlay.onclick = function () { if (reading) pauseReading(); else startReading(queue.length ? null : undefined); };
  bStop.onclick = stopReading;
  bClose.onclick = function () { setVoice(false); toggle.focus(); };

  /* ---------- spoken commands ---------- */
  var rec = null, listening = false;
  var WORDS = {
    stop: /\b(stop|pause|quiet|stopp|halt|ruhe)\b|توقف|قف|اسكت/,
    read: /\b(read|listen|play|vorlesen|lies|lesen|abspielen)\b|اقرأ|استمع|شغل/,
    about: /\b(about|who|bio|über|uber|wer)\b|نبذة|من هي/,
    work: /\b(work|projects?|case stud(y|ies)|portfolio|arbeit|projekte|fallstudien?)\b|أعمال|مشاريع|دراسة/,
    skills: /\b(skills?|tools|expertise|fähigkeiten|kenntnisse|werkzeuge)\b|مهارات|أدوات/,
    experience: /\b(experience|career|jobs?|history|erfahrung|werdegang|laufbahn)\b|خبرة|خبرات|مسيرة/,
    contact: /\b(contact|email|hire|talk|reach|kontakt|e-mail)\b|تواصل|اتصال|بريد/,
    cv: /\b(cv|resume|résumé|lebenslauf)\b|السيرة|سيرة/,
    light: /\b(light|bright|hell)\b|فاتح/,
    dark: /\b(dark|dunkel)\b|داكن/,
    help: /\b(help|what can|commands?|hilfe)\b|مساعدة|ماذا/
  };
  var SAY = {
    about: "Here’s a little about her.", work: "Here’s her selected work.", skills: "Here are her skills.", experience: "Here’s where she has worked.", contact: "Here’s how to get in touch.",
    help: "You can say: work, skills, experience, about, contact, download CV, read the page, or the name of a case study like CRIF Connect."
  };
  var GENERIC = /^(work|works|show|making|from|into|with|without|that|this|your|their|html|index|designing|design|leading|industry|dense|the|and|case|study|open|view|read|management|about|skills|experience|contact)$/;

  function handle(raw) {
    var q = (raw || "").toLowerCase().trim();
    cap.textContent = "“" + raw + "”";
    if (!q) return;
    if (WORDS.stop.test(q)) { stopReading(); return; }
    var section = ["about", "work", "skills", "experience", "contact"].filter(function (k) { return WORDS[k].test(q); })[0];
    /* a case study by name */
    var links = [].slice.call(document.querySelectorAll("#work a[href]"));
    var hit = null;
    links.some(function (a) {
      /* keywords from the case-study title and its file name (crif, connect, consent, hiring, trust…), never generic words like "work" */
      var title = ((a.querySelector("h3, h2") || a).textContent || "") + " " + (a.getAttribute("href") || "").replace(/\.html.*$/, "").replace(/[^a-z]+/gi, " ");
      var words = title.toLowerCase().split(/[^a-z0-9\u00C0-\u017F]+/).filter(function (w) { return w.length >= 4 && !GENERIC.test(w); });
      if (words.some(function (w) { return q.indexOf(w) > -1; })) { hit = a; return true; }
    });
    if (hit && !WORDS.cv.test(q)) {
      var name = (hit.querySelector("h3") || hit).textContent.trim().split("\n")[0];
      say(T("Opening") + " " + name + ".", function () { location.href = hit.href; });
      return;
    }
    if (WORDS.cv.test(q)) {
      var cv = document.querySelector('a[download], a[href$=".pdf"]');
      if (cv) { say(T("Downloading her CV."), function () { cv.click(); }); return; }
    }
    if (WORDS.light.test(q) || WORDS.dark.test(q)) {
      var wantLight = WORDS.light.test(q), isLight = root.getAttribute("data-theme") === "light";
      var tt = document.querySelector("[data-sh-theme]") || document.querySelector("[data-theme-toggle]");
      if (tt && wantLight !== isLight) tt.click();
      say(T(wantLight ? "Switched to light." : "Switched to dark."));
      return;
    }
    if (section && !isHome) { say(T(SAY[section]), function () { location.href = "./index.html#" + SECTIONS[section].replace("#", "").replace("[data-hero]", "top"); }); return; }
    if (section) {
      var list = collect(SECTIONS[section]);
      var el = document.querySelector(SECTIONS[section]);
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      say(T(SAY[section]), function () { startReading(list); });
      return;
    }
    if (WORDS.read.test(q)) { startReading(); return; }
    if (WORDS.help.test(q)) { say(T(SAY.help)); return; }
    say(T("Sorry, I didn’t catch that. Try “work”, “skills” or “download CV”."));
  }

  function stopMic() { if (rec && listening) { try { rec.abort(); } catch (e) {} } listening = false; bMic.setAttribute("aria-pressed", "false"); dock.removeAttribute("data-state"); }
  bMic.onclick = function () {
    if (!SR) return;
    if (listening) { stopMic(); setState("Ready"); return; }
    if (synth) synth.cancel(); reading = false; speaking = false; setPlay(false);
    rec = new SR(); rec.lang = LOCALE; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
    var finalText = "";
    rec.onresult = function (e) { var s = ""; for (var i = e.resultIndex; i < e.results.length; i++) { s += e.results[i][0].transcript; if (e.results[i].isFinal) finalText = s; } cap.textContent = s; };
    rec.onerror = function (e) { stopMic(); setState("Ready", T(e.error === "not-allowed" || e.error === "service-not-allowed" ? "Microphone access was blocked. You can still listen." : "I didn’t hear anything. Tap the mic and try again.")); };
    rec.onend = function () { var was = listening; stopMic(); if (was && finalText) { setState("Speaking"); handle(finalText); } else if (was) setState("Ready", T("I didn’t hear anything. Tap the mic and try again.")); };
    try { rec.start(); listening = true; bMic.setAttribute("aria-pressed", "true"); dock.setAttribute("data-state", "mic"); setState("Listening", T("Try “show work”, “read about” or “download CV”.")); } catch (e) { stopMic(); }
  };

  /* ---------- on / off ---------- */
  function setVoice(on, greet) {
    root.setAttribute("data-voice", on ? "on" : "off");
    store.set(on); labelToggle(on);
    dock.hidden = !on;
    if (on) {
      pulse();
      setState("Voice mode", T("Tap play to listen, or the mic to ask."));
      if (greet && synth) say(T("Voice mode is on. Tap play to hear her portfolio, or tap the mic and say “show work”."), function () { setState("Ready"); });
    } else {
      stopReading(); stopMic(); cancelAnimationFrame(lvlRaf);
    }
  }
  toggle.onclick = function () { setVoice(root.getAttribute("data-voice") !== "on", true); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.getAttribute("data-voice") === "on" && (reading || listening)) { stopReading(); stopMic(); } });
  addEventListener("pagehide", function () { if (synth) synth.cancel(); });

  function mount() {
    var anchor = document.querySelector(".sh-tools [data-sh-theme]") || document.querySelector("[data-theme-toggle]");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(toggle, anchor); else document.body.appendChild(toggle);
    document.body.appendChild(dock);
    var on = store.get();
    labelToggle(on);
    if (on) setVoice(true, false); else root.setAttribute("data-voice", "off");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
