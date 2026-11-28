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
  width: 248px;
  min-width: 0;
  max-width: calc(100vw - 32px);
  padding: 6px;
}

header > nav.navbar > .container > ul.nav.ms-auto .dropdown-item {
  padding: 8px 12px;
  text-align: left;
  white-space: normal;
}

header > nav.navbar > .container > ul.nav.ms-auto .dropdown-menu,
header > nav.navbar > .container > ul.nav.ms-auto .dropdown-menu
  :is(a, button, span, div, p, small, strong, h1, h2, h3, h4, h5, h6) {
  color: #000 !important;
}

header > nav.navbar > .container > ul.nav.ms-auto
.dropdown-menu a.dropdown-item:not(:hover):not(:focus-visible) {
  color: #000 !important;
}

/* Initials badge */
header nav.navbar img.avatar-img[src*="/getAvatar/1426192822"] {
  content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3dabb'/%3E%3Ctext x='50' y='51' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-size='38' font-weight='600' fill='%236A291F'%3ELL%3C/text%3E%3C/svg%3E");
}

header.header-transparent .navbar-brand img {
  display: block;
  height: 64px !important;
  max-height: none !important;
  width: auto !important;
  max-width: none !important;
}

header > nav.navbar .navbar-brand {
  margin-inline-start: 12px !important;
}

    header.header-transparent > nav.navbar > .container {
      width: 100%;
      max-width: none;
      margin: 0 !important;
      padding: 8px 20px;
      border-radius: 0 !important;
      background-color: rgb(106 41 31 / 85%) !important;
    }

     `;

  document.head.appendChild(style);
})();
