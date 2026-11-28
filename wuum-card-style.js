(() => {
  const style = document.createElement("style");

  style.textContent = `
    .wuum-photo-card p.card-text {
      color: #F7D2A3;
      font-family: "Avenir Next", sans-serif;
      font-weight: 700;
      transform: translateY(24px);
    }
  `;

  document.head.appendChild(style);
})();
