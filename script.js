document.addEventListener("DOMContentLoaded", () => {
  // 1. Animation séquentielle des lignes du tableau (Stagger façon TSH)
  const rows = Array.from(document.querySelectorAll(".tsh-row"));
  const filterButtons = document.querySelectorAll(".tsh-btn");

  function animateRows(visibleRows) {
    visibleRows.forEach((row, index) => {
      row.classList.remove("tsh-visible");
      row.style.animationDelay = `${index * 90}ms`;
      void row.offsetWidth;
      row.classList.add("tsh-visible");
    });
  }

  animateRows(rows);

  // 2. Filtrage dynamique des tournois (Tous / 0 MAD / 10 MAD)
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      const matchingRows = [];

      rows.forEach((row) => {
        const type = row.getAttribute("data-type");
        if (filter === "all" || type === filter) {
          row.style.display = "";
          matchingRows.push(row);
        } else {
          row.style.display = "none";
          row.classList.remove("tsh-visible");
        }
      });

      animateRows(matchingRows);
    });
  });

  // 3. Apparition et rotation géométrique d'un pétale (45°) sur l'emblème principal
  const heroEmblem = document.querySelector(".hero-emblem");
  if (heroEmblem) {
    heroEmblem.style.transform = "rotate(-45deg) scale(0.92)";
    heroEmblem.style.opacity = "0";
    requestAnimationFrame(() => {
      heroEmblem.style.transition = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease";
      heroEmblem.style.transform = "rotate(0deg) scale(1)";
      heroEmblem.style.opacity = "1";
    });
  }
});
