// Destaca o menu pai (Pesquisa, Ensino) da página atual,
// inclusive em subpáginas como os posts do blog e as notas de Novidades
document.addEventListener("DOMContentLoaded", function () {
  // Sobrenome em destaque no nome da barra
  document.querySelectorAll(".navbar-brand .navbar-title").forEach(function (t) {
    if (t.querySelector(".nome-destaque")) return;
    var m = t.textContent.trim().match(/^(.*\s)(Prado)$/);
    if (m) {
      t.textContent = m[1];
      var s = document.createElement("span");
      s.className = "nome-destaque";
      s.textContent = m[2];
      t.appendChild(s);
    }
  });

  var atual = window.location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".navbar .dropdown-menu a.dropdown-item").forEach(function (a) {
    var alvo = new URL(a.href, window.location.href).pathname.replace(/index\.html$/, "");
    if (alvo !== "/" && atual.indexOf(alvo) === 0) {
      var pai = a.closest(".dropdown");
      if (pai) {
        var link = pai.querySelector(".nav-link.dropdown-toggle");
        if (link) { link.classList.add("active"); link.setAttribute("aria-current", "page"); }
      }
    }
  });

  // Itens de primeiro nível (Blog): mantém o destaque também nos posts
  document.querySelectorAll(".navbar .navbar-nav > .nav-item > a.nav-link:not(.dropdown-toggle)").forEach(function (a) {
    var alvo = new URL(a.href, window.location.href).pathname.replace(/index\.html$/, "");
    if (alvo !== "/" && atual.indexOf(alvo) === 0) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  // Descrições curtas nos itens dos menus suspensos
  var descricoes = {
    "/pesquisa/": "Temas, projetos e o grupo GECOMT",
    "/publicacoes/": "Artigos, capítulos e eventos com Qualis",
    "gecomt.github.io/dashboard/": "PNAD Contínua, CAGED e RAIS, com atualização semanal",
    "/ensino/": "Graduação, pós-graduação e materiais de aula",
    "/ensino/#orientacao": "TCCs e dissertações orientados",
    "/extensao/": "Projetos, cursos e eventos"
  };
  document.querySelectorAll(".navbar .dropdown-menu a.dropdown-item").forEach(function (a) {
    var u = new URL(a.href, window.location.href);
    var chave = u.host === window.location.host
      ? u.pathname.replace(/index\.html$/, "") + u.hash
      : u.host + u.pathname;
    var txt = a.querySelector(".dropdown-text");
    if (descricoes[chave] && txt && !txt.querySelector(".dd-desc")) {
      var d = document.createElement("small");
      d.className = "dd-desc";
      d.textContent = descricoes[chave];
      txt.appendChild(d);
    }
    if (u.host !== window.location.host) {
      a.target = "_blank";
      a.rel = "noopener";
      a.classList.add("dd-externo");
    }
  });

  // Rótulo discreto da seção acima do título da página
  var ativo = document.querySelector(".navbar .navbar-nav > .nav-item > .nav-link.active");
  var titulo = document.querySelector(".quarto-title-banner h1.title, .quarto-title-banner .title");
  if (ativo && titulo && !document.querySelector(".titulo-secao")) {
    var nome = (ativo.querySelector(".menu-text") || ativo).textContent.trim();
    if (nome && nome.toLowerCase() !== titulo.textContent.trim().toLowerCase()) {
      var rot = document.createElement("span");
      rot.className = "titulo-secao";
      rot.textContent = nome;
      titulo.parentNode.insertBefore(rot, titulo);
    }
  }

  // Barra mais compacta e translúcida ao rolar a página
  var cab = document.getElementById("quarto-header");
  if (cab) {
    var marca = function () { cab.classList.toggle("cab-rolado", window.scrollY > 12); };
    window.addEventListener("scroll", marca, { passive: true });
    marca();
  }

  // Item Parcerias com contorno (estilo em styles.scss)
  document.querySelectorAll(".navbar .navbar-nav > .nav-item > a.nav-link:not(.dropdown-toggle)").forEach(function (a) {
    if (new URL(a.href, window.location.href).pathname.indexOf("/parcerias/") !== -1) {
      a.classList.add("nav-destaque");
    }
  });
});
