/* Portfolio — JavaScript vanilla
   1. Menu mobile
   2. Lien de navigation actif
   3. Défilement fluide vers les ancres
   4. Apparition des éléments au scroll + barres de compétences
   5. Bouton "retour en haut"
   6. Validation du formulaire de contact
   7. Année du copyright
*/
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* 1. Menu mobile ------------------------------------------------------ */
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.querySelector(".mobile-menu");

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      });

      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* 2. Lien actif ------------------------------------------------------- */
    var page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (link) {
      if (link.getAttribute("href") === page) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });

    /* 3. Défilement fluide ------------------------------------------------ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var target = document.querySelector(anchor.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* 4. Révélation au scroll --------------------------------------------- */
    var revealables = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            entry.target.querySelectorAll(".bar span").forEach(function (fill) {
              fill.style.width = (fill.dataset.level || "80") + "%";
            });
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.15 }
      );
      revealables.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealables.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    /* 5. Retour en haut --------------------------------------------------- */
    var toTop = document.querySelector(".to-top");
    if (toTop) {
      window.addEventListener("scroll", function () {
        toTop.classList.toggle("is-visible", window.scrollY > 400);
      });
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* 6. Formulaire de contact -------------------------------------------- */
    var form = document.querySelector("#contact-form");
    if (form) {
      var status = document.querySelector("#form-status");

      var setError = function (name, message) {
        var field = form.querySelector('[data-field="' + name + '"]');
        if (!field) return;
        field.classList.toggle("has-error", Boolean(message));
        var box = field.querySelector(".error");
        if (box) box.textContent = message || "";
      };

      form.addEventListener("submit", function (event) {
        event.preventDefault();

        var name = form.elements["name"].value.trim();
        var email = form.elements["email"].value.trim();
        var message = form.elements["message"].value.trim();
        var valid = true;

        if (name.length < 2) {
          setError("name", "Veuillez indiquer votre nom (2 caractères minimum).");
          valid = false;
        } else setError("name", "");

        if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
          setError("email", "Veuillez saisir une adresse e-mail valide.");
          valid = false;
        } else setError("email", "");

        if (message.length < 10) {
          setError("message", "Votre message doit contenir au moins 10 caractères.");
          valid = false;
        } else setError("message", "");

        if (!valid) return;

        if (status) {
          status.textContent = "Merci " + name + " ! Votre message a bien été enregistré. Je vous réponds sous 24 h.";
          status.classList.add("is-visible");
        }
        form.reset();
      });
    }

    /* 7. Année du copyright ----------------------------------------------- */
    var year = document.querySelector("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
