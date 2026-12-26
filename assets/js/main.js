/* SCHAIN365 — comportements du site commercial (aucun faux bouton, aucun succès simulé). */
(function () {
  "use strict";

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* =====================================================================
     Contact & capture de leads
     ===================================================================== */
  var config = window.SCHAIN365_CONFIG || {};
  var isEn = (document.documentElement.lang || "fr").toLowerCase().indexOf("en") === 0;
  var email = (isEn ? (config.emailEn || config.email) : (config.email || config.emailEn)) || "";
  var phone = (config.phone || "").trim();
  var whatsapp = (config.whatsapp || "").replace(/\D/g, "");
  var whatsappMessage = isEn
    ? (config.whatsappMessageEn || "Hello, I would like a SCHAIN365 demo.")
    : (config.whatsappMessageFr || "Bonjour, je souhaite une démo SCHAIN365.");
  var formCfg = config.form || {};

  function setHidden(selector, hidden) {
    document.querySelectorAll(selector).forEach(function (el) { el.hidden = hidden; });
  }

  function initContactChannels() {
    if (email) {
      document.querySelectorAll("[data-contact-email]").forEach(function (link) {
        var subject = link.getAttribute("data-subject") || (isEn ? "SCHAIN365 demo request" : "Demande de démo SCHAIN365");
        link.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent(subject));
      });
      document.querySelectorAll("[data-contact-email-label]").forEach(function (el) {
        el.textContent = email;
      });
    }

    if (phone) {
      var telHref = "tel:" + phone.replace(/[^\d+]/g, "");
      document.querySelectorAll("[data-contact-phone]").forEach(function (link) {
        link.setAttribute("href", telHref);
      });
      document.querySelectorAll("[data-contact-phone-label]").forEach(function (el) {
        el.textContent = phone;
      });
    }
    setHidden('[data-channel-wrap="phone"]', !phone);

    if (whatsapp) {
      var waHref = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(whatsappMessage);
      document.querySelectorAll("[data-contact-whatsapp]").forEach(function (link) {
        link.setAttribute("href", waHref);
      });
    }
    setHidden('[data-channel-wrap="whatsapp"]', !whatsapp);

    var dock = document.querySelector("[data-contact-dock]");
    if (dock) dock.hidden = !(phone || whatsapp);
  }

  function leadAsText(payload) {
    var lines = [];
    var labels = isEn
      ? { name: "Name", company: "Company", email: "Email", phone: "Phone", sites: "Sites", need: "Main need", message: "Message" }
      : { name: "Nom", company: "Société", email: "E-mail", phone: "Téléphone", sites: "Nombre de sites", need: "Besoin principal", message: "Message" };
    Object.keys(labels).forEach(function (key) {
      if (payload[key]) lines.push(labels[key] + " : " + payload[key]);
    });
    return lines.join("\n");
  }

  function buildMailto(payload, subject) {
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(leadAsText(payload));
  }

  function setFormBusy(form, busy) {
    var button = form.querySelector("[data-lead-submit]");
    if (!button) return;
    button.disabled = busy;
    if (busy) {
      button.dataset.label = button.innerHTML;
      button.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>'
        + (isEn ? "Sending…" : "Envoi en cours…");
    } else if (button.dataset.label) {
      button.innerHTML = button.dataset.label;
      delete button.dataset.label;
    }
  }

  function initLeadForm() {
    var form = document.querySelector("[data-lead-form]");
    if (!form) return;
    var errorBox = form.querySelector("[data-lead-error]");
    var successBox = document.querySelector("[data-lead-success]");
    var subjectBase = isEn ? "SCHAIN365 demo request" : "Demande de démo SCHAIN365";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (errorBox) {
        errorBox.className = "alert alert-danger mt-3 mb-0 d-none";
        errorBox.textContent = "";
      }

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid && typeof firstInvalid.focus === "function") firstInvalid.focus();
        return;
      }

      var fd = new FormData(form);
      if (String(fd.get("_gotcha") || "").trim() !== "") return;

      var payload = {};
      fd.forEach(function (value, key) {
        if (key !== "_gotcha") payload[key] = value;
      });
      payload.consent = isEn ? "Yes" : "Oui";
      payload.submitted_at = new Date().toISOString();
      var subject = subjectBase + (payload.company ? " — " + payload.company : "");
      payload.subject = subject;

      var endpoint = (formCfg.endpoint || "").trim();
      var provider = (formCfg.provider || "").trim().toLowerCase();

      function showError(message, withFallback) {
        if (!errorBox) return;
        errorBox.className = "alert alert-danger mt-3 mb-0";
        errorBox.textContent = message + " ";
        if (withFallback && email) {
          var link = document.createElement("a");
          link.href = buildMailto(payload, subject);
          link.textContent = email;
          link.className = "alert-link";
          errorBox.appendChild(link);
        }
      }

      /* Sans endpoint configuré : ouverture honnête du client e-mail, sans faux succès. */
      if (!endpoint) {
        if (!email) {
          showError(isEn ? "No contact channel is configured yet." : "Aucun canal de contact n'est encore configuré.", false);
          return;
        }
        window.location.href = buildMailto(payload, subject);
        if (errorBox) {
          errorBox.className = "alert alert-info mt-3 mb-0";
          errorBox.textContent = isEn
            ? "Your email app should open with the request prepared. If nothing happens, write to " + email + "."
            : "Votre messagerie devrait s'ouvrir avec la demande préremplie. Si rien ne se passe, écrivez à " + email + ".";
          errorBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      if (provider === "web3forms") {
        payload.access_key = formCfg.accessKey || "";
        payload.botcheck = payload._gotcha || "";
        payload.replyto = payload.email || "";
        payload.from_name = payload.name || "";
      }

      var headers = { Accept: "application/json" };
      var body;
      if (provider === "web3forms") {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(payload);
      } else {
        body = new FormData();
        Object.keys(payload).forEach(function (key) {
          if (key === "_gotcha") return;
          body.append(key, payload[key]);
        });
        if (provider === "formspree") {
          body.append("_subject", subject);
        }
      }

      setFormBusy(form, true);
      fetch(endpoint, { method: "POST", headers: headers, body: body })
        .then(function (response) {
          return response.text().then(function (text) {
            var data = null;
            try { data = JSON.parse(text); } catch (err) { data = null; }
            var ok = response.ok && !(data && (data.success === false || data.ok === false));
            if (!ok) {
              var reason = data && (data.error || data.message || data.errors);
              if (Array.isArray(reason)) reason = reason.map(function (r) { return r.message || r; }).join(", ");
              throw new Error(reason || ("HTTP " + response.status));
            }
            return data || {};
          });
        })
        .then(function () {
          form.hidden = true;
          form.classList.add("d-none");
          if (successBox) {
            successBox.classList.remove("d-none");
            successBox.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        })
        .catch(function () {
          setFormBusy(form, false);
          showError(isEn
            ? "The request could not be sent. Please try again or contact us directly:"
            : "La demande n'a pas pu être envoyée. Réessayez ou contactez-nous directement :", true);
        });
    });

    if (successBox) {
      var reset = successBox.querySelector("[data-lead-reset]");
      if (reset) {
        reset.addEventListener("click", function (event) {
          event.preventDefault();
          form.reset();
          form.classList.remove("was-validated");
          form.hidden = false;
          form.classList.remove("d-none");
          successBox.classList.add("d-none");
          if (errorBox) errorBox.className = "alert alert-danger mt-3 mb-0 d-none";
          var name = form.querySelector('[name="name"]');
          if (name) name.focus();
        });
      }
    }
  }

  function initPlanPrefill() {
    var form = document.querySelector("[data-lead-form]");
    if (!form) return;
    var message = form.querySelector('[name="message"]');
    var params = new URLSearchParams(window.location.search);
    var requestedPlan = (params.get(isEn ? "offer" : "offre") || "").trim().slice(0, 80);
    if (message && requestedPlan && !message.value.trim()) {
      message.value = (isEn ? "Offer of interest: " : "Offre souhaitée : ") + requestedPlan;
    }
    document.querySelectorAll("[data-plan]").forEach(function (link) {
      link.addEventListener("click", function () {
        var plan = link.getAttribute("data-plan");
        if (message && plan && !message.value.trim()) {
          message.value = (isEn ? "Offer of interest: " : "Offre souhaitée : ") + plan;
        }
      });
    });
  }

  initContactChannels();
  initLeadForm();
  initPlanPrefill();

  /* ---------- Deck de présentation ---------- */
  var deckRoot = document.querySelector("[data-deck]");
  var slides = deckRoot ? Array.prototype.slice.call(deckRoot.querySelectorAll(".slide")) : [];
  var index = 0;

  function render() {
    if (!slides.length) return;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("active", i === index);
      slide.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
    var current = document.querySelector("[data-slide-current]");
    var total = document.querySelector("[data-slide-total]");
    var progress = document.querySelector("[data-deck-progress]");
    if (current) current.textContent = String(index + 1);
    if (total) total.textContent = String(slides.length);
    if (progress) {
      progress.style.width = ((index + 1) / slides.length) * 100 + "%";
    }
  }

  function go(step) {
    if (!slides.length) return;
    index = (index + step + slides.length) % slides.length;
    render();
  }

  if (slides.length) {
    render();
    var prev = document.querySelector("[data-slide-prev]");
    var next = document.querySelector("[data-slide-next]");
    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });

    document.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
      else if (e.key === "Home") { e.preventDefault(); index = 0; render(); }
      else if (e.key === "End") { e.preventDefault(); index = slides.length - 1; render(); }
    });

    /* Balayage tactile (mobile / tablette). */
    var startX = null;
    deckRoot.addEventListener("touchstart", function (e) {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    deckRoot.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var delta = e.changedTouches[0].screenX - startX;
      if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });

    /* Impression demandée depuis la page d'accueil via ?print=1. */
    if (new URLSearchParams(window.location.search).get("print") === "1") {
      window.addEventListener("load", function () { window.print(); });
    }
  }

  var fullscreen = document.querySelector("[data-fullscreen]");
  if (fullscreen) {
    fullscreen.addEventListener("click", function () {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    });
  }

  document.querySelectorAll("[data-print-deck]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (deckRoot) {
        window.print();
      } else {
        window.location.href = (isEn ? "presentation-en.html" : "presentation.html") + "?print=1";
      }
    });
  });

  /* ---------- Surlignage de la navigation au scroll ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".navbar-nav .nav-link[href^='#']"));
  if (links.length && "IntersectionObserver" in window) {
    var sections = links
      .map(function (link) { return document.querySelector(link.getAttribute("href")); })
      .filter(Boolean);
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-25% 0px -70% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
