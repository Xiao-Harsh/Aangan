/**
 * Aangan & Co. — About Page Controller
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var EstReal = global.EstReal;
    if (!EstReal) return;

    EstReal.ui.renderHeader('about');
    EstReal.ui.renderFooter();

    var advisorsEl = document.getElementById('about-advisors-grid');
    if (advisorsEl) {
      var list = Object.keys(EstReal.data.advisors).map(function (k) {
        return EstReal.data.advisors[k];
      });
      advisorsEl.innerHTML = list
        .map(function (a) {
          return (
            '<article class="advisor-card">' +
            '  <div class="advisor-card__monogram">' +
            EstReal.ui.escapeHtml(a.initials) +
            '  </div>' +
            '  <h3 class="heading-sm">' +
            EstReal.ui.escapeHtml(a.name) +
            '</h3>' +
            '  <p class="eyebrow" style="margin-bottom:0.35rem;">' +
            EstReal.ui.escapeHtml(a.title) +
            '</p>' +
            '  <p class="advisor-card__bio">' +
            EstReal.ui.escapeHtml(a.bio) +
            '</p>' +
            '  <div class="advisor-card__contact">' +
            '    <div>' +
            EstReal.ui.escapeHtml(a.office) +
            '</div>' +
            '    <div>' +
            EstReal.ui.escapeHtml(a.email) +
            '</div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }
  });
})(window);
