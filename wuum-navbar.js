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
/* Account menu on the far right */
header > nav.navbar > .container > ul.nav.ms-auto .dropdown-menu {
  width: max-content;
  min-width: min(220px, calc(100vw - 32px));
  max-width: calc(100vw - 32px);
  padding: 6px;
}

header > nav.navbar > .container > ul.nav.ms-auto .dropdown-item {
  padding: 8px 12px;
  text-align: left;
  white-space: normal;
}

/* Initials badge */
header > nav.navbar > .container > ul.nav.ms-auto
img.avatar-img[src*="/getAvatar/1426192822"] {
  filter: sepia(1) saturate(1.7) hue-rotate(345deg);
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

     `;

  document.head.appendChild(style);
})();
