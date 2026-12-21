/**
 * Aangan & Co. — Home Page Controller
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    // Support central entry routing via index.html?page=properties|property|about|contact|login
    var entryParams = new URLSearchParams(global.location.search);
    var routePage = entryParams.get('page');
    var validPages = ['properties', 'property', 'add-property', 'about', 'contact', 'login'];
    if (routePage && validPages.indexOf(routePage) !== -1) {
      entryParams.delete('page');
      var forwardQs = entryParams.toString();
      global.location.replace(EstReal.ui.pageUrl(routePage + '.html') + (forwardQs ? '?' + forwardQs : ''));
      return;
    }

    EstReal.ui.renderHeader('home');
    EstReal.ui.renderFooter();

    var locationSelect = document.getElementById('hero-location');
    var typeSelect = document.getElementById('hero-type');
    var priceSelect = document.getElementById('hero-price');
    var searchForm = document.getElementById('hero-search-form');
    var gridEl = document.getElementById('home-featured-grid');
    var tabsEl = document.getElementById('home-collection-tabs');
    var marketsEl = document.getElementById('home-markets-grid');

    EstReal.ui.populateSelectOptions(locationSelect, EstReal.data.getLocations(), 'All Locations');
    EstReal.ui.populateSelectOptions(typeSelect, EstReal.data.getTypes(), 'All Property Types');

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var params = new URLSearchParams();
        if (locationSelect.value && locationSelect.value !== 'all') {
          params.set('location', locationSelect.value);
        }
        if (typeSelect.value && typeSelect.value !== 'all') {
          params.set('type', typeSelect.value);
        }
        if (priceSelect.value && priceSelect.value !== 'all') {
          params.set('price', priceSelect.value);
        }
        var qs = params.toString();
        global.location.href = EstReal.ui.pageUrl('properties.html') + (qs ? '?' + qs : '');
      });
    }

    function renderCollection(collectionKey) {
      if (!gridEl) return;
      var allProps = EstReal.data.getAllProperties();
      var items = allProps.filter(function (prop) {
        if (collectionKey === 'featured') return prop.featured;
        return prop.collection === collectionKey;
      });
      if (items.length === 0) {
        items = allProps.slice(0, 6);
      }
      EstReal.ui.updatePropertyGrid(gridEl, items.slice(0, 6));
    }

    if (tabsEl) {
      tabsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-collection]');
        if (!btn) return;
        var active = tabsEl.querySelector('.filter-tab.is-active');
        if (active === btn) return;
        if (active) {
          active.classList.remove('is-active');
          active.setAttribute('aria-selected', 'false');
        }
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderCollection(btn.getAttribute('data-collection'));
      });
    }

    if (marketsEl) {
      marketsEl.innerHTML = EstReal.data.markets
        .map(function (m) {
          var count = EstReal.data.getAllProperties().filter(function (p) {
            return p.city === m.city;
          }).length;
          return (
            '<a class="market-card" href="' +
            EstReal.ui.pageUrl('properties.html') +
            '?location=' +
            encodeURIComponent(m.city) +
            '">' +
            '  <div>' +
            '    <div class="market-card__count">' +
            EstReal.ui.escapeHtml(m.countLabel) +
            '</div>' +
            '    <h3 class="market-card__name">' +
            EstReal.ui.escapeHtml(m.city) +
            '</h3>' +
            '    <p class="market-card__desc">' +
            EstReal.ui.escapeHtml(m.description) +
            '</p>' +
            '  </div>' +
            '  <span class="link-arrow">' +
            '    <span>' +
            count +
            ' ' +
            (count === 1 ? 'Residence' : 'Residences') +
            '</span>' +
            EstReal.ui.ICONS.arrowRight +
            '  </span>' +
            '</a>'
          );
        })
        .join('');
    }

    // Dynamic portfolio stats
    var allProps = EstReal.data.getAllProperties();
    var totalEl = document.getElementById('stat-total-listings');
    var marketsCountEl = document.getElementById('stat-total-markets');
    var medianEl = document.getElementById('stat-median-price');
    var officesCountEl = document.getElementById('stat-total-offices');
    if (totalEl) totalEl.textContent = String(allProps.length);
    if (marketsCountEl) marketsCountEl.textContent = String(EstReal.data.markets.length);
    if (officesCountEl) officesCountEl.textContent = String(EstReal.data.offices.length);
    if (medianEl) {
      var sorted = allProps
        .map(function (p) {
          return p.price;
        })
        .sort(function (a, b) {
          return a - b;
        });
      var mid = Math.floor(sorted.length / 2);
      var median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      medianEl.textContent = EstReal.data.formatPriceShort(median);
    }

    renderCollection('featured');
  });
})(window);
