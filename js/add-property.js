/**
 * Aangan & Co. — Add Property Page Controller
 * Handles live card preview, field validation, and saving new Indian listings to localStorage.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('add-property');
    EstReal.ui.renderFooter();

    var form = document.getElementById('add-property-form');
    var previewHost = document.getElementById('add-property-preview');
    var errorBanner = document.getElementById('add-prop-error-banner');
    var successBanner = document.getElementById('add-prop-success-banner');
    var priceHint = document.getElementById('prop-price-hint');

    var fields = {
      title: document.getElementById('prop-title'),
      type: document.getElementById('prop-type'),
      city: document.getElementById('prop-city'),
      neighborhood: document.getElementById('prop-neighborhood'),
      status: document.getElementById('prop-status'),
      address: document.getElementById('prop-address'),
      price: document.getElementById('prop-price'),
      area: document.getElementById('prop-area'),
      bedrooms: document.getElementById('prop-bedrooms'),
      bathrooms: document.getElementById('prop-bathrooms'),
      year: document.getElementById('prop-year'),
      ownership: document.getElementById('prop-ownership'),
      architect: document.getElementById('prop-architect'),
      lot: document.getElementById('prop-lot'),
      image: document.getElementById('prop-image'),
      description: document.getElementById('prop-description'),
      features: document.getElementById('prop-features')
    };

    var STATE_BY_CITY = {
      Mumbai: 'Maharashtra',
      Alibaug: 'Maharashtra',
      Pune: 'Maharashtra',
      'New Delhi': 'Delhi',
      Gurugram: 'Haryana',
      Bengaluru: 'Karnataka',
      Goa: 'Goa',
      Hyderabad: 'Telangana',
      Chennai: 'Tamil Nadu'
    };

    function getCollectionForType(type) {
      if (type === 'Bungalow') return 'bungalows';
      if (type === 'Villa') return 'villas';
      return 'residences';
    }

    function getAdvisorForCity(city) {
      if (city === 'Mumbai' || city === 'Alibaug' || city === 'Pune') return 'meera';
      if (city === 'New Delhi' || city === 'Gurugram') return 'rohan';
      return 'kavitha';
    }

    function updatePriceHint() {
      if (!priceHint || !fields.price) return;
      var val = Number(fields.price.value);
      if (val >= 100000) {
        priceHint.textContent =
          'Formatted price: ' +
          EstReal.data.formatPriceShort(val) +
          ' (' +
          EstReal.data.formatPrice(val) +
          ')';
      } else {
        priceHint.textContent = 'Enter amount in rupees (e.g., 145000000 = ₹14.50 Cr)';
      }
    }

    function renderPreview() {
      if (!previewHost) return;
      var priceNum = Number(fields.price.value);
      var areaNum = Number(fields.area.value);
      var bedsNum = Number(fields.bedrooms.value);
      var bathsNum = Number(fields.bathrooms.value);
      var cityVal = fields.city.value || 'Mumbai';

      var sample = {
        id: 'preview-listing',
        title: (fields.title.value || '').trim() || 'Your Residence Title',
        address: (fields.address.value || '').trim() || 'Street Address',
        neighborhood: (fields.neighborhood.value || '').trim() || 'Locality',
        city: cityVal,
        state: STATE_BY_CITY[cityVal] || 'India',
        price: priceNum >= 100000 ? priceNum : 125000000,
        type: fields.type.value || 'Bungalow',
        status: fields.status.value || 'New Listing',
        bedrooms: bedsNum >= 1 ? bedsNum : 3,
        bathrooms: bathsNum >= 1 ? bathsNum : 3,
        areaSqFt: areaNum >= 100 ? areaNum : 3200,
        coverImage: fields.image.value || 'assets/images/photo-01.jpg'
      };

      previewHost.innerHTML = EstReal.ui.renderPropertyCard(sample);
      var previewControls = previewHost.querySelectorAll('a, [data-fav-toggle]');
      for (var i = 0; i < previewControls.length; i++) {
        previewControls[i].setAttribute('tabindex', '-1');
        previewControls[i].setAttribute('aria-disabled', 'true');
        if (previewControls[i].hasAttribute('data-fav-toggle')) {
          previewControls[i].removeAttribute('data-fav-toggle');
        }
      }
    }

    function clearFieldError(el) {
      if (!el) return;
      el.classList.remove('input--invalid', 'select--invalid', 'textarea--invalid');
      var errEl = form.querySelector('[data-error-for="' + el.id + '"]');
      if (errEl) errEl.textContent = '';
    }

    function setFieldError(el, message) {
      if (!el) return;
      if (el.tagName === 'SELECT') el.classList.add('select--invalid');
      else if (el.tagName === 'TEXTAREA') el.classList.add('textarea--invalid');
      else el.classList.add('input--invalid');

      var errEl = form.querySelector('[data-error-for="' + el.id + '"]');
      if (errEl) errEl.textContent = message;
    }

    function validateForm() {
      var errors = [];
      var firstInvalid = null;

      function fail(el, msg) {
        setFieldError(el, msg);
        errors.push(msg);
        if (!firstInvalid) firstInvalid = el;
      }

      Object.keys(fields).forEach(function (k) {
        clearFieldError(fields[k]);
      });

      var title = (fields.title.value || '').trim();
      var type = fields.type.value;
      var city = fields.city.value;
      var neighborhood = (fields.neighborhood.value || '').trim();
      var address = (fields.address.value || '').trim();
      var price = Number(fields.price.value);
      var area = Number(fields.area.value);
      var beds = Number(fields.bedrooms.value);
      var baths = Number(fields.bathrooms.value);
      var year = Number(fields.year.value);
      var desc = (fields.description.value || '').trim();

      if (title.length < 5) fail(fields.title, 'Enter a property title (at least 5 characters).');
      if (!type) fail(fields.type, 'Select a property type.');
      if (!city) fail(fields.city, 'Select a city.');
      if (neighborhood.length < 2) fail(fields.neighborhood, 'Enter a neighbourhood or locality.');
      if (address.length < 5) fail(fields.address, 'Enter a street address (at least 5 characters).');
      if (!Number.isFinite(price) || price < 1000000) {
        fail(fields.price, 'Enter a valid asking price of at least ₹10,00,000.');
      }
      if (!Number.isFinite(area) || area < 300 || area > 50000) {
        fail(fields.area, 'Enter an area between 300 and 50,000 sq ft.');
      }
      if (!Number.isFinite(beds) || beds < 1 || beds > 12) {
        fail(fields.bedrooms, 'Enter bedrooms between 1 and 12.');
      }
      if (!Number.isFinite(baths) || baths < 1 || baths > 12) {
        fail(fields.bathrooms, 'Enter bathrooms between 1 and 12.');
      }
      if (!Number.isFinite(year) || year < 1900 || year > 2026) {
        fail(fields.year, 'Enter a valid year built between 1900 and 2026.');
      }
      if (desc.length < 20) {
        fail(fields.description, 'Provide a description of at least 20 characters.');
      }

      return {
        valid: errors.length === 0,
        errors: errors,
        firstInvalid: firstInvalid
      };
    }

    if (previewHost) {
      previewHost.addEventListener(
        'click',
        function (e) {
          if (e.target.closest('a, button')) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );
    }

    if (form) {
      form.addEventListener('input', function (e) {
        clearFieldError(e.target);
        updatePriceHint();
        renderPreview();
      });
      form.addEventListener('change', function (e) {
        clearFieldError(e.target);
        updatePriceHint();
        renderPreview();
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        errorBanner.classList.remove('is-visible');
        successBanner.classList.remove('is-visible');

        var check = validateForm();
        if (!check.valid) {
          errorBanner.textContent =
            'Please fix the highlighted fields before publishing (' + check.errors.length + ' issue' + (check.errors.length === 1 ? '' : 's') + ').';
          errorBanner.classList.add('is-visible');
          if (check.firstInvalid && check.firstInvalid.focus) {
            check.firstInvalid.focus();
          }
          return;
        }

        var title = fields.title.value.trim();
        var city = fields.city.value;
        var type = fields.type.value;
        var price = Math.round(Number(fields.price.value));
        var area = Math.round(Number(fields.area.value));
        var cover = fields.image.value || 'assets/images/photo-01.jpg';
        var slug = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 40);
        var id = (slug || 'listing') + '-' + Date.now().toString(36);

        var rawFeatures = (fields.features.value || '')
          .split(',')
          .map(function (s) {
            return s.trim();
          })
          .filter(Boolean);
        if (rawFeatures.length === 0) {
          rawFeatures = [
            'Verified freehold title documentation',
            'Dedicated covered car parking',
            'Power backup & rainwater harvesting'
          ];
        }

        var newProperty = {
          id: id,
          title: title,
          address: fields.address.value.trim(),
          neighborhood: fields.neighborhood.value.trim(),
          city: city,
          state: STATE_BY_CITY[city] || 'India',
          price: price,
          type: type,
          collection: getCollectionForType(type),
          status: fields.status.value || 'New Listing',
          featured: true,
          bedrooms: Number(fields.bedrooms.value),
          bathrooms: Number(fields.bathrooms.value),
          areaSqFt: area,
          lotSize: (fields.lot.value || '').trim() || 'Private Outdoor Space',
          yearBuilt: Number(fields.year.value),
          renovated: Number(fields.year.value),
          architect: (fields.architect.value || '').trim() || 'Independent Architect',
          materials: 'Natural stone, timber joinery, and weather-resistant plaster',
          exposure: 'Natural Daylight & Cross-Ventilation',
          ownership: fields.ownership.value || 'Freehold',
          hoaMonthly: type === 'Apartment' || type === 'Penthouse' ? Math.round(area * 18) : 0,
          annualTax: Math.round(price * 0.00075),
          advisorId: getAdvisorForCity(city),
          coverImage: cover,
          gallery: [
            { src: cover, caption: 'Primary Elevation' },
            { src: 'assets/images/photo-03.jpg', caption: 'Living & Dining Area' },
            { src: 'assets/images/photo-22.jpg', caption: 'Kitchen & Utility' },
            { src: 'assets/images/photo-15.jpg', caption: 'Primary Bath' }
          ],
          summary: fields.description.value.trim().slice(0, 140),
          description: [fields.description.value.trim()],
          features: rawFeatures
        };

        EstReal.storage.addCustomProperty(newProperty);
        var detailHref = EstReal.ui.pageUrl('property.html') + '?id=' + encodeURIComponent(id);
        var esc = EstReal.ui.escapeHtml;

        successBanner.innerHTML =
          '<strong>Listing published:</strong> ' +
          esc(newProperty.title) +
          ' (' +
          esc(EstReal.data.formatPriceShort(newProperty.price)) +
          '). ' +
          '<a href="' +
          detailHref +
          '" style="text-decoration:underline; font-weight:600;">View Property Details</a> · ' +
          '<a href="' +
          EstReal.ui.pageUrl('properties.html') +
          '" style="text-decoration:underline; font-weight:600;">Browse Directory</a>';
        successBanner.classList.add('is-visible');
        if (typeof successBanner.scrollIntoView === 'function') {
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        EstReal.ui.showToast('Added "' + newProperty.title + '" to the property catalog.');

        form.reset();
        updatePriceHint();
        renderPreview();
      });
    }

    updatePriceHint();
    renderPreview();
  });
})(window);
