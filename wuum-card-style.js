(() => {
  const style = document.createElement("style");

  style.textContent = `
    .wuum-cover-title,
    .wuum-cover-title :is(h1, h2, h3, h4, h5, h6, p) {
      color: #F7D2A3;
      font-family: "Avenir Next", Arial, sans-serif;
      font-weight: 900 !important;
      font-size: clamp(2.5rem, 7vw, 6rem);
      line-height: 1;
      text-align: center;
    }

    .wuum-cover-title {
      transform: translateY(30px);
    }
  `;

  document.head.appendChild(style);
})();
