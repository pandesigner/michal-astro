(() => {
  const nav = document.querySelector("nav");
  if (!nav) return;

  const indicator = document.createElement("span");
  indicator.className = "nav-active-indicator";
  nav.append(indicator);

  const activeLink =
    nav.querySelector('[aria-current="page"]') ||
    nav.querySelector(".nav-active");

  const positionIndicator = (link, animate = false) => {
    if (!link) return;

    const linkRect = link.getBoundingClientRect();

    indicator.style.transition = animate ? "" : "none";
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.height = `${linkRect.height}px`;
    indicator.style.left = `${link.offsetLeft}px`;
    indicator.style.top = `${link.offsetTop}px`;

    if (!animate) {
      indicator.getBoundingClientRect();
      indicator.style.transition = "";
    }
  };

  positionIndicator(activeLink);

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    event.preventDefault();

    nav.querySelectorAll("a").forEach((item) => {
      item.removeAttribute("aria-current");
      item.classList.remove("nav-active");
    });
    link.setAttribute("aria-current", "page");
    link.classList.add("nav-active");

    positionIndicator(link, !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    window.setTimeout(() => {
      location.href = link.href;
    }, 420);
  });

  window.addEventListener("resize", () => positionIndicator(
    nav.querySelector('[aria-current="page"]') ||
    nav.querySelector(".nav-active")
  ));
})();
