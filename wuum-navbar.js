(() => {
  const styleId = "wuum-navbar-styles";
  const style = document.getElementById(styleId) || document.createElement("style");

  style.id = styleId;
  style.textContent = `
    header > nav.navbar {
      --wuum-peach: #f3dabb;
      --wuum-burgundy: #6a291f;
      padding: 0 !important;
    }

    header > nav.navbar > .container {
      position: relative;
      width: 100% !important;
      max-width: none !important;
      min-height: 88px;
      margin: 0 !important;
      padding: 12px 24px;
      border-radius: 0 !important;
      background: linear-gradient(180deg, #a43e00, #6a291f) !important;
    }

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

    /* Black initials badge with peach lettering */
    header nav.navbar button#profileDropdown:has(> .wuum-initials-label) {
      position: relative !important;
      background: #000 !important;
    }

    header nav.navbar button#profileDropdown:has(> .wuum-initials-label)
    img.avatar-img[src*="/getAvatar/1426192822"] {
      opacity: 0 !important;
    }

    header nav.navbar button#profileDropdown > .wuum-initials-label {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: grid;
      place-items: center;
      border-radius: inherit;
      background: #000;
      color: #f3dabb !important;
      font: 600 16px/1 Arial, sans-serif;
      pointer-events: none;
    }

    @media (min-width: 1200px) {
      header > nav.navbar {
        height: auto !important;
        max-height: none !important;
      }

      header > nav.navbar > .container {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        grid-template-rows: auto auto;
        align-items: center;
        align-content: start;
        gap: 0 !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        padding: 10px 24px 12px !important;
      }

      header > nav.navbar > .container > .navbar-brand {
        grid-area: 1 / 2 !important;
        justify-self: center;
        position: static !important;
        transform: none !important;
      }

      header > nav.navbar > .container > .navbar-collapse {
        grid-area: 2 / 1 / 3 / 4 !important;
        display: flex !important;
        justify-content: center;
        position: relative !important;
        inset: auto !important;
        height: auto !important;
        margin: 0 !important;
      }

      header > nav.navbar > .container > .navbar-collapse .navbar-nav {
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

    @media (max-width: 1199.98px) {
      header > nav.navbar > .container > .navbar-brand {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
  `;

  if (!style.isConnected) document.head.appendChild(style);

  function updateInitialsBadge() {
    const avatars = document.querySelectorAll(
      'header nav.navbar button#profileDropdown img.avatar-img[src*="/getAvatar/1426192822"]'
    );

    for (const avatar of avatars) {
      const button = avatar.closest("button");
      if (button.querySelector(":scope > .wuum-initials-label")) continue;

      const label = document.createElement("span");
      label.className = "wuum-initials-label";
      label.textContent = "LL";
      label.setAttribute("aria-hidden", "true");
      button.appendChild(label);
    }
    }

  updateInitialsBadge();
    style.textContent += `
    @media (max-width: 575.98px) {
      header.header-transparent:has(> nav.navbar) {
        position: relative !important;
        inset: auto !important;
        margin-bottom: 0 !important;
      }

      header > nav.navbar {
        position: relative !important;
        inset: auto !important;
      }

      header > nav.navbar > .container {
        height: 60px !important;
        min-height: 60px !important;
        padding: 6px 14px !important;
      }

      header > nav.navbar .navbar-brand img.navbar-brand-item {
        height: 42px !important;
      }

      header > nav.navbar button#profileDropdown.avatar {
        width: 32px !important;
        height: 32px !important;
      }

      header > nav.navbar button#profileDropdown > .wuum-initials-label {
        font-size: 13px !important;
      }
    }
  `;

  style.textContent += `
    #t-wrapper main.flex-grow-1.mobile-padding {
      background-color: #6a291f !important;
    }
  `;

  if (!style.dataset.badgeObserver) {
    const observer = new MutationObserver(updateInitialsBadge);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
    style.dataset.badgeObserver = "active";
  }
})();
