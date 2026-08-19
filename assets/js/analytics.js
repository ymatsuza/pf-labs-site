/*
 * Google Analytics 4 (gtag.js)
 *
 * GA4 プロパティ作成後、下の GA_MEASUREMENT_ID を発行された測定ID
 * （G- から始まる文字列）に差し替えると計測が有効になる。
 * プレースホルダのままの間、およびローカル閲覧時は何も読み込まない。
 */
(function () {
  'use strict';

  var GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

  // 測定ID未設定（プレースホルダのまま）なら計測しない
  if (GA_MEASUREMENT_ID === 'G-XXXXXXXXXX' || !/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) {
    return;
  }

  // ローカルでの確認時は計測しない
  var host = location.hostname;
  if (location.protocol === 'file:' ||
      host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') {
    return;
  }

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
})();
