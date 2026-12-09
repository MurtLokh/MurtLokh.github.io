// Show the CV button only when the PDF has been added to assets/.
(function () {
  var link = document.getElementById('cv');
  if (!link || !window.fetch) return;
  fetch(link.getAttribute('href'), { method: 'HEAD' })
    .then(function (r) { if (r.ok) link.hidden = false; })
    .catch(function () {});
})();
