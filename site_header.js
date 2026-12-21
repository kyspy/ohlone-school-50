(function () {
  var header = document.getElementById('site-header');
  if (!header) return;
  var base = header.getAttribute('data-base') || './';
  fetch(base + 'header.html?v=20261221')
    .then(function (res) {
      if (!res.ok) throw new Error('Failed to load header');
      return res.text();
    })
    .then(function (html) {
      header.innerHTML = html.replace(/\{BASE\}/g, base);
    })
    .catch(function (err) {
      console.error(err);
    });
})();
