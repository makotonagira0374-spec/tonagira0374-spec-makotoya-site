// サンプルHP共通：上の帯の「LINEで話を聞いてみる（無料）」
// 1. LINEへのリンク（line.me・lin.ee）が押されたら、Googleアナリティクスに line_consult_click を送る。
//    トップページ（/js/main.js）と同じく、ページ全体で1か所だけクリックを見張る。
//    link_location はリンクの data-line-location（帯は sample_banner）、sample は URL の /samples/○○/ の○○。
//    送るだけで、LINEへ移る動きは止めない
// 2. PCのブラウザではLINEのトークが開かず、LINEのトップページに移ってしまうので、
//    トップページの「最後の相談」（LINEのQRコード）へ移る。スマホ・タブレットはそのままLINEを開く
(function () {
  var LINE = /^https?:\/\/([^\/]+\.)?(line\.me|lin\.ee)(\/|$)/;
  var ua = navigator.userAgent;
  var mobile = /Android|iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || // iPadOS は Mac と名乗る
    !!(navigator.userAgentData && navigator.userAgentData.mobile);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !LINE.test(a.href)) return;
    if (typeof window.gtag === 'function') {
      var m = location.pathname.match(/\/samples\/([^\/]+)/);
      gtag('event', 'line_consult_click', {
        link_location: a.getAttribute('data-line-location') || 'sample_other',
        link_url: a.href,
        sample: m ? m[1] : '',
        transport_type: 'beacon'
      });
    }
    if (!mobile && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      location.href = '/#contact';
    }
  }, true);
})();
