(function () {
  'use strict';

  // Show the live attribute values under each field (readouts are aria-hidden).
  function updateReadout(letter) {
    var input = document.getElementById('field-' + letter);
    var readout = document.getElementById('readout-' + letter);
    var invalid = input.getAttribute('aria-invalid');
    var describedby = input.getAttribute('aria-describedby');
    readout.textContent =
      'aria-invalid: ' + (invalid === null ? '(absent)' : '"' + invalid + '"') +
      ' | aria-describedby: ' + (describedby === null ? '(absent)' : '"' + describedby + '"');
  }

  ['a', 'b', 'c', 'd'].forEach(updateReadout);

  var fieldC = document.getElementById('field-c');
  document.getElementById('set-c').addEventListener('click', function () {
    fieldC.setAttribute('aria-invalid', 'true');
    fieldC.setAttribute('aria-describedby', 'desc-c');
    updateReadout('c');
  });
  document.getElementById('clear-c').addEventListener('click', function () {
    fieldC.removeAttribute('aria-invalid');
    fieldC.removeAttribute('aria-describedby');
    updateReadout('c');
  });

  var fieldD = document.getElementById('field-d');
  var descD = document.getElementById('desc-d');
  document.getElementById('set-d').addEventListener('click', function () {
    fieldD.setAttribute('aria-invalid', 'true');
    descD.textContent = 'Error D: enter a valid postcode.';
    updateReadout('d');
  });
  document.getElementById('clear-d').addEventListener('click', function () {
    fieldD.removeAttribute('aria-invalid');
    descD.textContent = '';
    updateReadout('d');
  });
})();
