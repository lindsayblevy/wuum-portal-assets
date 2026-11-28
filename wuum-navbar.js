(() => {
  const style = document.createElement("style");

  style.textContent = `
    header.header-transparent > nav.navbar {
      padding: 0 !important;
    }
    header.header-transparent > nav.navbar .nav-link {
  color: #F7D2A3 !important;
}
header.header-transparent > nav.navbar .dropdown-menu {
  --bs-dropdown-min-width: 0;
  width: 160px;
  min-width: 0;
  padding: 4px;
  background-color: #6A291F !important;
}

header.header-transparent > nav.navbar .dropdown-menu .dropdown-item {
  padding: 6px 10px;
  text-align: center;
  white-space: normal;
  color: #F7D2A3 !important;
}

header.header-transparent > nav.navbar .dropdown-menu .dropdown-item:hover,
header.header-transparent > nav.navbar .dropdown-menu .dropdown-item:focus-visible {
  background-color: #F7D2A3 !important;
  color: #6A291F !important;
}

header.header-transparent .navbar-brand img {
  display: block;
  height: 64px !important;
  max-height: none !important;
  width: auto !important;
  max-width: none !important;
}

    header.header-transparent > nav.navbar > .container {
      width: 100%;
      max-width: none;
      margin: 0 !important;
      padding: 8px 20px;
      border-radius: 0 !important;
      background-color: #732006 !important;
    }

    header.header-transparent .navbar-brand img {
      height: 48px !important;
      max-height: none !important;
      width: auto !important;
    }
  `;

  document.head.appendChild(style);
})();
