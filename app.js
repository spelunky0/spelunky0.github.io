// 스크린샷 라이트박스 — 스크롤 위치를 바꾸지 않는 방식
(function () {
  var box;

  function ensureBox() {
    if (box) return box;
    box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML =
      '<span class="lb-close" role="button" aria-label="닫기">✕</span>' +
      '<img alt="">';
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lb-close')) close();
    });
    document.body.appendChild(box);
    return box;
  }

  function open(src, alt) {
    var b = ensureBox();
    var img = b.querySelector('img');
    img.src = src;
    img.alt = alt || '';
    b.classList.add('open');
    document.documentElement.style.overflow = 'hidden'; // 배경 스크롤 잠금(위치 유지)
  }

  function close() {
    if (!box) return;
    box.classList.remove('open');
    document.documentElement.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.shot') : null;
    if (!t) return;
    e.preventDefault(); // 해시 이동(스크롤 점프) 차단
    var thumb = t.querySelector('img');
    open(t.getAttribute('href'), thumb ? thumb.alt : '');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
