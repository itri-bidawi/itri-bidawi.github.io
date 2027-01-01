document.addEventListener("DOMContentLoaded", () => {
  // 1. Animation séquentielle des lignes du tableau (Stagger façon Top 8 / Bracket TSH)
  const rows = Array.from(document.querySelectorAll(".tsh-row"));
  const filterButtons = document.querySelectorAll(".tsh-btn");

  function animateRows(visibleRows) {
    visibleRows.forEach((row, index) => {
      row.classList.remove("tsh-visible");
      row.style.animationDelay = `${index * 90}ms`;
      void row.offsetWidth; // Force le recalcul CSS pour relancer l'animation TSH
      row.classList.add("tsh-visible");
    });
  }

  animateRows(rows);

  // 2. Filtrage dynamique des tournois (All / 0 MAD / 10 MAD) avec re-déclenchement TSH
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

  // 3. Apparition et rotation géométrique d'un pétale (45°) sur l'emblème principal façon BP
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

  // 4. Compteur animé sur les chiffres clés (style KOWLOON / Scoreboard TSH)
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((el) => {
    const rawText = el.textContent.trim();
    if (/^\d+$/.test(rawText)) {
      const target = parseInt(rawText, 10);
      let current = 0;
      const duration = 600;
      const stepTime = Math.max(Math.floor(duration / target), 40);

      el.textContent = "0";
      const timer = setInterval(() => {
        current += 1;
        el.textContent = current;
        if (current >= target) {
          clearInterval(timer);
        }
      }, stepTime);
    }
  });
});
