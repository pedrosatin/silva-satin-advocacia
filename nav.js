(function () {
  var header = document.querySelector("header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-principal");
  if (!header || !toggle || !menu) return;

  function setOpen(open) {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  toggle.addEventListener("click", function () {
    var opening = !header.classList.contains("nav-open");
    setOpen(opening);
    if (opening) {
      var firstLink = menu.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  header.addEventListener("focusout", function (event) {
    if (
      header.classList.contains("nav-open") &&
      event.relatedTarget &&
      !header.contains(event.relatedTarget)
    ) {
      setOpen(false);
    }
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (header.classList.contains("nav-open") && !header.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  if (window.matchMedia) {
    var desktopQuery = window.matchMedia("(min-width: 901px)");
    var onDesktop = function (e) {
      if (e.matches) setOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", onDesktop);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(onDesktop);
    }
  }
})();
