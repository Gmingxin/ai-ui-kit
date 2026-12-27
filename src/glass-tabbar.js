/* GlassTabBar behaviour — lens follows pointer with spring physics,
   stretches with velocity (liquid feel), icons magnify near the lens.
   Zero dependencies. Usage: GlassTabBar.init() or auto-init on DOMContentLoaded
   for every [data-glass-tabbar]. Emits "glass-tabbar:change" {index} on select. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initBar(bar) {
    var lens = bar.querySelector(".glass-tabbar__lens");
    var tabs = Array.prototype.slice.call(bar.querySelectorAll(".glass-tabbar__tab"));
    if (!lens || !tabs.length) return;
    var selected = Math.max(0, tabs.findIndex(function (t) {
      return t.getAttribute("aria-selected") === "true";
    }));
    var x = 0, v = 0, target = 0, width = 0, dragging = false, raf = null, last = 0;

    function geometry(i) {
      var t = tabs[i];
      return { x: t.offsetLeft, w: t.offsetWidth };
    }
    function place(px, stretch) {
      lens.style.width = width + "px";
      lens.style.transform = "translateX(" + px + "px) scaleX(" + stretch + ")";
      var center = px + width / 2;
      tabs.forEach(function (t) {
        var c = t.offsetLeft + t.offsetWidth / 2;
        var d = Math.min(1, Math.abs(c - center) / (width * 1.1));
        var s = 1 + 0.22 * (1 - d) * (1 - d);
        var icon = t.querySelector("svg");
        if (icon) icon.style.transform = reduce ? "" : "scale(" + s.toFixed(3) + ")";
      });
    }
    function settle(i, emit) {
      selected = i;
      tabs.forEach(function (t, j) {
        t.setAttribute("aria-selected", j === i ? "true" : "false");
      });
      var g = geometry(i);
      width = g.w; target = g.x;
      if (reduce) { x = target; place(x, 1); }
      else if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      if (emit) bar.dispatchEvent(new CustomEvent("glass-tabbar:change", {
        bubbles: true, detail: { index: i }
      }));
    }
    function tick(now) {
      var dt = Math.min(32, now - last) / 1000; last = now;
      /* critically-damped-ish spring: stiff enough to feel attached,
         soft enough to overshoot a breath on release */
      var k = dragging ? 260 : 170, c = dragging ? 30 : 21;
      v += ((target - x) * k - v * c) * dt;
      x += v * dt;
      var stretch = 1 + Math.min(0.28, Math.abs(v) / 2600);
      place(x, stretch);
      if (Math.abs(target - x) > 0.1 || Math.abs(v) > 1 || dragging) {
        raf = requestAnimationFrame(tick);
      } else { x = target; v = 0; place(x, 1); raf = null; }
    }
    function nearest(px) {
      var best = 0, bd = Infinity;
      tabs.forEach(function (t, i) {
        var d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - px);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    }
    bar.addEventListener("pointerdown", function (e) {
      dragging = true;
      bar.setPointerCapture(e.pointerId);
      move(e);
    });
    bar.addEventListener("pointermove", function (e) { if (dragging) move(e); });
    function move(e) {
      var r = bar.getBoundingClientRect();
      var px = e.clientX - r.left;
      var g0 = geometry(0), gN = geometry(tabs.length - 1);
      target = Math.max(g0.x, Math.min(gN.x, px - width / 2));
      width = geometry(nearest(px)).w;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    function release(e) {
      if (!dragging) return;
      dragging = false;
      var r = bar.getBoundingClientRect();
      settle(nearest(e.clientX - r.left), true);
    }
    bar.addEventListener("pointerup", release);
    bar.addEventListener("pointercancel", release);
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { if (!dragging) settle(i, true); });
    });
    addEventListener("resize", function () { settle(selected, false); });
    settle(selected, false);
    x = target; place(x, 1);
  }

  function init(root) {
    (root || document).querySelectorAll("[data-glass-tabbar]").forEach(initBar);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { init(); });
  } else init();
  window.GlassTabBar = { init: init };
})();
