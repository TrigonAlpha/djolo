(function() {
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderContent(html) {
    return html.replace(/\[CODE\]([\s\S]*?)\[\/CODE\]/g, function(m, code) {
      var cleaned = code.replace(/^\n+/, "").replace(/\s+$/, "");
      return '<pre><button class="copy-btn" type="button">Copier</button><code>' + esc(cleaned) + '</code></pre>';
    });
  }

  function attachCopy() {
    var btns = document.querySelectorAll(".copy-btn");
    for (var i = 0; i < btns.length; i++) {
      (function(btn) {
        btn.addEventListener("click", function() {
          var code = btn.parentElement.querySelector("code").textContent;
          var done = function() {
            btn.textContent = "Copié ✓";
            setTimeout(function() { btn.textContent = "Copier"; }, 1500);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(done, function() {
              fallbackCopy(code, done);
            });
          } else {
            fallbackCopy(code, done);
          }
        });
      })(btns[i]);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch(e) {}
    document.body.removeChild(ta);
  }

  function initDrawer() {
    var drawer = document.getElementById("drawer");
    var overlay = document.getElementById("overlay");
    var burger = document.getElementById("burger");
    var closeBtn = document.getElementById("drawerClose");
    if (!drawer) return;

    function open() {
      drawer.classList.add("open");
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
    burger.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach(function(a) {
      a.addEventListener("click", close);
    });
  }

  function markActive(key) {
    document.querySelectorAll(".drawer-nav a").forEach(function(a) {
      if (a.dataset.key === key) a.classList.add("active");
      else a.classList.remove("active");
    });
  }

  window.DJOLO = {
    esc: esc,
    renderContent: renderContent,
    attachCopy: attachCopy,
    initDrawer: initDrawer,
    markActive: markActive
  };
})();