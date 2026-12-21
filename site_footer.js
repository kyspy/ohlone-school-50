(function () {
  var footer = document.getElementById('site-footer');
  if (!footer) return;
  var base = footer.getAttribute('data-base') || './';
  fetch(base + 'footer.html?v=20261221')
    .then(function (res) {
      if (!res.ok) throw new Error('Failed to load footer');
      return res.text();
    })
    .then(function (html) {
      footer.innerHTML = html.replace(/\{BASE\}/g, base);
    })
    .catch(function (err) {
      console.error(err);
    });
})();
