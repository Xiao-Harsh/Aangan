/**
 * Aangan & Co. — Property Details Page Controller
 * Renders property dossier, interactive gallery & lightbox, mortgage calculator,
 * viewing request form, and similar residences.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('properties');
    EstReal.ui.renderFooter();

    var params = new URLSearchParams(global.location.search);
    var allProps = EstReal.data.getAllProperties();
    var propId = params.get('id') || allProps[0].id;
    var property = EstReal.data.getPropertyById(propId);

    var container = document.getElementById('property-detail-root');
    if (!property) {
      if (container) {
        container.innerHTML =
          '<section class="section"><div class="container"><div class="empty-state">' +
          '  <h1 class="empty-state__title">Residence Not Found</h1>' +
          '  <p class="empty-state__copy">The listing you requested may have been sold or removed from active circulation.</p>' +
          '  <a class="btn btn--primary" href="' +
          EstReal.ui.pageUrl('properties.html') +
          '">Browse Active Listings</a>' +
          '</div></div></section>';
      }
      return;
    }


    var advisor = EstReal.data.advisors[property.advisorId] || EstReal.data.advisors.meera;
    var saved = EstReal.storage.isFavorite(property.id);
    var ppsf = Math.round(property.price / property.areaSqFt);
    var user = EstReal.storage.getCurrentUser();
    var activeIndex = 0;

    var similar = EstReal.data.getAllProperties()
      .filter(function (p) {
        return p.id !== property.id;
      })
      .sort(function (a, b) {
        var scoreA = (a.city === property.city ? 2 : 0) + (a.type === property.type ? 1 : 0);
        var scoreB = (b.city === property.city ? 2 : 0) + (b.type === property.type ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, 3);

    var esc = EstReal.ui.escapeHtml;
    var badgeClass =
      property.status === 'Private Offering' ? 'status-badge status-badge--dark' : 'status-badge';

    var gallery =
      Array.isArray(property.gallery) && property.gallery.length
        ? property.gallery
        : [{ src: property.coverImage || 'assets/images/photo-01.jpg', caption: property.title }];
    var descriptions = Array.isArray(property.description) ? property.description : [];
    var features = Array.isArray(property.features) ? property.features : [];

    var thumbsHtml = gallery
      .slice(1, 4)
      .map(function (img, idx) {
        var realIdx = idx + 1;
        return (
          '<button class="gallery-thumb" type="button" data-gallery-idx="' +
          realIdx +
          '" aria-label="View ' +
          esc(img.caption) +
          '">' +
          '  <img src="' +
          esc(EstReal.ui.assetUrl(img.src)) +
          '" alt="' +
          esc(property.title + ' — ' + img.caption) +
          '" loading="lazy">' +
          '  <span class="gallery-caption-pill">' +
          esc(img.caption) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var paragraphsHtml = descriptions
      .map(function (p) {
        return '<p>' + esc(p) + '</p>';
      })
      .join('');

    var featuresHtml = features
      .map(function (f) {
        return '<li>' + esc(f) + '</li>';
      })
      .join('');

    container.innerHTML =
      '<div class="container">' +
      '  <div class="detail-topbar">' +
      '    <nav class="breadcrumbs" style="margin-bottom:0;" aria-label="Breadcrumb">' +
      '      <a href="' +
      EstReal.ui.homeUrl() +
      '">Home</a><span aria-hidden="true">/</span>' +
      '      <a href="' +
      EstReal.ui.pageUrl('properties.html') +
      '">Properties</a><span aria-hidden="true">/</span>' +
      '      <a href="' +
      EstReal.ui.pageUrl('properties.html') +
      '?location=' +
      encodeURIComponent(property.city) +
      '">' +
      esc(property.city) +
      '</a><span aria-hidden="true">/</span>' +
      '      <span>' +
      esc(property.title) +
      '</span>' +
      '    </nav>' +
      '    <div class="detail-actions">' +
      '      <button class="btn btn--outline btn--sm' +
      (saved ? ' is-saved' : '') +
      '" type="button" data-fav-toggle="' +
      esc(property.id) +
      '" aria-pressed="' +
      (saved ? 'true' : 'false') +
      '">' +
      EstReal.ui.ICONS.heart +
      '        <span data-fav-label>' +
      (saved ? 'Saved' : 'Save') +
      '</span>' +
      '      </button>' +
      '      <button class="btn btn--outline btn--sm" type="button" id="share-property-btn">' +
      EstReal.ui.ICONS.share +
      '        <span>Share Link</span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="gallery-grid" aria-label="Property photographs">' +
      '    <div class="gallery-main" id="gallery-main-stage" role="button" tabindex="0" aria-label="Open full-screen gallery">' +
      '      <img id="gallery-main-img" src="' +
      esc(EstReal.ui.assetUrl(gallery[0].src)) +
      '" alt="' +
      esc(property.title + ' — ' + gallery[0].caption) +
      '">' +
      '      <span class="gallery-caption-pill" id="gallery-main-caption">' +
      esc(gallery[0].caption) +
      ' · Expand</span>' +
      '    </div>' +
      '    <div class="gallery-side">' +
      thumbsHtml +
      '    </div>' +
      '  </div>' +
      '  <div class="detail-layout">' +
      '    <div>' +
      '      <div class="detail-header">' +
      '        <div class="detail-header__meta">' +
      '          <span class="' +
      badgeClass +
      '" style="border:1px solid var(--border-subtle);">' +
      esc(property.status) +
      '</span>' +
      '          <span class="eyebrow">' +
      esc(property.neighborhood + ' · ' + property.city + ', ' + property.state) +
      '</span>' +
      '        </div>' +
      '        <div class="detail-header__title-row">' +
      '          <div>' +
      '            <h1 class="heading-lg">' +
      esc(property.title) +
      '</h1>' +
      '            <p class="detail-header__address">' +
      esc(property.address + ', ' + property.city + ', ' + property.state) +
      '</p>' +
      '          </div>' +
      '          <div class="detail-header__price-wrap">' +
      '            <div class="detail-header__price tabular">' +
      esc(EstReal.data.formatPriceShort(property.price)) +
      '</div>' +
      '            <div class="detail-header__ppsf tabular">' +
      esc(EstReal.data.formatPrice(ppsf)) +
      ' / sq ft</div>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="detail-key-specs tabular">' +
      '        <div class="detail-spec-item">' +
      '          <span class="detail-spec-item__label">Bedrooms</span>' +
      '          <span class="detail-spec-item__value">' +
      property.bedrooms +
      '</span>' +
      '        </div>' +
      '        <div class="detail-spec-item">' +
      '          <span class="detail-spec-item__label">Bathrooms</span>' +
      '          <span class="detail-spec-item__value">' +
      property.bathrooms +
      '</span>' +
      '        </div>' +
      '        <div class="detail-spec-item">' +
      '          <span class="detail-spec-item__label">Carpet / Built-up</span>' +
      '          <span class="detail-spec-item__value">' +
      esc(EstReal.data.formatArea(property.areaSqFt)) +
      '</span>' +
      '        </div>' +
      '        <div class="detail-spec-item">' +
      '          <span class="detail-spec-item__label">Year Built</span>' +
      '          <span class="detail-spec-item__value">' +
      property.yearBuilt +
      '</span>' +
      '        </div>' +
      '      </div>' +
      '      <div class="detail-block">' +
      '        <h2 class="detail-block__title">Property Overview</h2>' +
      '        <div class="detail-prose">' +
      paragraphsHtml +
      '        </div>' +
      '      </div>' +
      '      <div class="detail-block">' +
      '        <h2 class="detail-block__title">Key Features</h2>' +
      '        <ul class="features-list">' +
      featuresHtml +
      '        </ul>' +
      '      </div>' +
      '      <div class="detail-block">' +
      '        <h2 class="detail-block__title">Specifications &amp; Outgoings</h2>' +
      '        <div class="specs-table">' +
      '          <div class="specs-table__row"><span class="specs-table__key">Architect</span><span class="specs-table__val">' +
      esc(property.architect) +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Property Type</span><span class="specs-table__val">' +
      esc(property.type) +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Plot / Outdoor</span><span class="specs-table__val">' +
      esc(property.lotSize) +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Orientation</span><span class="specs-table__val">' +
      esc(property.exposure) +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Title &amp; Ownership</span><span class="specs-table__val">' +
      esc(property.ownership) +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Updated / Restored</span><span class="specs-table__val tabular">' +
      property.renovated +
      '</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Annual Municipal Tax</span><span class="specs-table__val tabular">' +
      esc(EstReal.data.formatPrice(property.annualTax)) +
      ' / yr</span></div>' +
      '          <div class="specs-table__row"><span class="specs-table__key">Monthly Maintenance</span><span class="specs-table__val tabular">' +
      (property.hoaMonthly > 0 ? esc(EstReal.data.formatPrice(property.hoaMonthly)) + ' / mo' : 'None') +
      '</span></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="detail-block">' +
      '        <h2 class="detail-block__title">Home Loan &amp; EMI Estimator</h2>' +
      '        <div class="calculator-card">' +
      '          <div class="calculator-grid">' +
      '            <div class="field">' +
      '              <label class="field__label" for="calc-down">Down Payment (%)</label>' +
      '              <select class="select tabular" id="calc-down">' +
      '                <option value="20">20% (' +
      esc(EstReal.data.formatPriceShort(Math.round(property.price * 0.2))) +
      ')</option>' +
      '                <option value="25" selected>25% (' +
      esc(EstReal.data.formatPriceShort(Math.round(property.price * 0.25))) +
      ')</option>' +
      '                <option value="30">30% (' +
      esc(EstReal.data.formatPriceShort(Math.round(property.price * 0.3))) +
      ')</option>' +
      '                <option value="40">40% (' +
      esc(EstReal.data.formatPriceShort(Math.round(property.price * 0.4))) +
      ')</option>' +
      '              </select>' +
      '            </div>' +
      '            <div class="field">' +
      '              <label class="field__label" for="calc-rate">Interest Rate (% p.a.)</label>' +
      '              <input class="input tabular" type="number" id="calc-rate" value="8.50" min="6" max="15" step="0.05">' +
      '            </div>' +
      '            <div class="field">' +
      '              <label class="field__label" for="calc-term">Loan Tenure</label>' +
      '              <select class="select" id="calc-term">' +
      '                <option value="15">15 Years</option>' +
      '                <option value="20" selected>20 Years</option>' +
      '                <option value="25">25 Years</option>' +
      '                <option value="30">30 Years</option>' +
      '              </select>' +
      '            </div>' +
      '          </div>' +
      '          <div class="calculator-result">' +
      '            <div>' +
      '              <span class="eyebrow">Estimated Monthly Outgo</span>' +
      '              <div class="calculator-monthly tabular" id="calc-monthly-total">₹0</div>' +
      '            </div>' +
      '            <div class="calculator-breakdown tabular" id="calc-breakdown"></div>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <aside aria-label="Schedule viewing or contact advisor">' +
      '      <div class="sidebar-card">' +
      '        <div class="advisor-mini">' +
      '          <div class="advisor-avatar">' +
      esc(advisor.initials) +
      '</div>' +
      '          <div>' +
      '            <div class="advisor-mini__name">' +
      esc(advisor.name) +
      '</div>' +
      '            <div class="advisor-mini__role">' +
      esc(advisor.title) +
      '</div>' +
      '          </div>' +
      '        </div>' +
      '        <h2 class="heading-sm" style="margin-bottom:0.35rem;">Arrange a Private Visit</h2>' +
      '        <p class="muted-text" style="font-size:0.85rem; margin-bottom:1.15rem;">Reach out to ' +
      esc(advisor.name.split(' ')[0]) +
      ' for floor plans, title documents, or a site walkthrough.</p>' +
      '        <div class="form-banner form-banner--success" id="viewing-success-banner" role="status"></div>' +
      '        <form class="stack-form" id="viewing-request-form" novalidate>' +
      '          <div class="field">' +
      '            <label class="field__label" for="req-name">Full Name</label>' +
      '            <input class="input" type="text" id="req-name" required value="' +
      esc(user ? user.name : '') +
      '" placeholder="Your name">' +
      '            <span class="field__error" data-error-for="req-name"></span>' +
      '          </div>' +
      '          <div class="field">' +
      '            <label class="field__label" for="req-email">Email Address</label>' +
      '            <input class="input" type="email" id="req-email" required value="' +
      esc(user ? user.email : '') +
      '" placeholder="name@example.com">' +
      '            <span class="field__error" data-error-for="req-email"></span>' +
      '          </div>' +
      '          <div class="field">' +
      '            <label class="field__label" for="req-date">Preferred Visit Date</label>' +
      '            <input class="input" type="date" id="req-date">' +
      '          </div>' +
      '          <div class="field">' +
      '            <label class="field__label" for="req-message">Notes / Questions</label>' +
      '            <textarea class="textarea" id="req-message" rows="3" style="min-height:92px;">I would like to arrange a site visit for ' +
      esc(property.title) +
      '.</textarea>' +
      '          </div>' +
      '          <button class="btn btn--primary btn--full" type="submit">Request Site Visit</button>' +
      '          <p style="font-size:0.78rem; color:var(--ink-muted); text-align:center;">Direct desk: ' +
      esc(advisor.phone) +
      '</p>' +
      '        </form>' +
      '      </div>' +
      '    </aside>' +
      '  </div>' +
      '</div>' +
      '<section class="section section--subtle" style="margin-top:4rem;">' +
      '  <div class="container">' +
      '    <div class="section-header">' +
      '      <div class="section-header__copy">' +
      '        <span class="eyebrow">More Properties</span>' +
      '        <h2 class="heading-md">Similar Residences</h2>' +
      '      </div>' +
      '      <a class="link-arrow" href="' +
      EstReal.ui.pageUrl('properties.html') +
      '"><span>View all properties</span>' +
      EstReal.ui.ICONS.arrowRight +
      '</a>' +
      '    </div>' +
      '    <div class="property-grid">' +
      similar.map(EstReal.ui.renderPropertyCard).join('') +
      '    </div>' +
      '  </div>' +
      '</section>';

    // Gallery switching & Lightbox
    var mainStage = document.getElementById('gallery-main-stage');
    var mainImg = document.getElementById('gallery-main-img');
    var mainCaption = document.getElementById('gallery-main-caption');
    var lightbox = document.getElementById('gallery-lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxCounter = document.getElementById('lightbox-counter');
    var lightboxPrev = document.getElementById('lightbox-prev');
    var lightboxNext = document.getElementById('lightbox-next');
    var lightboxClose = document.getElementById('lightbox-close');

    var requestedIndex = activeIndex;
    async function setMainGallery(index) {
      var next = (index + gallery.length) % gallery.length;
      requestedIndex = next;
      if (next === activeIndex) return;

      var item = gallery[next];
      var photo = new Image();
      photo.src = EstReal.ui.assetUrl(item.src);
      try {
        if (photo.decode) await photo.decode();
      } catch (error) {
        if (next === requestedIndex) {
          requestedIndex = activeIndex;
          EstReal.ui.showToast('Could not load this photo.');
        }
        return;
      }
      // A newer click may have arrived while this photograph decoded.
      if (next !== requestedIndex || next === activeIndex) return;
      activeIndex = next;
      mainImg.src = photo.src;
      mainImg.alt = property.title + ' — ' + item.caption;
      mainCaption.textContent = item.caption + ' · Expand';
      document.querySelectorAll('[data-gallery-idx]').forEach(function (thumb) {
        thumb.classList.toggle('is-active', Number(thumb.getAttribute('data-gallery-idx')) === activeIndex);
      });
      if (lightbox && lightbox.classList.contains('is-open')) {
        updateLightboxContent();
      }
      var visibleImg = lightbox && lightbox.classList.contains('is-open') ? lightboxImg : mainImg;
      if (visibleImg.animate && global.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        visibleImg.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
      }
    }

    function updateLightboxContent() {
      var item = gallery[activeIndex];
      lightboxImg.src = EstReal.ui.assetUrl(item.src);
      lightboxImg.alt = property.title + ' — ' + item.caption;
      lightboxCaption.textContent = property.title + ' · ' + item.caption;
      lightboxCounter.textContent = activeIndex + 1 + ' / ' + gallery.length;
    }

    function openLightbox() {
      if (!lightbox) return;
      updateLightboxContent();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (mainStage && mainStage.focus) mainStage.focus();
    }

    document.querySelectorAll('[data-gallery-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMainGallery(Number(btn.getAttribute('data-gallery-idx')));
      });
    });

    if (mainStage) {
      mainStage.addEventListener('click', openLightbox);
      mainStage.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox();
        }
      });
    }

    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { setMainGallery(requestedIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { setMainGallery(requestedIndex + 1); });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') setMainGallery(requestedIndex - 1);
      else if (e.key === 'ArrowRight') setMainGallery(requestedIndex + 1);
    });

    // Share button
    var shareBtn = document.getElementById('share-property-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var url = global.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(
            function () {
              EstReal.ui.showToast('Property link copied to clipboard.');
            },
            function () {
              EstReal.ui.showToast('Share URL ready in your browser address bar.');
            }
          );
        } else {
          EstReal.ui.showToast('Share URL ready in your browser address bar.');
        }
      });
    }

    // Monthly ownership calculator
    var downSel = document.getElementById('calc-down');
    var rateInput = document.getElementById('calc-rate');
    var termSel = document.getElementById('calc-term');
    var monthlyOut = document.getElementById('calc-monthly-total');
    var breakdownOut = document.getElementById('calc-breakdown');

    function updateCalculator() {
      var downPct = Number(downSel.value) / 100;
      var annualRate = Math.max(0.5, Number(rateInput.value) || 8.5) / 100;
      var years = Number(termSel.value) || 20;
      var loan = property.price * (1 - downPct);
      var r = annualRate / 12;
      var n = years * 12;
      var pi = (loan * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
      var monthlyTax = property.annualTax / 12;
      var monthlyHoa = property.hoaMonthly || 0;
      var total = Math.round(pi + monthlyTax + monthlyHoa);

      monthlyOut.textContent = EstReal.data.formatPrice(total) + ' / mo';
      breakdownOut.textContent =
        'Monthly EMI ' +
        EstReal.data.formatPrice(Math.round(pi)) +
        ' · Municipal Tax ' +
        EstReal.data.formatPrice(Math.round(monthlyTax)) +
        (monthlyHoa > 0 ? ' · Maintenance ' + EstReal.data.formatPrice(monthlyHoa) : '');
    }

    if (downSel && rateInput && termSel) {
      downSel.addEventListener('change', updateCalculator);
      rateInput.addEventListener('input', updateCalculator);
      termSel.addEventListener('change', updateCalculator);
      updateCalculator();
    }

    // Viewing request form validation
    var reqForm = document.getElementById('viewing-request-form');
    var successBanner = document.getElementById('viewing-success-banner');
    var dateInput = document.getElementById('req-date');
    if (dateInput) {
      var now = new Date();
      var yyyy = now.getFullYear();
      var mm = String(now.getMonth() + 1).padStart(2, '0');
      var dd = String(now.getDate()).padStart(2, '0');
      dateInput.min = yyyy + '-' + mm + '-' + dd;
    }

    if (reqForm) {
      var reqNameEl = document.getElementById('req-name');
      var reqEmailEl = document.getElementById('req-email');
      [reqNameEl, reqEmailEl].forEach(function (fieldEl) {
        if (!fieldEl) return;
        fieldEl.addEventListener('input', function () {
          fieldEl.classList.remove('input--invalid');
          var err = reqForm.querySelector('[data-error-for="' + fieldEl.id + '"]');
          if (err) err.textContent = '';
        });
      });

      reqForm.addEventListener('submit', function (e) {
        e.preventDefault();
        successBanner.classList.remove('is-visible');
        var nameEl = document.getElementById('req-name');
        var emailEl = document.getElementById('req-email');
        var msgEl = document.getElementById('req-message');
        var nameVal = (nameEl.value || '').trim();
        var emailVal = (emailEl.value || '').trim();

        var errName = reqForm.querySelector('[data-error-for="req-name"]');
        var errEmail = reqForm.querySelector('[data-error-for="req-email"]');
        errName.textContent = '';
        errEmail.textContent = '';
        nameEl.classList.remove('input--invalid');
        emailEl.classList.remove('input--invalid');

        var valid = true;
        var firstInvalid = null;
        if (nameVal.length < 2) {
          errName.textContent = 'Please enter your name.';
          nameEl.classList.add('input--invalid');
          if (!firstInvalid) firstInvalid = nameEl;
          valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          errEmail.textContent = 'Please enter a valid email address.';
          emailEl.classList.add('input--invalid');
          if (!firstInvalid) firstInvalid = emailEl;
          valid = false;
        }
        if (!valid) {
          if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
          return;
        }

        var record = EstReal.storage.saveInquiry({
          type: 'Private Viewing',
          propertyId: property.id,
          propertyTitle: property.title,
          name: nameVal,
          email: emailVal,
          preferredDate: dateInput ? dateInput.value : '',
          message: (msgEl.value || '').trim()
        });

        successBanner.innerHTML =
          '<strong>Inquiry confirmed (' +
          esc(record.ref) +
          ').</strong> ' +
          esc(advisor.name) +
          ' will respond within one business day.';
        successBanner.classList.add('is-visible');
        EstReal.ui.showToast('Site visit request sent (' + record.ref + ').');
      });
    }
  });
})(window);
