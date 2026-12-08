/**
 * Aangan & Co. — Properties Catalog Page Controller
 * Handles multi-criteria filtering, sorting, saved-only view, active chips, and URL query sync.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('properties');
    EstReal.ui.renderFooter();

    var queryInput = document.getElementById('filter-query');
    var locationSelect = document.getElementById('filter-location');
    var typeSelect = document.getElementById('filter-type');
    var priceSelect = document.getElementById('filter-price');
    var bedsSelect = document.getElementById('filter-beds');
    var sortSelect = document.getElementById('filter-sort');
    var savedToggle = document.getElementById('filter-saved-toggle');
    var savedCountBadge = document.getElementById('filter-saved-count');
    var resultsCountEl = document.getElementById('catalog-results-count');
    var chipsEl = document.getElementById('active-filter-chips');
    var gridEl = document.getElementById('catalog-property-grid');
    var emptyEl = document.getElementById('catalog-empty-state');
    var emptyResetBtn = document.getElementById('empty-reset-btn');

    EstReal.ui.populateSelectOptions(locationSelect, EstReal.data.getLocations(), 'All Locations');
    EstReal.ui.populateSelectOptions(typeSelect, EstReal.data.getTypes(), 'All Property Types');

    var state = {
      q: '',
      location: 'all',
      type: 'all',
      price: 'all',
      beds: 'all',
      sort: 'featured',
      savedOnly: false
    };

    var PRICE_LABELS = {
      'under-10cr': 'Under ₹10 Cr',
      '10cr-18cr': '₹10 Cr – ₹18 Cr',
      '18cr-30cr': '₹18 Cr – ₹30 Cr',
      '30cr-plus': '₹30 Cr+'
    };

    function hasOption(selectEl, value) {
      if (!selectEl) return false;
      for (var i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value === value) return true;
      }
      return false;
    }

    function readParamsIntoState() {
      var params = new URLSearchParams(global.location.search);
      if (params.get('q')) state.q = params.get('q');
      if (params.get('location') && hasOption(locationSelect, params.get('location'))) {
        state.location = params.get('location');
      }
      if (params.get('type') && hasOption(typeSelect, params.get('type'))) {
        state.type = params.get('type');
      }
      if (params.get('price') && hasOption(priceSelect, params.get('price'))) {
        state.price = params.get('price');
      }
      if (params.get('beds') && hasOption(bedsSelect, params.get('beds'))) {
        state.beds = params.get('beds');
      }
      if (params.get('sort') && hasOption(sortSelect, params.get('sort'))) {
        state.sort = params.get('sort');
      }
      if (params.get('saved') === '1') state.savedOnly = true;
    }

    function syncControlsFromState() {
      if (queryInput) queryInput.value = state.q;
      if (locationSelect) locationSelect.value = state.location;
      if (typeSelect) typeSelect.value = state.type;
      if (priceSelect) priceSelect.value = state.price;
      if (bedsSelect) bedsSelect.value = state.beds;
      if (sortSelect) sortSelect.value = state.sort;
      if (savedToggle) {
        savedToggle.classList.toggle('is-active', state.savedOnly);
        savedToggle.setAttribute('aria-pressed', state.savedOnly ? 'true' : 'false');
      }
      updateSavedCount();
    }

    function syncUrlFromState() {
      if (!global.history || !global.history.replaceState) return;
      var params = new URLSearchParams();
      if (state.q.trim()) params.set('q', state.q.trim());
      if (state.location !== 'all') params.set('location', state.location);
      if (state.type !== 'all') params.set('type', state.type);
      if (state.price !== 'all') params.set('price', state.price);
      if (state.beds !== 'all') params.set('beds', state.beds);
      if (state.sort !== 'featured') params.set('sort', state.sort);
      if (state.savedOnly) params.set('saved', '1');
      var qs = params.toString();
      var nextUrl = global.location.pathname + (qs ? '?' + qs : '');
      try {
        global.history.replaceState(null, '', nextUrl);
      } catch (err) {
        // Ignore in strict file:// origins
      }
    }

    function updateSavedCount() {
      if (savedCountBadge) {
        savedCountBadge.textContent = String(EstReal.storage.getFavorites().length);
      }
    }

    function filterAndSort() {
      var qLower = state.q.trim().toLowerCase();
      var favs = EstReal.storage.getFavorites();

      var list = EstReal.data.getAllProperties().filter(function (prop) {
        if (state.savedOnly && favs.indexOf(prop.id) === -1) return false;
        if (state.location !== 'all' && prop.city !== state.location) return false;
        if (state.type !== 'all' && prop.type !== state.type) return false;
        if (state.price !== 'all' && !EstReal.data.matchesPriceBucket(prop.price, state.price)) return false;
        if (state.beds !== 'all' && prop.bedrooms < Number(state.beds)) return false;
        if (qLower) {
          var haystack = [
            prop.title,
            prop.address,
            prop.neighborhood,
            prop.city,
            prop.type,
            prop.architect,
            prop.summary
          ]
            .join(' ')
            .toLowerCase();
          if (haystack.indexOf(qLower) === -1) return false;
        }
        return true;
      });

      list = list.slice();
      switch (state.sort) {
        case 'price-asc':
          list.sort(function (a, b) {
            return a.price - b.price;
          });
          break;
        case 'price-desc':
          list.sort(function (a, b) {
            return b.price - a.price;
          });
          break;
        case 'area-desc':
          list.sort(function (a, b) {
            return b.areaSqFt - a.areaSqFt;
          });
          break;
        case 'newest':
          list.sort(function (a, b) {
            return b.yearBuilt - a.yearBuilt;
          });
          break;
        default:
          list.sort(function (a, b) {
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
          });
          break;
      }

      return list;
    }

    function renderActiveChips() {
      if (!chipsEl) return;
      var chips = [];
      if (state.q.trim()) chips.push({ key: 'q', label: 'Search: "' + state.q.trim() + '"' });
      if (state.location !== 'all') chips.push({ key: 'location', label: state.location });
      if (state.type !== 'all') chips.push({ key: 'type', label: state.type });
      if (state.price !== 'all') chips.push({ key: 'price', label: PRICE_LABELS[state.price] || state.price });
      if (state.beds !== 'all') chips.push({ key: 'beds', label: state.beds + '+ Bedrooms' });
      if (state.savedOnly) chips.push({ key: 'savedOnly', label: 'Saved Shortlist' });

      if (chips.length === 0) {
        chipsEl.innerHTML = '';
        return;
      }

      var html = chips
        .map(function (c) {
          return (
            '<span class="filter-chip">' +
            '  <span>' +
            EstReal.ui.escapeHtml(c.label) +
            '</span>' +
            '  <button type="button" data-clear-filter="' +
            c.key +
            '" aria-label="Remove ' +
            EstReal.ui.escapeHtml(c.label) +
            ' filter">' +
            EstReal.ui.ICONS.close +
            '  </button>' +
            '</span>'
          );
        })
        .join('');

      html +=
        '<button class="btn btn--ghost btn--sm" type="button" id="chips-clear-all">Clear all</button>';

      chipsEl.innerHTML = html;
    }

    function renderCatalog() {
      var list = filterAndSort();
      var total = EstReal.data.getAllProperties().length;

      if (resultsCountEl) {
        resultsCountEl.innerHTML =
          'Showing <strong>' +
          list.length +
          '</strong> of ' +
          total +
          (list.length === 1 ? ' residence' : ' residences');
      }

      renderActiveChips();
      syncUrlFromState();

      if (list.length === 0) {
        gridEl.innerHTML = '';
        emptyEl.hidden = false;
      } else {
        emptyEl.hidden = true;
        gridEl.innerHTML = list.map(EstReal.ui.renderPropertyCard).join('');
      }
    }

    function resetAllFilters() {
      state.q = '';
      state.location = 'all';
      state.type = 'all';
      state.price = 'all';
      state.beds = 'all';
      state.sort = 'featured';
      state.savedOnly = false;
      syncControlsFromState();
      renderCatalog();
    }

    // Event bindings
    if (queryInput) {
      queryInput.addEventListener('input', function () {
        state.q = queryInput.value;
        renderCatalog();
      });
    }

    if (locationSelect) {
      locationSelect.addEventListener('change', function () {
        state.location = locationSelect.value;
        renderCatalog();
      });
    }

    if (typeSelect) {
      typeSelect.addEventListener('change', function () {
        state.type = typeSelect.value;
        renderCatalog();
      });
    }

    if (priceSelect) {
      priceSelect.addEventListener('change', function () {
        state.price = priceSelect.value;
        renderCatalog();
      });
    }

    if (bedsSelect) {
      bedsSelect.addEventListener('change', function () {
        state.beds = bedsSelect.value;
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    if (savedToggle) {
      savedToggle.addEventListener('click', function () {
        state.savedOnly = !state.savedOnly;
        syncControlsFromState();
        renderCatalog();
      });
    }

    if (chipsEl) {
      chipsEl.addEventListener('click', function (e) {
        var clearBtn = e.target.closest('[data-clear-filter]');
        if (clearBtn) {
          var key = clearBtn.getAttribute('data-clear-filter');
          if (key === 'q') state.q = '';
          else if (key === 'savedOnly') state.savedOnly = false;
          else state[key] = 'all';
          syncControlsFromState();
          renderCatalog();
          return;
        }
        if (e.target.closest('#chips-clear-all')) {
          resetAllFilters();
        }
      });
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', resetAllFilters);
    }

    global.addEventListener('estreal:favorites-changed', function () {
      updateSavedCount();
      if (state.savedOnly) {
        renderCatalog();
      }
    });

    readParamsIntoState();
    syncControlsFromState();
    renderCatalog();
  });
})(window);
