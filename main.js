(function () {
  var key = "inkportrait-theme";
  var button = document.getElementById("theme");

  function saved() {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function store(value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      return;
    }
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
    if (!button) {
      return;
    }
    button.textContent = dark ? "午前" : "月見";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  var theme = saved();
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  apply(theme);

  if (!button) {
    return;
  }
  button.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store(next);
    apply(next);
  });
})();
