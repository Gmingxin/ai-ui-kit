/* StreamingText — LLM token-stream reveal that breathes instead of jittering.
   Zero dependencies. Usage:
     const stream = StreamingText.create(el);
     stream.push("partial "); stream.push("tokens…"); stream.finish();
   Chunks fade in with a short blur-to-sharp settle; a soft caret trails the
   stream and disappears on finish(). Screen readers get the full text once,
   on finish(), instead of hearing every token. Reduced motion: plain text. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.StreamingText = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  /* Split display text into reveal chunks: latin words stay whole, CJK
     characters reveal one by one (they carry a word's worth of meaning),
     whitespace is preserved exactly so layout never shifts. */
  var CHUNK = /(\s+|[㐀-鿿豈-﫿]|[^\s㐀-鿿豈-﫿]+)/g;
  function splitChunks(text) {
    if (!text) return [];
    return String(text).match(CHUNK) || [];
  }

  function create(el, options) {
    if (!el || typeof document === "undefined") {
      throw new Error("StreamingText.create needs a DOM element");
    }
    var opts = options || {};
    var reduce = typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;

    el.classList.add("streaming-text");
    el.textContent = "";
    var visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    var caret = document.createElement("span");
    caret.className = "streaming-text__caret";
    caret.setAttribute("aria-hidden", "true");
    var sr = document.createElement("span");
    sr.className = "streaming-text__sr";
    sr.setAttribute("aria-live", "polite");
    el.append(visual, caret, sr);

    var full = "";
    var done = false;

    function push(chunk) {
      if (done || chunk == null) return api;
      var text = String(chunk);
      full += text;
      if (reduce) {
        visual.textContent = full;
        return api;
      }
      splitChunks(text).forEach(function (piece, i) {
        var span = document.createElement("span");
        span.className = "streaming-text__chunk";
        span.style.animationDelay = Math.min(i * 18, 180) + "ms";
        span.textContent = piece;
        visual.appendChild(span);
      });
      /* keep the caret after the newest chunk */
      el.insertBefore(caret, sr);
      return api;
    }

    function finish() {
      if (done) return api;
      done = true;
      caret.remove();
      /* Announce once, complete — not token by token. */
      sr.textContent = full;
      if (typeof opts.onFinish === "function") opts.onFinish(full);
      return api;
    }

    function reset() {
      full = "";
      done = false;
      visual.textContent = "";
      sr.textContent = "";
      el.insertBefore(caret, sr);
      return api;
    }

    var api = {
      push: push,
      finish: finish,
      reset: reset,
      get text() { return full; },
      get done() { return done; }
    };
    return api;
  }

  return { create: create, splitChunks: splitChunks };
});
