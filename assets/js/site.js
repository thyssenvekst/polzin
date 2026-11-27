// Menü für schmale Bildschirme. Ohne JavaScript ist die Navigation immer sichtbar.
(function () {
  var nav = document.querySelector(".nav");
  var knopf = document.querySelector(".menu-knopf");
  if (!nav || !knopf) return;
  function setze(offen) {
    nav.classList.toggle("nav--offen", offen);
    knopf.setAttribute("aria-expanded", offen ? "true" : "false");
    knopf.textContent = offen ? "Schließen" : "Menü";
  }
  knopf.addEventListener("click", function () {
    setze(knopf.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && knopf.getAttribute("aria-expanded") === "true") {
      setze(false);
      knopf.focus();
    }
  });
})();
