/**
 * Aangan & Co. — Contact Page Controller
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('contact');
    EstReal.ui.renderFooter();

    var officesEl = document.getElementById('contact-offices-list');
    if (officesEl) {
      officesEl.innerHTML = EstReal.data.offices
        .map(function (o) {
          return (
            '<div class="office-card">' +
            '  <h3 class="office-card__city">' +
            EstReal.ui.escapeHtml(o.city) +
            '</h3>' +
            '  <p class="office-card__details">' +
            EstReal.ui.escapeHtml(o.address) +
            '<br>' +
            EstReal.ui.escapeHtml(o.hours) +
            '<br>' +
            EstReal.ui.escapeHtml(o.phone) +
            ' · ' +
            EstReal.ui.escapeHtml(o.email) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    var params = new URLSearchParams(global.location.search);
    var intentParam = params.get('intent');
    var topicSelect = document.getElementById('contact-topic');
    if (topicSelect && intentParam) {
      for (var i = 0; i < topicSelect.options.length; i++) {
        if (topicSelect.options[i].value.toLowerCase() === intentParam.toLowerCase()) {
          topicSelect.selectedIndex = i;
          break;
        }
      }
    }

    var user = EstReal.storage.getCurrentUser();
    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    if (user) {
      if (nameInput && !nameInput.value) nameInput.value = user.name;
      if (emailInput && !emailInput.value) emailInput.value = user.email;
    }

    var form = document.getElementById('contact-inquiry-form');
    var banner = document.getElementById('contact-success-banner');

    if (form) {
      var msgInputEl = document.getElementById('contact-message');
      [nameInput, emailInput, msgInputEl].forEach(function (fieldEl) {
        if (!fieldEl) return;
        fieldEl.addEventListener('input', function () {
          fieldEl.classList.remove('input--invalid', 'textarea--invalid');
          var err = form.querySelector('[data-error-for="' + fieldEl.id + '"]');
          if (err) err.textContent = '';
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        banner.classList.remove('is-visible');
        var nameVal = (nameInput.value || '').trim();
        var emailVal = (emailInput.value || '').trim();
        var phoneVal = (document.getElementById('contact-phone').value || '').trim();
        var officeVal = document.getElementById('contact-office').value;
        var topicVal = topicSelect.value;
        var msgInput = document.getElementById('contact-message');
        var msgVal = (msgInput.value || '').trim();

        var errName = form.querySelector('[data-error-for="contact-name"]');
        var errEmail = form.querySelector('[data-error-for="contact-email"]');
        var errMsg = form.querySelector('[data-error-for="contact-message"]');

        errName.textContent = '';
        errEmail.textContent = '';
        errMsg.textContent = '';
        nameInput.classList.remove('input--invalid');
        emailInput.classList.remove('input--invalid');
        msgInput.classList.remove('textarea--invalid');

        var valid = true;
        var firstInvalid = null;
        if (nameVal.length < 2) {
          errName.textContent = 'Please enter your full name.';
          nameInput.classList.add('input--invalid');
          if (!firstInvalid) firstInvalid = nameInput;
          valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          errEmail.textContent = 'Please enter a valid email address.';
          emailInput.classList.add('input--invalid');
          if (!firstInvalid) firstInvalid = emailInput;
          valid = false;
        }
        if (msgVal.length < 10) {
          errMsg.textContent = 'Please provide a brief note (at least 10 characters).';
          msgInput.classList.add('textarea--invalid');
          if (!firstInvalid) firstInvalid = msgInput;
          valid = false;
        }
        if (!valid) {
          if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
          return;
        }

        var record = EstReal.storage.saveInquiry({
          type: topicVal,
          office: officeVal,
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          message: msgVal
        });

        banner.innerHTML =
          '<strong>Message received (' +
          EstReal.ui.escapeHtml(record.ref) +
          ').</strong> Our ' +
          EstReal.ui.escapeHtml(officeVal) +
          ' studio will reply within one business day.';
        banner.classList.add('is-visible');
        msgInput.value = '';
        EstReal.ui.showToast('Inquiry submitted (' + record.ref + ').');
      });
    }
  });
})(window);
