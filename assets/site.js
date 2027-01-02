/* معرّف Google Analytics: ضع الرقم بين علامتي الاقتباس، مثل 'G-XXXXXXXXXX'، لتفعيل إحصاء الزيارات في الموقع كله. */
const ANALYTICS_ID = '';

if (ANALYTICS_ID && location.hostname === 'abdulhassan-alzubaidi.github.io') {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS_ID;
  document.head.append(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ANALYTICS_ID);
}

/* نسخ الاستشهاد والبريد */
document.querySelectorAll('[data-copy]').forEach(function (b) {
  const label = b.textContent;
  b.addEventListener('click', function () {
    navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent.trim()).then(function () {
      b.textContent = b.dataset.done || 'نُسخ الاستشهاد';
      setTimeout(function () { b.textContent = label; }, 1800);
    });
  });
});

/* محتويات الصفحة: مطوية على الهاتف، وتُظهر موضع القارئ على الحاسوب */
const toc = document.querySelector('.toc');
if (toc) {
  if (matchMedia('(max-width:60rem)').matches) toc.open = false;
  const links = new Map();
  toc.querySelectorAll('a').forEach(function (a) {
    const t = document.getElementById(a.hash.slice(1));
    if (t) links.set(t, a);
  });
  const marks = Array.from(links.keys());
  const column = toc.closest('.margin');
  let queued = false, last = null;
  const mark = function () {
    queued = false;
    let now = null;
    for (const m of marks) if (m.getBoundingClientRect().top < 160) now = m;
    if (now === last) return;
    last = now;
    links.forEach(function (a, m) { a.classList.toggle('on', m === now); });
    if (now && column.scrollHeight > column.clientHeight) column.scrollTop = links.get(now).offsetTop - column.clientHeight / 2;
  };
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
}
