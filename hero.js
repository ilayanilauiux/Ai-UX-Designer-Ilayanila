/* Hero studio: scale, scrub handle, mode cycling, scripted cursors, AI typing, tilt + spotlight */
(function () {
  "use strict";
  var hero = document.querySelector(".hero.hx"); if (!hero) return;
  var stage = hero.querySelector("[data-hx]"), canvas = hero.querySelector("[data-hx-canvas]"), scaleEl = hero.querySelector(".hx-scale");
  var handle = hero.querySelector("[data-hx-handle]"), tilt = hero.querySelector(".hx-tilt");
  var c1 = hero.querySelector(".hx-cur.c1"), c2 = hero.querySelector(".hx-cur.c2");
  var ai = hero.querySelector(".hx-ai"), typeEl = hero.querySelector("[data-hx-type]"), live = hero.querySelector("[data-hx-live]");
  var tabs = [].slice.call(hero.querySelectorAll(".hx-modes button"));
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var MODES = ["design", "systems", "ai"], LIVE = { design: "Wireframe → Shipped", systems: "Spacing · tokens · grid", ai: "Explainable AI" };
  var mode = "design", auto = !reduce, timers = [], cycle = 0, inView = true;
  var T = function (s) { return typeof window.t === "function" ? window.t(s) : s; };

  function fit() { scaleEl.style.setProperty("--s", canvas.clientWidth / 640); }
  fit(); addEventListener("resize", fit);
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(canvas);

  function setX(p) { p = Math.max(0, Math.min(100, p)); canvas.style.setProperty("--x", p + "%"); handle.setAttribute("aria-valuenow", Math.round(p)); handle.setAttribute("aria-valuetext", Math.round(p) + "% " + T("Wireframe")); }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function cur(el, x, y, click) { el.classList.remove("off"); el.style.setProperty("--cx", x + "px"); el.style.setProperty("--cy", y + "px"); if (click) { el.classList.remove("click"); void el.offsetWidth; el.classList.add("click"); } }
  function hide(el) { el.classList.add("off"); }

  function typeText(txt, done) {
    var i = 0; typeEl.textContent = "";
    (function step() { if (i <= txt.length) { typeEl.textContent = txt.slice(0, i++); later(step, 38); } else if (done) done(); })();
  }

  function play(m) {
    clear(); mode = m; hero.setAttribute("data-mode", m);
    tabs.forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.mode === m)); });
    live.textContent = T(LIVE[m]);
    ai.classList.remove("answer");
    if (reduce) { setX(50); hide(c1); hide(c2); if (m === "ai") { typeEl.textContent = "Why is Priya ranked first?"; ai.classList.add("answer"); } return; }
    if (m === "design") {
      hide(c2); setX(50); cur(c1, 340, 236);
      if (auto) {
        // the cursor grabs the handle and sweeps it
        var path = [[18, 600], [82, 1500], [36, 1300], [62, 1100]], t = 500;
        path.forEach(function (p) { later(function () { canvas.style.setProperty("--hx-t", "1"); smooth(p[0], 900); cur(c1, p[0] * 6.4 + 14, 236); }, t); t += p[1]; });
      }
    } else if (m === "systems") {
      hide(c2); cur(c1, 300, 34, true);
      later(function () { cur(c1, 140, 372, true); }, 1300);
      later(function () { cur(c1, 330, 126, true); }, 2600);
      later(function () { cur(c1, 250, 78, true); }, 3900);
    } else {
      hide(c1); typeEl.textContent = ""; cur(c2, 420, 360);
      later(function () { cur(c2, 160, 372, true); }, 400);
      later(function () { typeText("Why is Priya ranked first?", function () { later(function () { ai.classList.add("answer"); cur(c2, 560, 280); }, 350); }); }, 1300);
    }
  }
  var raf = 0;
  function smooth(to, ms) {
    cancelAnimationFrame(raf);
    var from = parseFloat(getComputedStyle(canvas).getPropertyValue("--x")) || 50, t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; setX(from + (to - from) * e); if (p < 1) raf = requestAnimationFrame(f); })(t0);
  }
  function stopAuto() { if (!auto) return; auto = false; hero.classList.remove("auto"); clearInterval(cycle); hide(c1); }
  function startCycle() {
    clearInterval(cycle); if (!auto) return; hero.classList.add("auto");
    cycle = setInterval(function () { if (!inView) return; var i = (MODES.indexOf(mode) + 1) % MODES.length; play(MODES[i]); restartProg(); }, 6500);
  }
  function restartProg() { hero.classList.remove("auto"); void hero.offsetWidth; if (auto) hero.classList.add("auto"); }

  /* tabs */
  tabs.forEach(function (b) { b.addEventListener("click", function () { stopAuto(); play(b.dataset.mode); }); });
  hero.querySelector(".hx-modes").addEventListener("keydown", function (e) {
    var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault();
    var i = (MODES.indexOf(mode) + d + 3) % 3; stopAuto(); play(MODES[i]); tabs[i].focus();
  });

  /* drag the handle (or anywhere on the canvas in design mode) */
  var dragging = false;
  function pos(e) { var r = canvas.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * 100; }
  canvas.addEventListener("pointerdown", function (e) {
    if (mode !== "design") return;
    dragging = true; stopAuto(); clear(); cancelAnimationFrame(raf); handle.classList.add("drag"); setX(pos(e));
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", function (e) { if (dragging) setX(pos(e)); });
  ["pointerup", "pointercancel"].forEach(function (t) { canvas.addEventListener(t, function () { dragging = false; handle.classList.remove("drag"); }); });
  handle.addEventListener("keydown", function (e) {
    var v = +handle.getAttribute("aria-valuenow"), d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
    if (d === undefined) return; e.preventDefault(); stopAuto(); clear(); setX(v + d);
  });

  /* tilt + spotlight + floating parallax */
  if (fine && !reduce) {
    var fl = [].slice.call(hero.querySelectorAll(".hx-float"));
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px"); hero.style.setProperty("--my", (e.clientY - r.top) + "px");
      var s = stage.getBoundingClientRect(), px = (e.clientX - s.left) / s.width - .5, py = (e.clientY - s.top) / s.height - .5;
      if (dragging) return;
      tilt.style.setProperty("--ry", (px * 8).toFixed(2) + "deg"); tilt.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
      fl.forEach(function (f, i) { var k = [14, -10, 18][i]; f.style.setProperty("--fx", (px * k).toFixed(1) + "px"); f.style.setProperty("--fy", (py * k).toFixed(1) + "px"); });
    });
    hero.addEventListener("pointerleave", function () { tilt.style.setProperty("--ry", "0deg"); tilt.style.setProperty("--rx", "0deg"); });
  }

  /* pause when off screen */
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }, { threshold: .2 }).observe(stage);

  play("design"); startCycle();
})();
