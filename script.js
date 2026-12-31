(function () {
  var button = document.querySelector(".theme-toggle");
  if (!button) return;

  function currentTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function syncButton() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", "Switch to " + next + " mode");
    button.setAttribute("aria-pressed", currentTheme() === "light" ? "true" : "false");
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("card-theme", next); } catch (e) {}
    syncButton();
  });
  syncButton();
})();

(function () {
  var el = document.getElementById("uptime");
  if (!el) return;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var start = new Date(Date.UTC(2015, 6, 1));

  function render() {
    var now = new Date();
    var diffMs = now - start;
    var totalSec = Math.floor(diffMs / 1000);
    var days = Math.floor(totalSec / 86400);
    var years = Math.floor(days / 365.25);
    var remDays = Math.floor(days - years * 365.25);
    var h = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, "0");
    var m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    var s = String(totalSec % 60).padStart(2, "0");
    el.innerHTML = "$ uptime --career → " + years + "y " + remDays + "d " + h + ":" + m + ":" + s +
      '<span class="cursor">|</span>';
  }
  render();
  if (!reduceMotion) setInterval(render, 1000);
})();

(function () {
  var bar = document.getElementById("scroll-progress");
  if (!bar) return;
  var ticking = false;
  function update() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
})();

(function () {
  var buttons = document.querySelectorAll(".copy-email");
  if (!buttons.length) return;

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function flash(btn, message) {
    var label = btn.querySelector(".copy-label");
    if (!label) return;
    if (btn.dataset.busy === "1") return;
    btn.dataset.busy = "1";
    var original = label.textContent;
    label.textContent = message;
    btn.classList.add("copied");
    setTimeout(function () {
      label.textContent = original;
      btn.classList.remove("copied");
      btn.dataset.busy = "0";
    }, 1800);
  }

  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          flash(btn, "✓ copied to clipboard");
        }).catch(function () {
          flash(btn, fallbackCopy(email) ? "✓ copied to clipboard" : email);
        });
      } else {
        flash(btn, fallbackCopy(email) ? "✓ copied to clipboard" : email);
      }
    });
  });
})();

(function () {
  var cards = document.querySelectorAll(".disclose");
  if (!cards.length) return;

  Array.prototype.forEach.call(cards, function (card) {
    var more = card.querySelector(".more");
    var openBtn = card.querySelector(".more-open");
    var closeBtn = card.querySelector(".more-close");
    if (!more || !openBtn || !closeBtn) return;

    function setOpen(open) {
      more.hidden = !open;
      openBtn.hidden = open;
      closeBtn.hidden = !open;
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      closeBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    openBtn.addEventListener("click", function () { setOpen(true); });
    closeBtn.addEventListener("click", function () {
      setOpen(false);
      openBtn.focus();
    });
  });
})();

(function () {
  var year = document.getElementById("footer-year");
  if (!year) return;
  year.textContent = String(new Date().getFullYear());
})();
