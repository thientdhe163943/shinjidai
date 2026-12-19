/* Menu chung (#sj-header).
 * - Trang rộng cố định (trang chủ, tin tức…) bị điện thoại thu nhỏ cả trang:
 *   phóng riêng thanh menu về cỡ thật để chữ đọc được.
 * - Màn hình hẹp: gom menu vào nút ☰. */
(function () {
  var h = document.getElementById('sj-header');
  if (!h) return;
  var btn = h.querySelector('.sj-burger');
  // khoảng trống giữ chỗ dưới thanh menu cố định
  var space = document.createElement('div');
  space.className = 'sj-header-space';
  h.parentNode.insertBefore(space, h.nextSibling);

  function fit() {
    var vv = window.visualViewport, s = vv ? vv.scale : 1;
    if (!(s > 0) || s > 1) s = 1;
    var z = s < 0.95 ? 1 / s : 1;
    h.style.zoom = z === 1 ? '' : z;
    // bề rộng thanh menu tính theo cỡ chữ thật
    var w = h.getBoundingClientRect().width * s;
    var compact = w < 900;
    h.classList.toggle('sj-compact', compact);
    if (!compact) setOpen(false);
    space.style.height = (h.getBoundingClientRect().height) + 'px';
    // chân trang chung: cùng cách phóng cỡ, xếp cột khi hẹp
    var ft = document.getElementById('sj-footer');
    if (ft) {
      ft.style.zoom = z === 1 ? '' : z;
      ft.classList.toggle('sjf-compact', ft.getBoundingClientRect().width * s < 760);
    }
  }
  function setOpen(open) {
    h.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function () { setOpen(!h.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && h.classList.contains('is-open')) { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (h.classList.contains('is-open') && !h.contains(e.target)) setOpen(false);
  });

  fit();
  document.addEventListener('DOMContentLoaded', fit);
  window.addEventListener('load', fit);
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 100); });
})();
