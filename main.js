(function () {
  var key = "inkportrait-theme";
  var untilKey = "inkportrait-theme-until";
  var timer = 0;

  function read(name) {
    try {
      return localStorage.getItem(name);
    } catch (error) {
      return null;
    }
  }

  function write(name, value) {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      return;
    }
  }

  function remove(name) {
    try {
      localStorage.removeItem(name);
    } catch (error) {
      return;
    }
  }

  function themeAt(date) {
    var hour = date.getHours();
    if (hour >= 6 && hour < 18) {
      return "light";
    }
    return "dark";
  }

  function nextBoundary(date) {
    var next = new Date(date.getTime());
    var hour = date.getHours();
    next.setMinutes(0, 0, 0);
    if (hour < 6) {
      next.setHours(6);
      return next;
    }
    if (hour < 18) {
      next.setHours(18);
      return next;
    }
    next.setDate(next.getDate() + 1);
    next.setHours(6);
    return next;
  }

  function chosen(now) {
    var until = Number(read(untilKey));
    var theme = read(key);
    if (now.getTime() < until && (theme === "light" || theme === "dark")) {
      return theme;
    }
    remove(key);
    remove(untilKey);
    return themeAt(now);
  }

  function apply(theme) {
    if (theme !== "dark" && theme !== "light") {
      theme = "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
    var dark = theme === "dark";
    var morning = document.querySelector(".scene-morning");
    var moon = document.querySelector(".scene-moon");
    if (morning && moon) {
      morning.setAttribute("aria-hidden", dark ? "true" : "false");
      moon.setAttribute("aria-hidden", dark ? "false" : "true");
    }
    var button = document.getElementById("theme");
    if (!button) {
      return;
    }
    button.textContent = dark ? "午前" : "月見";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function sync() {
    var now = new Date();
    apply(chosen(now));
    window.clearTimeout(timer);
    var wake = nextBoundary(now).getTime();
    var until = Number(read(untilKey));
    if (until > now.getTime() && until < wake) {
      wake = until;
    }
    var delay = wake - now.getTime();
    if (delay < 1000) {
      delay = 1000;
    }
    timer = window.setTimeout(sync, delay);
  }

  function bind() {
    var button = document.getElementById("theme");
    if (!button || button.getAttribute("data-bound") === "true") {
      return;
    }
    button.setAttribute("data-bound", "true");
    button.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      write(key, next);
      write(untilKey, String(nextBoundary(new Date()).getTime()));
      sync();
    });
  }

  sync();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      bind();
      sync();
    });
    return;
  }
  bind();
  sync();
})();
