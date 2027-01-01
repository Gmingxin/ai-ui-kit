/* GlassSelect — liquid-glass skin for the native <select> (model pickers,
   reasoning-effort switches, context-size choosers in AI products).
   Zero dependencies. Usage:
     <span class="glass-select">
       <select id="model">
         <option value="auto">Auto</option>
         <option value="deep">Deep think</option>
       </select>
     </span>
     <script src="glass-select.js"></script>
     <script>GlassSelect.attach(document.getElementById("model"));</script>
   Why native: keyboard type-ahead, the mobile OS picker, form semantics
   and screen-reader behaviour come free and correct — a hand-rolled
   listbox gets all four subtly wrong. This helper only adds the one
   thing CSS cannot: the pill hugs the selected label, widening and
   narrowing (on the breathing ease) as the choice changes, instead of
   reserving space for the longest option forever.
   Without JS the select still works; it just keeps its natural width. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GlassSelect = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  /* Label width + left padding + chevron zone, clamped so a very short
     label still reads as a control and a very long one truncates
     (text-overflow in CSS) instead of pushing the layout around. */
  var DEFAULTS = { padding: 52, min: 96, max: 320 };
  function clampWidth(textWidth, options) {
    var o = options || {};
    var padding = o.padding != null ? o.padding : DEFAULTS.padding;
    var min = o.min != null ? o.min : DEFAULTS.min;
    var max = o.max != null ? o.max : DEFAULTS.max;
    var w = Math.ceil(textWidth) + padding;
    return Math.min(max, Math.max(min, w));
  }

  /* Fallback when canvas is unavailable (SSR, tests): rough advance
     widths — CJK glyphs are full-width, Latin averages ~0.52em. */
  function estimateTextWidth(text, fontSize) {
    var size = fontSize || 14, w = 0;
    for (var i = 0; i < text.length; i++) {
      w += text.charCodeAt(i) > 0x2e7f ? size : size * 0.52;
    }
    return w;
  }

  function attach(select, options) {
    if (!select || select.tagName !== "SELECT") {
      throw new Error("GlassSelect.attach needs a <select> element");
    }
    var canvas = typeof document !== "undefined"
      ? document.createElement("canvas") : null;
    var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;

    function refresh() {
      var opt = select.options[select.selectedIndex];
      var label = opt ? opt.text : "";
      var width;
      if (ctx && typeof getComputedStyle !== "undefined") {
        ctx.font = getComputedStyle(select).font;
        width = ctx.measureText(label).width;
      } else {
        width = estimateTextWidth(label, 14);
      }
      select.style.width = clampWidth(width, options) + "px";
      return api;
    }

    select.addEventListener("change", refresh);
    refresh();

    var api = {
      refresh: refresh,
      destroy: function () {
        select.removeEventListener("change", refresh);
        select.style.width = "";
      }
    };
    return api;
  }

  return { attach: attach, clampWidth: clampWidth, estimateTextWidth: estimateTextWidth };
});
