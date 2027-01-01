/* GlassDialog — liquid-glass modal on the native <dialog> element.
   Zero dependencies. Usage:
     <dialog class="glass-dialog" id="confirm">
       <form method="dialog">…</form>
     </dialog>
     const dlg = GlassDialog.attach(document.getElementById("confirm"));
     dlg.open();            // showModal + breathing entrance, focus inside
     dlg.close("ok");       // animated exit, focus returns to the opener
   Native <dialog> gives us Esc-to-cancel, top-layer rendering and focus
   trapping for free; this helper only adds backdrop-click dismissal, an
   exit animation (the element stays open until it finishes), and focus
   restoration. Reduced motion: instant open/close, no animation. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GlassDialog = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  /* A click on a <dialog> reports the dialog itself as target both for
     backdrop clicks and for clicks on its padding. The reliable test is
     geometric: outside the border box means backdrop. */
  function isBackdropClick(rect, x, y) {
    return x < rect.left || x > rect.right || y < rect.top || y > rect.bottom;
  }

  function attach(dialog, options) {
    if (!dialog || typeof dialog.showModal !== "function") {
      throw new Error("GlassDialog.attach needs a <dialog> element");
    }
    var opts = options || {};
    var reduce = typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    var opener = null;
    var closing = false;

    function open() {
      if (dialog.open) return api;
      opener = typeof document !== "undefined" ? document.activeElement : null;
      dialog.classList.remove("glass-dialog--closing");
      dialog.showModal();
      var target = dialog.querySelector("[autofocus]") ||
        dialog.querySelector("button, [href], input, select, textarea");
      if (target) target.focus();
      return api;
    }

    function close(returnValue) {
      if (!dialog.open || closing) return api;
      if (reduce) { finish(returnValue); return api; }
      closing = true;
      dialog.classList.add("glass-dialog--closing");
      /* animationend is the happy path; the timeout is the safety net if
         the animation is interrupted (tab hidden, style overridden). */
      var done = false;
      var settle = function () {
        if (done) return;
        done = true;
        dialog.removeEventListener("animationend", settle);
        finish(returnValue);
      };
      dialog.addEventListener("animationend", settle);
      setTimeout(settle, 320);
      return api;
    }

    function finish(returnValue) {
      closing = false;
      dialog.classList.remove("glass-dialog--closing");
      if (dialog.open) dialog.close(returnValue);
      if (opener && typeof opener.focus === "function") opener.focus();
      opener = null;
      if (typeof opts.onClose === "function") opts.onClose(dialog.returnValue);
    }

    /* Backdrop click dismisses — but only a real backdrop click, never a
       click that started inside (text selection drags end on the backdrop
       often enough to matter). Track where the press began. */
    var pressInside = false;
    dialog.addEventListener("pointerdown", function (e) {
      pressInside = !isBackdropClick(dialog.getBoundingClientRect(), e.clientX, e.clientY);
    });
    dialog.addEventListener("click", function (e) {
      if (opts.dismissOnBackdrop === false) return;
      if (pressInside) return;
      if (isBackdropClick(dialog.getBoundingClientRect(), e.clientX, e.clientY)) {
        close("dismiss");
      }
    });

    /* Esc fires "cancel" then closes instantly, skipping the exit motion.
       Intercept once to route it through the animated close instead. */
    dialog.addEventListener("cancel", function (e) {
      if (reduce || closing) return;
      e.preventDefault();
      close("cancel");
    });

    var api = {
      open: open,
      close: close,
      get isOpen() { return dialog.open; }
    };
    return api;
  }

  return { attach: attach, isBackdropClick: isBackdropClick };
});
