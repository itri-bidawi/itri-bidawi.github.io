document.addEventListener("DOMContentLoaded", () => {
  // 1. Carrousel horizontal façon Kowloon
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  if (track && prevBtn && nextBtn) {
    const getScrollStep = () => {
      const slide = track.querySelector(".carousel-slide");
      return slide ? slide.offsetWidth + 16 : 300;
    };

    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
    });
  }

  // 2. Animation séquentielle des lignes du tableau (Stagger façon TSH)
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

  // 3. Filtrage dynamique des tournois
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

  // 4. Compteur numérique animé TSH sur les statistiques (.k-stat-num)
  const statNumbers = document.querySelectorAll(".k-stat-num");
  statNumbers.forEach((el) => {
    const rawText = el.textContent.trim();
    if (/^\d+$/.test(rawText)) {
      const target = parseInt(rawText, 10);
      let current = 0;
      const stepTime = Math.max(Math.floor(600 / target), 45);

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
