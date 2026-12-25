// Use the same responsive AdSense slot as the Alliance gifts page.
(function () {
  const target = document.getElementById(window.innerWidth > 768 ? 'ad-desktop' : 'ad-mobile');
  if (!target || target.querySelector('ins')) return;

  target.style.display = 'block';
  const ad = document.createElement('ins');
  ad.className = 'adsbygoogle';
  ad.style.display = 'block';
  ad.dataset.adClient = 'ca-pub-7838775403194689';
  ad.dataset.adSlot = '3843707081';
  ad.dataset.adFormat = 'auto';
  ad.dataset.fullWidthResponsive = 'true';
  target.appendChild(ad);
  (window.adsbygoogle = window.adsbygoogle || []).push({});
})();
