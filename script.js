(function () {
  const inners = document.querySelectorAll(".book-feature__inner");
  if (!inners.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateFocusedInner() {
    if (prefersReduced) {
      inners.forEach((el) => el.classList.add("is-focused"));
      return;
    }

    const vh = window.innerHeight;
    const centerY = vh / 2;
    let best = null;
    let bestDist = Infinity;

    inners.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const elCenterY = rect.top + rect.height / 2;
      const dist = Math.abs(elCenterY - centerY);
      if (dist < bestDist) {
        bestDist = dist;
        best = el;
      }
    });

    if (best) {
      inners.forEach((el) => {
        el.classList.toggle("is-focused", el === best);
      });
    }
  }

  let ticking = false;
  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateFocusedInner();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  updateFocusedInner();
})();
