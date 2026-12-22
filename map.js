(function () {
  var map = document.getElementById("map");
  if (!map) return;

  function loadMap() {
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.1263231044722!2d-51.91673532297042!3d-23.455907457729772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDI3JzIxLjMiUyA1McKwNTQnNTEuMCJX!5e0!3m2!1sen!2sbr!4v1721777402883!5m2!1sen!2sbr";
    iframe.loading = "lazy";
    iframe.title = "Mapa Silva Satin Advocacia";
    map.innerHTML = "";
    map.appendChild(iframe);
  }

  // Carrega o mapa automaticamente quando a seção se aproxima da tela,
  // mas só depois que a página inteira já carregou (window.load) — assim
  // o mapa nunca disputa banda/CPU com o conteúdo inicial, mesmo que o
  // usuário role rápido até a seção antes do resto da página terminar.
  var pageLoaded = false;
  var sectionNear = false;

  function maybeLoadMap() {
    if (pageLoaded && sectionNear) loadMap();
  }

  window.addEventListener("load", function () {
    pageLoaded = true;
    maybeLoadMap();
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sectionNear = true;
            observer.disconnect();
            maybeLoadMap();
          }
        });
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(map);
  } else {
    // Fallback para navegadores sem IntersectionObserver: carrega após o load.
    sectionNear = true;
  }
})();
