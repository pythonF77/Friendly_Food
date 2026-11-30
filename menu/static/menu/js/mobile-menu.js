(() => {
  const nav = document.querySelector(".nav");
  const button = nav && nav.querySelector(".mobile-menu");
  const links = nav && nav.querySelector(".navlinks");
  if (!button || !links) return;

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Menyuni yopish" : "Menyuni ochish");
    button.querySelector("span").textContent = open ? "×" : "☰";
    links.classList.toggle("is-open", open);
  };

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) setOpen(false);
  });
})();
