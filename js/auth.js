/**
 * Aangan & Co. — Login, Registration & Authenticated Client Portfolio Controller
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('login');
    EstReal.ui.renderFooter();

    var authGuestView = document.getElementById('auth-guest-view');
    var authAccountView = document.getElementById('auth-account-view');

    var tabSignIn = document.getElementById('tab-signin');
    var tabRegister = document.getElementById('tab-register');
    var formSignIn = document.getElementById('form-signin');
    var formRegister = document.getElementById('form-register');
    var authErrorBanner = document.getElementById('auth-error-banner');
    var demoBtn = document.getElementById('demo-login-btn');

    var esc = EstReal.ui.escapeHtml;

    function setAuthError(msg) {
      if (!authErrorBanner) return;
      if (!msg) {
        authErrorBanner.textContent = '';
        authErrorBanner.classList.remove('is-visible');
      } else {
        authErrorBanner.textContent = msg;
        authErrorBanner.classList.add('is-visible');
      }
    }

    function resetPasswordFields() {
      ['signin-password', 'reg-password'].forEach(function (id) {
        var input = document.getElementById(id);
        if (input) {
          input.value = '';
          input.type = 'password';
        }
        var toggle = document.querySelector('[data-toggle-password="' + id + '"]');
        if (toggle) toggle.textContent = 'Show';
      });
    }

    function switchMode(mode) {
      setAuthError('');
      var isSignIn = mode === 'signin';
      tabSignIn.classList.toggle('is-active', isSignIn);
      tabRegister.classList.toggle('is-active', !isSignIn);
      tabSignIn.setAttribute('aria-selected', isSignIn ? 'true' : 'false');
      tabRegister.setAttribute('aria-selected', isSignIn ? 'false' : 'true');
      formSignIn.hidden = !isSignIn;
      formRegister.hidden = isSignIn;
    }

    if (tabSignIn && tabRegister) {
      tabSignIn.addEventListener('click', function () {
        switchMode('signin');
      });
      tabRegister.addEventListener('click', function () {
        switchMode('register');
      });
    }

    // Password visibility toggles
    document.querySelectorAll('[data-toggle-password]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toggle-password');
        var input = document.getElementById(targetId);
        if (!input) return;
        var isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.textContent = isPass ? 'Hide' : 'Show';
      });
    });

    if (formSignIn) {
      formSignIn.addEventListener('submit', function (e) {
        e.preventDefault();
        setAuthError('');
        var email = document.getElementById('signin-email').value;
        var password = document.getElementById('signin-password').value;
        var res = EstReal.storage.login(email, password);
        if (!res.ok) {
          setAuthError(res.error);
          return;
        }
        resetPasswordFields();
        EstReal.ui.showToast('Signed in as ' + res.user.name + '.');
        renderAuthState();
      });
    }

    if (formRegister) {
      formRegister.addEventListener('submit', function (e) {
        e.preventDefault();
        setAuthError('');
        var name = document.getElementById('reg-name').value;
        var email = document.getElementById('reg-email').value;
        var city = document.getElementById('reg-city').value;
        var password = document.getElementById('reg-password').value;
        var res = EstReal.storage.register({
          name: name,
          email: email,
          city: city,
          password: password
        });
        if (!res.ok) {
          setAuthError(res.error);
          return;
        }
        resetPasswordFields();
        EstReal.ui.showToast('Account created. Welcome, ' + res.user.name + '.');
        renderAuthState();
      });
    }

    if (demoBtn) {
      demoBtn.addEventListener('click', function () {
        var creds = EstReal.storage.DEMO_CREDENTIALS;
        var res = EstReal.storage.login(creds.email, creds.password);
        if (res.ok) {
          EstReal.ui.showToast('Signed in with Demo Client account.');
          renderAuthState();
        }
      });
    }

    function renderAccountDashboard(user) {
      var favIds = EstReal.storage.getFavorites();
      var savedProps = favIds
        .map(function (id) {
          return EstReal.data.getPropertyById(id);
        })
        .filter(Boolean);
      var inquiries = EstReal.storage.getInquiries();

      var savedHtml =
        savedProps.length > 0
          ? '<div class="property-grid">' +
            savedProps.map(EstReal.ui.renderPropertyCard).join('') +
            '</div>'
          : '<div class="empty-state">' +
            '  <h3 class="empty-state__title">Your shortlist is currently empty</h3>' +
            '  <p class="empty-state__copy">Tap the save icon on any property card to shortlist residences for comparison and site visits.</p>' +
            '  <a class="btn btn--primary" href="' +
            EstReal.ui.pageUrl('properties.html') +
            '">Explore Properties</a>' +
            '</div>';

      var inquiriesHtml =
        inquiries.length > 0
          ? '<div class="office-list">' +
            inquiries
              .map(function (inq) {
                return (
                  '<div class="office-card">' +
                  '  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">' +
                  '    <strong>' +
                  esc(inq.type) +
                  (inq.propertyTitle ? ' — ' + esc(inq.propertyTitle) : '') +
                  '</strong>' +
                  '    <span class="eyebrow tabular">' +
                  esc(inq.ref) +
                  '</span>' +
                  '  </div>' +
                  '  <p class="office-card__details">' +
                  esc(inq.message || 'Scheduled inquiry submitted') +
                  (inq.preferredDate ? '<br>Preferred date: ' + esc(inq.preferredDate) : '') +
                  '</p>' +
                  '</div>'
                );
              })
              .join('') +
            '</div>'
          : '<p class="muted-text">No site visit inquiries submitted in this browser yet.</p>';

      authAccountView.innerHTML =
        '<div class="account-dashboard">' +
        '  <div class="account-header-card">' +
        '    <div>' +
        '      <span class="eyebrow">Client Registry</span>' +
        '      <h1 class="heading-lg" style="margin-top:0.35rem;">' +
        esc(user.name) +
        '</h1>' +
        '      <p class="muted-text">' +
        esc(user.email) +
        ' · Primary Market: ' +
        esc(user.city) +
        '</p>' +
        '    </div>' +
        '    <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">' +
        '      <a class="btn btn--outline" href="' +
        EstReal.ui.pageUrl('properties.html') +
        '">Browse Properties</a>' +
        '      <button class="btn btn--dark" type="button" id="account-logout-btn">Sign Out</button>' +
        '    </div>' +
        '  </div>' +
        '  <div>' +
        '    <div class="section-header" style="margin-bottom:1.5rem;">' +
        '      <div class="section-header__copy">' +
        '        <span class="eyebrow">Shortlist</span>' +
        '        <h2 class="heading-md">Saved Residences (<span class="tabular">' +
        savedProps.length +
        '</span>)</h2>' +
        '      </div>' +
        '    </div>' +
        savedHtml +
        '  </div>' +
        '  <div>' +
        '    <div class="section-header" style="margin-bottom:1rem;">' +
        '      <div class="section-header__copy">' +
        '        <span class="eyebrow">Activity</span>' +
        '        <h2 class="heading-md">Recent Site Visit &amp; Advisory Inquiries</h2>' +
        '      </div>' +
        '    </div>' +
        inquiriesHtml +
        '  </div>' +
        '</div>';

      var logoutBtn = document.getElementById('account-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          EstReal.storage.logout();
          resetPasswordFields();
          setAuthError('');
          EstReal.ui.showToast('You have been signed out.');
          renderAuthState();
        });
      }
    }

    function renderAuthState() {
      var user = EstReal.storage.getCurrentUser();
      if (user) {
        authGuestView.hidden = true;
        authAccountView.hidden = false;
        renderAccountDashboard(user);
      } else {
        authGuestView.hidden = false;
        authAccountView.hidden = true;
        authAccountView.innerHTML = '';
      }
    }

    global.addEventListener('estreal:favorites-changed', function () {
      var user = EstReal.storage.getCurrentUser();
      if (user) renderAccountDashboard(user);
    });

    renderAuthState();
  });
})(window);
