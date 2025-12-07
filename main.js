// Когда DOM готов
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");

  // сначала делаем их "спрятанными" плавно
  reveals.forEach((el) => el.classList.add("hidden"));

  const handleReveal = () => {
    const trigger = window.innerHeight * 0.85;

    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.classList.remove("hidden");
      }
    });
  };

  window.addEventListener("scroll", handleReveal);
  handleReveal();

  // Параллакс-свечение
  const glow = document.querySelector(".glow");
  if (glow) {
    document.addEventListener("mousemove", (e) => {
      const x = e.clientX / 14;
      const y = e.clientY / 14;
      glow.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
});
