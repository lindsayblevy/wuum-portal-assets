(() => {
  const style = document.createElement("style");

  style.textContent = `
    header.header-transparent > nav.navbar {
      padding: 0 !important;
    }

    header.header-transparent > nav.navbar > .container {
      width: 100%;
      max-width: none;
      margin: 0 !important;
      padding: 8px 20px;
      border-radius: 0 !important;
      background-color: #6A291F !important;
    }

    header.header-transparent .navbar-brand img {
      height: 48px !important;
      max-height: none !important;
      width: auto !important;
    }
  `;

  document.head.appendChild(style);
})();
