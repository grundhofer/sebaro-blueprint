// sb-password.js: the password field's „Passwort zeigen“ (Blueprint text-field, the owner's decision of 2026-12-10).
// Classic script (pages open from file://), CSP-safe: no inline handlers, no eval.
// Markup carries the row, so nothing moves when the script runs; the author writes its words in the page's language:
//   <div class="sb-field"><label class="sb-field__label" for="pw">Passwort</label>
//     <div class="sb-field__control"><input id="pw" type="password" data-sb-private autocomplete="current-password"
//       autocapitalize="off" spellcheck="false"></div>
//     [p.sb-field__error, p.sb-field__help]
//     <label class="sb-checkbox sb-field__reveal"><input type="checkbox" data-sb-reveal="pw"><span>Passwort zeigen</span></label></div>
// data-sb-reveal names the id of the password field; empty, it is the input of the control in the same .sb-field.
// data-sb-private keeps the field black in a feedback picture (sb-feedback.js) also while its value is shown.
// What the script adds:
//   - checked shows the value as typed (type="text"), unchecked masks it again (type="password"); the cursor and the
//     selection stay where they were;
//   - a press on the row while the field has the focus leaves the focus in the field (the keyboard stays open);
//     from the keyboard (Tab, Space) the focus stays on the checkbox, which says its state;
//   - it starts off on every visit: at load, after a page comes back from the back-forward cache, and when its form is
//     sent, so the browser keeps no plain password.
// Writes no words. No motion.
(function () {
  function fieldOf(box) {
    var id = box.getAttribute("data-sb-reveal");
    var field = id ? document.getElementById(id) : null;
    if (!field) {
      var holder = box.closest(".sb-field");
      field = holder ? holder.querySelector(".sb-field__control > input") : null;
    }
    return field;
  }
  function boxes(root) { return root.querySelectorAll("input[type='checkbox'][data-sb-reveal]"); }
  function show(box, on) {
    var field = fieldOf(box);
    box.checked = on;
    if (!field) return;
    var focused = document.activeElement === field;
    var start = field.selectionStart, end = field.selectionEnd, dir = field.selectionDirection;
    field.type = on ? "text" : "password";
    if (!focused || start === null || end === null) return;
    void field.offsetWidth;   // the new type takes effect at the next layout and puts the cursor at 0: lay out first
    field.setSelectionRange(start, end, dir || "none");
  }
  function reset(root) { boxes(root).forEach(function (box) { show(box, false); }); }

  document.addEventListener("change", function (event) {
    var box = event.target;
    if (box instanceof HTMLInputElement && box.matches("input[type='checkbox'][data-sb-reveal]")) show(box, box.checked);
  });
  // a press while the field has the focus: the focus stays in the field
  function heldBox(event) {
    var row = event.target instanceof Element ? event.target.closest(".sb-field__reveal") : null;
    var box = row ? row.querySelector("input[data-sb-reveal]") : null;
    return box && document.activeElement === fieldOf(box) ? box : null;
  }
  document.addEventListener("mousedown", function (event) {
    if (heldBox(event)) event.preventDefault();   // the press would focus what it hits; the click still comes
  });
  document.addEventListener("click", function (event) {
    var box = heldBox(event);
    if (!box || event.target === box) return;
    event.preventDefault();   // the label would move the focus to its checkbox
    box.click();              // toggles it and fires change; the focus stays in the field
  });
  document.addEventListener("submit", function (event) { reset(event.target); }, true);
  window.addEventListener("pageshow", function (event) { if (event.persisted) reset(document); });

  function init() { reset(document); }   // a browser may bring back the checked state of a reload
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
