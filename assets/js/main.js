const toggle = document.querySelector("#menu"),
  links = document.querySelector("#links");
function setMenu(open) {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector("i").className = open
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}
toggle.addEventListener("click", () =>
  setMenu(!links.classList.contains("open")),
);
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector("nav").addEventListener("focusout", (event) => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
    setMenu(false);
});
matchMedia("(min-width:768px)").addEventListener("change", () =>
  setMenu(false),
);

// Respect the device theme until the visitor chooses a preference.
(function ($) {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preferred;
  try {
    preferred = localStorage.getItem("rohit-theme");
  } catch {}
  function renderTheme() {
    const dark = preferred ? preferred === "dark" : system.matches;
    $("html").attr("data-theme", dark ? "dark" : "light");
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    $("#theme")
      .attr({ "aria-label": label, title: label })
      .find("i")
      .attr("class", dark ? "fa-solid fa-sun" : "fa-solid fa-moon");
  }
  $("#theme").on("click", function () {
    preferred = $("html").attr("data-theme") === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("rohit-theme", preferred);
    } catch {}
    renderTheme();
  });
  system.addEventListener("change", renderTheme);
  renderTheme();
})(jQuery);
