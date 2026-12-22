/**
 * Aangan & Co. — Shared UI Components, Navigation, Property Cards & Notifications
 */
(function (global) {
  'use strict';

  var EstReal = (global.EstReal = global.EstReal || {});

  var ICONS = {
    logo: '<svg class="brand-logo__mark" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="2" y="2" width="24" height="24" stroke="currentColor" stroke-width="1.4"/><path d="M8 22V11L14 6L20 11V22" stroke="currentColor" stroke-width="1.4"/><path d="M12 22V16H16V22" stroke="currentColor" stroke-width="1.4"/></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    bed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7v11"/><path d="M21 11v7"/><path d="M3 14h18"/><path d="M7 11h10a2 2 0 0 1 2 2v1H3v-3a2 2 0 0 1 2-2h2z"/><circle cx="7.5" cy="9.5" r="1.5"/></svg>',
    bath: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/><path d="M7 19v2"/><path d="M17 19v2"/></svg>',
    area: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M9 4v16"/><path d="M4 12h16"/></svg>',
    arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98"/><path d="M15.41 6.51l-6.82 3.98"/></svg>',
    chevronLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    chevronRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rootPath() {
    if (document.body && document.body.dataset && document.body.dataset.root) {
      return document.body.dataset.root;
    }
    return /\/pages\//i.test(global.location.pathname) ? '..' : '.';
  }

  function homeUrl() {
    return rootPath() + '/index.html';
  }

  function pageUrl(filename) {
    return rootPath() + '/pages/' + filename;
  }

  function assetUrl(relPath) {
    var clean = String(relPath || '').replace(/^\.?\//, '');
    return rootPath() + '/' + clean;
  }

  function getToastContainer() {
    var container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message) {
    var container = getToastContainer();
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span>' + escapeHtml(message) + '</span>';
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 2800);
  }

  function getNavItems(activePage) {
    return [
      { id: 'home', label: 'Home', href: homeUrl(), active: activePage === 'home' },
      { id: 'properties', label: 'Properties', href: pageUrl('properties.html'), active: activePage === 'properties' },
      { id: 'add-property', label: 'Add Property', href: pageUrl('add-property.html'), active: activePage === 'add-property' },
      { id: 'about', label: 'About', href: pageUrl('about.html'), active: activePage === 'about' },
      { id: 'contact', label: 'Contact', href: pageUrl('contact.html'), active: activePage === 'contact' }
    ];
  }

  function renderHeader(activePage) {
    var host = document.getElementById('site-header');
    if (!host) return;

    var items = getNavItems(activePage);
    var favCount = EstReal.storage.getFavorites().length;
    var user = EstReal.storage.getCurrentUser();
    var loginLabel = user ? user.name.split(' ')[0] : 'Login';
    var loginClass = user ? 'nav-login-btn is-authenticated' : 'nav-login-btn';

    var navLinksHtml = items
      .map(function (item) {
        return (
          '<a class="nav-link' +
          (item.active ? ' is-active' : '') +
          '" href="' +
          item.href +
          '">' +
          escapeHtml(item.label) +
          '</a>'
        );
      })
      .join('');

    var mobileLinksHtml = items
      .map(function (item) {
        return (
          '<a class="mobile-drawer__link' +
          (item.active ? ' is-active' : '') +
          '" href="' +
          item.href +
          '">' +
          '<span>' +
          escapeHtml(item.label) +
          '</span>' +
          ICONS.arrowRight +
          '</a>'
        );
      })
      .join('');

    host.className = 'site-header';
    host.innerHTML =
      '<div class="container nav-bar">' +
      '  <a class="brand-logo" href="' +
      homeUrl() +
      '" aria-label="Aangan and Co. Home">' +
      ICONS.logo +
      '    <span class="brand-logo__text">' +
      '      <span class="brand-logo__name">Aangan &amp; Co.</span>' +
      '      <span class="brand-logo__sub">Architectural Realty</span>' +
      '    </span>' +
      '  </a>' +
      '  <nav class="nav-links" aria-label="Primary navigation">' +
      navLinksHtml +
      '  </nav>' +
      '  <div class="nav-actions">' +
      '    <a class="nav-saved-link" href="' +
      pageUrl('properties.html') +
      '?saved=1" aria-label="Saved properties">' +
      ICONS.heart +
      '      <span>Saved</span>' +
      '      <span class="nav-saved-count' +
      (favCount > 0 ? ' has-items' : '') +
      '" data-nav-saved-count>' +
      favCount +
      '</span>' +
      '    </a>' +
      '    <a class="' +
      loginClass +
      (activePage === 'login' ? ' is-active' : '') +
      '" href="' +
      pageUrl('login.html') +
      '" data-nav-auth-link>' +
      ICONS.user +
      '      <span data-nav-auth-label>' +
      escapeHtml(loginLabel) +
      '</span>' +
      '    </a>' +
      '  </div>' +
      '  <button class="nav-toggle" type="button" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">' +
      ICONS.menu +
      '  </button>' +
      '</div>';

    // Render mobile drawer outside sticky header for crisp overlay stacking
    var existingBackdrop = document.getElementById('mobile-backdrop');
    var existingDrawer = document.getElementById('mobile-drawer');
    if (existingBackdrop) existingBackdrop.remove();
    if (existingDrawer) existingDrawer.remove();

    var backdrop = document.createElement('div');
    backdrop.id = 'mobile-backdrop';
    backdrop.className = 'mobile-backdrop';

    var drawer = document.createElement('aside');
    drawer.id = 'mobile-drawer';
    drawer.className = 'mobile-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div>' +
      '  <div class="mobile-drawer__head">' +
      '    <a class="brand-logo" href="' +
      homeUrl() +
      '">' +
      ICONS.logo +
      '      <span class="brand-logo__text">' +
      '        <span class="brand-logo__name">Aangan &amp; Co.</span>' +
      '      </span>' +
      '    </a>' +
      '    <button class="mobile-drawer__close" type="button" id="mobile-menu-close" aria-label="Close navigation menu">' +
      ICONS.close +
      '    </button>' +
      '  </div>' +
      '  <nav class="mobile-drawer__nav">' +
      mobileLinksHtml +
      '    <a class="mobile-drawer__link' +
      (activePage === 'login' ? ' is-active' : '') +
      '" href="' +
      pageUrl('login.html') +
      '">' +
      '      <span data-mobile-auth-label>' +
      (user ? 'Account (' + escapeHtml(user.name.split(' ')[0]) + ')' : 'Login / Register') +
      '</span>' +
      ICONS.arrowRight +
      '    </a>' +
      '  </nav>' +
      '</div>' +
      '<div class="mobile-drawer__foot">' +
      '  <a class="btn btn--outline btn--full" href="' +
      pageUrl('properties.html') +
      '?saved=1">' +
      ICONS.heart +
      '    <span>Saved Residences (<span data-nav-saved-count>' +
      favCount +
      '</span>)</span>' +
      '  </a>' +
      '  <a class="btn btn--primary btn--full" href="' +
      pageUrl('contact.html') +
      '">Schedule a Site Visit</a>' +
      '</div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    setupNavIndicator(host.querySelector('.nav-links'));
    setupMobileMenu(host, backdrop, drawer);
    setupStickyScroll(host);
  }

  function setupNavIndicator(nav) {
    var active = nav.querySelector('.is-active');
    var links = nav.querySelectorAll('.nav-link');
    var hovered = null;
    if (active) active.setAttribute('aria-current', 'page');

    function update() {
      var target = hovered || nav.querySelector('.nav-link:focus-visible') || active;
      nav.classList.toggle('has-indicator', Boolean(target));
      if (!target) return;
      var bounds = nav.getBoundingClientRect();
      if (!bounds.width) return;
      var rect = target.getBoundingClientRect();
      nav.style.setProperty('--indicator-x', (rect.left - bounds.left) + 'px');
      nav.style.setProperty('--indicator-scale', rect.width / bounds.width);
    }

    links.forEach(function (link) {
      link.addEventListener('pointerenter', function () {
        hovered = link;
        update();
      });
    });
    function reset() {
      hovered = null;
      update();
    }
    nav.addEventListener('pointerleave', reset);
    nav.addEventListener('focusin', function (event) {
      if (event.target.matches(':focus-visible')) reset();
    });
    nav.addEventListener('focusout', function () {
      requestAnimationFrame(update);
    });
    global.addEventListener('pageshow', reset);
    if (global.ResizeObserver) {
      var observer = new ResizeObserver(update);
      links.forEach(function (link) { observer.observe(link); });
    } else {
      global.addEventListener('resize', update);
    }
    update();
  }

  function setupMobileMenu(header, backdrop, drawer) {
    var openBtn = document.getElementById('mobile-menu-open');
    var closeBtn = document.getElementById('mobile-menu-close');
    if (!openBtn || !closeBtn) return;

    function openMenu() {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeMenu() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeMenu();
      }
    });

    global.addEventListener('resize', function () {
      if (openBtn.getClientRects().length === 0 && drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });

    global.addEventListener('pageshow', function () {
      if (drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  function setupStickyScroll(header) {
    function onScroll() {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function syncHeaderState() {
    var count = EstReal.storage.getFavorites().length;
    var badges = document.querySelectorAll('[data-nav-saved-count]');
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = String(count);
      if (count > 0) {
        badges[i].classList.add('has-items');
      } else {
        badges[i].classList.remove('has-items');
      }
    }

    var user = EstReal.storage.getCurrentUser();
    var authLabel = document.querySelector('[data-nav-auth-label]');
    var authLink = document.querySelector('[data-nav-auth-link]');
    var mobileAuth = document.querySelector('[data-mobile-auth-label]');

    if (authLabel && authLink) {
      if (user) {
        authLabel.textContent = user.name.split(' ')[0];
        authLink.classList.add('is-authenticated');
      } else {
        authLabel.textContent = 'Login';
        authLink.classList.remove('is-authenticated');
      }
    }
    if (mobileAuth) {
      mobileAuth.textContent = user ? 'Account (' + user.name.split(' ')[0] + ')' : 'Login / Register';
    }
  }

  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;

    var propsPage = pageUrl('properties.html');
    var aboutPage = pageUrl('about.html');
    var contactPage = pageUrl('contact.html');
    var loginPage = pageUrl('login.html');
    var marketsHtml = EstReal.data.markets
      .map(function (m) {
        return (
          '<li><a href="' +
          propsPage +
          '?location=' +
          encodeURIComponent(m.city) +
          '">' +
          escapeHtml(m.city) +
          '</a></li>'
        );
      })
      .join('');

    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container">' +
      '  <div class="footer-grid">' +
      '    <div>' +
      '      <a class="brand-logo" href="' +
      homeUrl() +
      '">' +
      ICONS.logo +
      '        <span class="brand-logo__text">' +
      '          <span class="brand-logo__name" style="color:var(--ink-on-dark);">Aangan &amp; Co.</span>' +
      '          <span class="brand-logo__sub" style="color:var(--ink-on-dark-muted);">Architectural Realty</span>' +
      '        </span>' +
      '      </a>' +
      '      <p class="footer-brand__desc">An independent residential advisory representing bungalows, coastal villas, and city residences across India.</p>' +
      '      <form class="footer-newsletter" id="footer-newsletter-form" novalidate>' +
      '        <label class="sr-only" for="footer-newsletter-email">Email for listing updates</label>' +
      '        <input class="input" type="email" id="footer-newsletter-email" placeholder="Enter email for listing alerts" required>' +
      '        <button class="btn btn--light btn--sm" type="submit">Join</button>' +
      '      </form>' +
      '    </div>' +
      '    <div>' +
      '      <h3 class="footer-col__title">Residences</h3>' +
      '      <ul class="footer-col__links">' +
      '        <li><a href="' +
      propsPage +
      '">All Properties</a></li>' +
      '        <li><a href="' +
      propsPage +
      '?type=Bungalow">Independent Bungalows</a></li>' +
      '        <li><a href="' +
      propsPage +
      '?type=Villa">Coastal &amp; Pool Villas</a></li>' +
      '        <li><a href="' +
      propsPage +
      '?type=Apartment">City Apartments</a></li>' +
      '        <li><a href="' +
      propsPage +
      '?type=Penthouse">Sky Penthouses</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <h3 class="footer-col__title">Markets</h3>' +
      '      <ul class="footer-col__links">' +
      marketsHtml +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <h3 class="footer-col__title">Advisory</h3>' +
      '      <ul class="footer-col__links">' +
      '        <li><a href="' +
      aboutPage +
      '">About Us</a></li>' +
      '        <li><a href="' +
      contactPage +
      '">Contact &amp; Studios</a></li>' +
      '        <li><a href="' +
      contactPage +
      '?intent=Valuation">Request a Valuation</a></li>' +
      '        <li><a href="' +
      propsPage +
      '?saved=1">Saved Shortlist</a></li>' +
      '        <li><a href="' +
      loginPage +
      '">Client Account</a></li>' +
      '      </ul>' +
      '    </div>' +
      '  </div>' +
      '  <div class="footer-bottom">' +
      '    <p>&copy; 2026 Aangan &amp; Co. Architectural Realty Pvt. Ltd. · MahaRERA Reg. No. A51900042817 · Registered Residential Advisory.</p>' +
      '    <p>Mumbai · New Delhi · Bengaluru · Goa · Alibaug · Hyderabad</p>' +
      '  </div>' +
      '</div>';

    var form = document.getElementById('footer-newsletter-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('footer-newsletter-email');
        var val = (input.value || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          showToast('Please enter a valid email address.');
          input.focus();
          return;
        }
        EstReal.storage.subscribeNewsletter(val);
        input.value = '';
        showToast('Subscribed to Aangan & Co. listing updates.');
      });
    }
  }

  function updatePropertyGrid(grid, properties) {
    var cards = new Map();
    Array.from(grid.children).forEach(function (card) {
      cards.set(card.dataset.propertyId, card);
    });

    properties.forEach(function (property, index) {
      var id = String(property.id);
      var card = cards.get(id);
      var current = grid.children[index];
      if (!card) {
        if (current) current.insertAdjacentHTML('beforebegin', renderPropertyCard(property));
        else grid.insertAdjacentHTML('beforeend', renderPropertyCard(property));
      } else {
        if (current !== card) grid.insertBefore(card, current);
        cards.delete(id);
      }
    });
    cards.forEach(function (card) { card.remove(); });
  }

  function renderPropertyCard(property) {
    var saved = EstReal.storage.isFavorite(property.id);
    var badgeClass =
      property.status === 'Private Offering' ? 'status-badge status-badge--dark' : 'status-badge';
    var detailUrl = pageUrl('property.html') + '?id=' + encodeURIComponent(property.id);

    return (
      '<article class="property-card" data-property-id="' +
      escapeHtml(property.id) +
      '">' +
      '  <div class="property-card__media">' +
      '    <a href="' +
      detailUrl +
      '" aria-label="View ' +
      escapeHtml(property.title) +
      '">' +
      '      <img class="property-card__img" src="' +
      escapeHtml(assetUrl(property.coverImage)) +
      '" alt="' +
      escapeHtml(property.title + ' — ' + property.neighborhood + ', ' + property.city) +
      '" loading="lazy">' +
      '    </a>' +
      '    <div class="property-card__badges">' +
      '      <span class="' +
      badgeClass +
      '">' +
      escapeHtml(property.status) +
      '</span>' +
      '    </div>' +
      '    <button class="fav-btn' +
      (saved ? ' is-saved' : '') +
      '" type="button" data-fav-toggle="' +
      escapeHtml(property.id) +
      '" aria-pressed="' +
      (saved ? 'true' : 'false') +
      '" aria-label="' +
      (saved ? 'Remove from saved properties' : 'Save property to shortlist') +
      '">' +
      ICONS.heart +
      '    </button>' +
      '  </div>' +
      '  <div class="property-card__body">' +
      '    <div class="property-card__top">' +
      '      <span class="property-card__location">' +
      escapeHtml(property.neighborhood + ' · ' + property.city) +
      '</span>' +
      '      <span class="property-card__price tabular">' +
      escapeHtml(EstReal.data.formatPriceShort(property.price)) +
      '</span>' +
      '    </div>' +
      '    <h3 class="property-card__title">' +
      '      <a href="' +
      detailUrl +
      '">' +
      escapeHtml(property.title) +
      '</a>' +
      '    </h3>' +
      '    <p class="property-card__address">' +
      escapeHtml(property.address + ', ' + property.city + ', ' + property.state) +
      '</p>' +
      '    <div class="property-card__specs">' +
      '      <div class="property-card__spec-group tabular">' +
      '        <span class="spec-chip" title="Bedrooms">' +
      ICONS.bed +
      '          <span>' +
      property.bedrooms +
      ' bd</span>' +
      '        </span>' +
      '        <span class="spec-chip" title="Bathrooms">' +
      ICONS.bath +
      '          <span>' +
      property.bathrooms +
      ' ba</span>' +
      '        </span>' +
      '        <span class="spec-chip" title="Interior area">' +
      ICONS.area +
      '          <span>' +
      escapeHtml(EstReal.data.formatArea(property.areaSqFt)) +
      '</span>' +
      '        </span>' +
      '      </div>' +
      '      <span class="property-card__type">' +
      escapeHtml(property.type) +
      '</span>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function populateSelectOptions(selectEl, items, defaultLabel) {
    if (!selectEl) return;
    var html = '<option value="all">' + escapeHtml(defaultLabel) + '</option>';
    for (var i = 0; i < items.length; i++) {
      html += '<option value="' + escapeHtml(items[i]) + '">' + escapeHtml(items[i]) + '</option>';
    }
    selectEl.innerHTML = html;
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-fav-toggle]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();

      var propId = btn.getAttribute('data-fav-toggle');
      var saved = EstReal.storage.toggleFavorite(propId);
      var allMatching = document.querySelectorAll('[data-fav-toggle="' + propId + '"]');
      for (var i = 0; i < allMatching.length; i++) {
        allMatching[i].classList.toggle('is-saved', saved);
        allMatching[i].setAttribute('aria-pressed', saved ? 'true' : 'false');
        allMatching[i].setAttribute(
          'aria-label',
          saved ? 'Remove from saved properties' : 'Save property to shortlist'
        );
        var labelEl = allMatching[i].querySelector('[data-fav-label]');
        if (labelEl) {
          labelEl.textContent = saved ? 'Saved' : 'Save';
        }
      }

      var prop = EstReal.data.getPropertyById(propId);
      var name = prop ? prop.title : 'Residence';
      showToast(saved ? 'Saved "' + name + '" to your shortlist.' : 'Removed "' + name + '" from shortlist.');
    });

    global.addEventListener('estreal:favorites-changed', syncHeaderState);
    global.addEventListener('estreal:auth-changed', syncHeaderState);
  }

  bindGlobalEvents();

  EstReal.ui = {
    ICONS: ICONS,
    escapeHtml: escapeHtml,
    homeUrl: homeUrl,
    pageUrl: pageUrl,
    assetUrl: assetUrl,
    showToast: showToast,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    syncHeaderState: syncHeaderState,
    renderPropertyCard: renderPropertyCard,
    updatePropertyGrid: updatePropertyGrid,
    populateSelectOptions: populateSelectOptions
  };
})(window);
