(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-carousel]").forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll("img"));
    const counter = gallery.querySelector(".gallery-count");
    const placeholder = gallery.querySelector(".gallery-placeholder");

    const availableSlides = () => slides.filter((slide) => !slide.hidden && slide.isConnected);

    const showSlide = (index) => {
      const available = availableSlides();
      if (!available.length) {
        if (placeholder) placeholder.hidden = false;
        if (counter) counter.hidden = true;
        return -1;
      }

      if (placeholder) placeholder.hidden = true;
      const safeIndex = ((index % available.length) + available.length) % available.length;
      available.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === safeIndex);
      });
      if (counter) {
        counter.hidden = available.length < 2;
        counter.textContent = (safeIndex + 1) + " / " + available.length;
      }
      return safeIndex;
    };

    slides.forEach((slide) => {
      slide.addEventListener("error", () => {
        const fallback = slide.dataset.fallbackSrc;
        if (fallback && !slide.dataset.fallbackTried) {
          slide.dataset.fallbackTried = "true";
          slide.src = fallback;
          return;
        }
        slide.hidden = true;
        slide.classList.remove("active");
        showSlide(0);
      });

      if (slide.complete && slide.naturalWidth === 0) {
        slide.dispatchEvent(new Event("error"));
      }
    });

    let current = showSlide(Math.max(0, slides.findIndex((slide) => slide.classList.contains("active"))));
    if (slides.length < 2 || reducedMotion) return;

    window.setInterval(() => {
      const available = availableSlides();
      if (available.length < 2) {
        showSlide(0);
        return;
      }
      current = showSlide(current + 1);
    }, 4000);
  });
})();
