(() => {
  const nav = document.querySelector("nav");
  if (!nav) return;

  const scrollKey = "nav-scroll-left";
  const currentPage =
    location.pathname === "/" || location.pathname.endsWith("/index.html")
      ? "index.html"
      : location.pathname.split("/").pop();

  nav.querySelectorAll("a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  const keepLinkVisible = (link) => {
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const leftOffset = linkRect.left - navRect.left;
    const rightOffset = linkRect.right - navRect.right;
    let target = nav.scrollLeft;
    let moved = false;
    let direction = null;

    if (leftOffset < 0 || rightOffset > 0) {
      direction = leftOffset < 0 ? "left" : "right";
      target =
        nav.scrollLeft +
        (leftOffset < 0 ? leftOffset : rightOffset);
      moved = true;

      const links = [...nav.querySelectorAll("a")];
      const index = links.indexOf(link);
      const peekWidth = 32;
      const scrollDelta = target - nav.scrollLeft;

      if (direction === "right") {
        for (let i = index + 1; i < links.length; i += 1) {
          const rect = links[i].getBoundingClientRect();
          const leftAfterPrimary = rect.left - scrollDelta;
          const rightAfterPrimary = rect.right - scrollDelta;

          if (
            rightAfterPrimary > navRect.right &&
            leftAfterPrimary > navRect.right - peekWidth
          ) {
            target += leftAfterPrimary - (navRect.right - peekWidth);
            break;
          }
        }
      } else {
        for (let i = index - 1; i >= 0; i -= 1) {
          const rect = links[i].getBoundingClientRect();
          const leftAfterPrimary = rect.left - scrollDelta;
          const rightAfterPrimary = rect.right - scrollDelta;

          if (
            leftAfterPrimary < navRect.left &&
            rightAfterPrimary < navRect.left + peekWidth
          ) {
            target += rightAfterPrimary - (navRect.left + peekWidth);
            break;
          }
        }
      }

      nav.scrollTo({
        left: Math.max(0, target),
        behavior: "smooth",
      });
    }

    return { target, moved };
  };

  const savedScroll = sessionStorage.getItem(scrollKey);
  if (savedScroll !== null) {
    nav.scrollLeft = Number(savedScroll);
  } else {
    const currentLink = nav.querySelector(`a[href="${location.pathname.split("/").pop() || "index.html"}"]`);
    if (currentLink) {
      requestAnimationFrame(() => keepLinkVisible(currentLink));
    }
  }

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    event.preventDefault();
    nav.querySelectorAll("a").forEach((item) => {
      item.removeAttribute("aria-current");
    });
    link.setAttribute("aria-current", "page");

    const { target, moved } = keepLinkVisible(link);
    sessionStorage.setItem(scrollKey, String(Math.max(0, target)));

    window.setTimeout(() => {
      const separator = link.href.includes("?") ? "&" : "?";
      location.href = `${link.href}${separator}nav=${Date.now()}`;
    }, moved ? 420 : 0);
  });
})();
