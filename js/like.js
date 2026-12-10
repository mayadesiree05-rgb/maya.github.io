(function () {
  var KEY = "likes";

  function read() {
    try {
      var n = parseInt(localStorage.getItem(KEY), 10);
      return n > 0 ? n : 0;
    } catch (e) { return 0; }
  }

  function write(n) {
    try { localStorage.setItem(KEY, String(n)); } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    var wrap = document.getElementById("like");
    var btn = document.getElementById("like-btn");
    var count = document.getElementById("like-count");
    if (!wrap || !btn || !count) return;

    var n = read();
    count.textContent = n;
    wrap.hidden = false;

    btn.addEventListener("click", function () {
      n += 1;
      count.textContent = n;
      write(n);
    });
  });
})();
