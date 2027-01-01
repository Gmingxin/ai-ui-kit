/* TokenTicker — live token + cost counter for AI products.
   Feed it streamed usage; it eases the displayed numbers toward the real
   totals (tabular figures, no layout jitter), formats cost honestly
   (sub-cent shown as < $0.01, never rounded up to fake precision), and
   announces only the final total to screen readers.
   Zero dependencies. Markup:
     <span class="token-ticker" id="usage"></span>
     <script>const t = TokenTicker.create(el, { pricePer1k: 0.002 });
     t.add(128); t.finish();</script> */
(function (global) {
  "use strict";

  function formatTokens(n) {
    n = Math.max(0, Math.round(n));
    if (n < 1000) return String(n);
    if (n < 10000) return (n / 1000).toFixed(2).replace(/0$/, "") + "k";
    if (n < 1000000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return (n / 1000000).toFixed(2).replace(/0$/, "") + "M";
  }

  function formatCost(usd) {
    if (!(usd > 0)) return "$0.00";
    if (usd < 0.01) return "< $0.01";
    if (usd < 1) return "$" + usd.toFixed(3).replace(/0$/, "");
    return "$" + usd.toFixed(2);
  }

  function costFor(tokens, pricePer1k) {
    return (Math.max(0, tokens) / 1000) * Math.max(0, pricePer1k || 0);
  }

  function create(el, opts) {
    opts = opts || {};
    var pricePer1k = opts.pricePer1k || 0;
    var total = 0, shown = 0, raf = null, finished = false;
    var reduced = typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;

    el.classList.add("token-ticker");
    el.setAttribute("aria-live", "off");
    var sr = document.createElement("span");
    sr.className = "token-ticker__sr";
    sr.setAttribute("aria-live", "polite");
    el.appendChild(sr);
    var visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    el.appendChild(visual);

    function render() {
      visual.textContent = formatTokens(shown) + " tok · " +
        formatCost(costFor(shown, pricePer1k));
    }
    function step() {
      var diff = total - shown;
      if (Math.abs(diff) < 1) { shown = total; render(); raf = null; return; }
      shown += diff * 0.18; /* breathing catch-up, never overshoots */
      render();
      raf = requestAnimationFrame(step);
    }
    render();

    return {
      add: function (n) {
        total += Math.max(0, n || 0);
        if (reduced) { shown = total; render(); return; }
        if (!raf) raf = requestAnimationFrame(step);
      },
      finish: function () {
        finished = true; shown = total; render();
        sr.textContent = total + " tokens, cost " +
          formatCost(costFor(total, pricePer1k));
      },
      reset: function () {
        total = 0; shown = 0; finished = false; sr.textContent = ""; render();
      },
      total: function () { return total; }
    };
  }

  var api = { create: create, formatTokens: formatTokens,
              formatCost: formatCost, costFor: costFor };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.TokenTicker = api;
})(typeof window !== "undefined" ? window : globalThis);
