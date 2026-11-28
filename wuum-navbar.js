(() => {
  const styleId = "wuum-navbar-styles";
  const style = document.getElementById(styleId) || document.createElement("style");

  style.id = styleId;
  style.textContent = `
    /* Full-width gradient navigation bar */
    header > nav.navbar {
      --wuum-peach: #f3dabb;
      --wuum-burgundy: #6a291f;
      padding: 0 !important;
    }

    header > nav.navbar > .container {
      position: relative;
      width: 100%;
      max-width: none;
      min-height: 88px;
      margin: 0 !important;
      padding: 12px 24px;
      border-radius: 0 !important;
      background: linear-gradient(180deg, #a43e00, #6a291f) !important;
    }

    /* Larger logo */
    header > nav.navbar .navbar-brand {
      margin: 0 !important;
      padding: 0;
    }

    header > nav.navbar .navbar-brand img.navbar-brand-item {
      display: block;
      height: clamp(68px, 8vw, 100px) !important;
      width: auto !important;
      max-height: none !important;
      max-width: none !important;
    }

    /* About and Events */
    header > nav.navbar .navbar-collapse .nav-link {
      padding: 8px 14px;
      color: var(--wuum-peach) !important;
      font-size: 1.125rem;
      font-weight: 600;
    }

    header > nav.navbar .navbar-collapse .dropdown-menu {
      min-width: 160px;
      padding: 4px;
      background: var(--wuum-burgundy) !important;
    }

    header > nav.navbar .navbar-collapse .dropdown-item {
      padding: 7px 10px;
      color: var(--wuum-peach) !important;
      text-align: center;
      white-space: normal;
    }

    header > nav.navbar .navbar-collapse
    .dropdown-item:is(:hover, :focus-visible) {
      background: var(--wuum-peach) !important;
      color: var(--wuum-burgundy) !important;
    }

    /* Account dropdown */
    header > nav.navbar > .container > ul.nav.ms-auto .dropdown-menu {
      --bs-body-color: #000;
      --bs-emphasis-color: #000;
      --bs-dropdown-color: #000;
      --bs-dropdown-link-color: #000;
      width: 248px;
      min-width: 0;
      max-width: calc(100vw - 32px);
      padding: 6px;
      background: var(--wuum-burgundy) !important;
      color: #000 !important;
    }

    header > nav.navbar > .container > ul.nav.ms-auto .dropdown-menu * {
      color: #000 !important;
    }

    header > nav.navbar > .container > ul.nav.ms-auto .dropdown-item {
      padding: 8px 12px;
      text-align: left;
      white-space: normal;
    }

    header > nav.navbar > .container > ul.nav.ms-auto
    .dropdown-item:is(:hover, :focus-visible) {
      background: #e8c8a3 !important;
    }

    /* Peach initials badge */
    header nav.navbar img.avatar-img[src*="/getAvatar/1426192822"] {
      content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3dabb'/%3E%3Ctext x='50' y='51' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-size='38' font-weight='600' fill='%236a291f'%3ELL%3C/text%3E%3C/svg%3E");
    }

    /* Desktop: centered logo above the links, account at right */
    @media (min-width: 1200px) {
      header > nav.navbar > .container {
      min-height: 0 !important;
      grid-template-rows: max-content max-content;
      align-content: start;
      row-gap: 2px !important;
      padding-block: 12px 16px !important;
      background: linear-gradient(180deg, #a43e00, #6a291f) !important;
}

      header > nav.navbar > .container > .navbar-brand {
        grid-area: 1 / 2;
        justify-self: center;
      }

      header > nav.navbar > .container > .navbar-collapse {
        grid-area: 2 / 1 / 3 / 4;
        justify-content: center;
      }

      header > nav.navbar > .container > .navbar-collapse > .navbar-nav {
        gap: 20px;
        margin-inline: auto !important;
      }

      header > nav.navbar > .container > ul.nav.ms-auto {
        grid-area: 1 / 3;
        justify-self: end;
      }
    }

    /* Mobile: center the logo within the bar */
    @media (max-width: 1199.98px) {
      header > nav.navbar > .container > .navbar-brand {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
    @media (min-width: 1200px) {
  header > nav.navbar {
    height: auto !important;
    max-height: none !important;
  }

  header > nav.navbar > .container {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    grid-template-rows: max-content max-content;
    align-content: start;
    align-items: center;
    row-gap: 2px !important;
    width: 100% !important;
    max-width: none !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    padding-block: 12px 14px !important;
    background: linear-gradient(180deg, #a43e00, #6a291f) !important;
  }

  header > nav.navbar > .container > .navbar-brand {
    grid-area: 1 / 2 !important;
    position: static !important;
    transform: none !important;
    justify-self: center;
    margin: 0 !important;
  }

  header > nav.navbar > .container > .navbar-collapse {
    grid-area: 2 / 1 / 3 / 4 !important;
    position: relative !important;
    inset: auto !important;
    margin: 0 !important;
    justify-content: center;
  }

  header > nav.navbar > .container > .navbar-collapse > .navbar-nav {
    gap: 20px;
    margin-inline: auto !important;
  }

  header > nav.navbar > .container > .navbar-collapse .nav-link {
    padding-block: 4px !important;
  }

  header > nav.navbar > .container > ul.nav.ms-auto {
    grid-area: 1 / 3 !important;
    justify-self: end;
  }
}
      `;

  if (!style.isConnected) document.head.appendChild(style);
})();
