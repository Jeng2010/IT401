document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling
  const entries = document.querySelectorAll(".diary-entry");

  // Image interactions
  document.querySelectorAll(".image-item").forEach((item) => {
    item.addEventListener("click", function () {
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });

  // Document card handlers
  document.querySelectorAll(".document-card").forEach((card) => {
    card.addEventListener("click", function () {
      alert("Document preview coming soon!");
    });
  });

  // Entry animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  entries.forEach((entry) => {
    entry.style.opacity = "0";
    entry.style.transform = "translateY(20px)";
    entry.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(entry);
  });
});
