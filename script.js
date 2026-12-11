(function () {
  'use strict';

  var fieldNames = { a: 'First name', b: 'Last name', c: 'Town', d: 'Postcode' };

  function describeValue(value) {
    return value === null ? 'not set' : '"' + value + '"';
  }

  // Show the current attribute values under each field. The readouts are
  // plain text, readable by a screen reader as a separate swipe stop.
  function updateReadout(letter) {
    var input = document.getElementById('field-' + letter);
    var readout = document.getElementById('readout-' + letter);
    readout.textContent =
      fieldNames[letter] + ' field attributes: aria-invalid ' +
      describeValue(input.getAttribute('aria-invalid')) +
      '; aria-describedby ' +
      describeValue(input.getAttribute('aria-describedby')) + '.';
    return readout.textContent;
  }

  // Announce the result of a button press through the section's status
  // region. The region is emptied first so a repeated message is read again.
  function announce(letter, message) {
    var status = document.getElementById('status-' + letter);
    status.textContent = '';
    window.setTimeout(function () {
      status.textContent = message;
    }, 100);
  }

  ['a', 'b', 'c', 'd'].forEach(updateReadout);

  var fieldC = document.getElementById('field-c');
  document.getElementById('set-c').addEventListener('click', function () {
    fieldC.setAttribute('aria-invalid', 'true');
    fieldC.setAttribute('aria-describedby', 'desc-c');
    announce('c', 'Error set on field C. ' + updateReadout('c'));
  });
  document.getElementById('clear-c').addEventListener('click', function () {
    fieldC.removeAttribute('aria-invalid');
    fieldC.removeAttribute('aria-describedby');
    announce('c', 'Field C cleared. ' + updateReadout('c'));
  });

  var fieldD = document.getElementById('field-d');
  var descD = document.getElementById('desc-d');
  document.getElementById('set-d').addEventListener('click', function () {
    fieldD.setAttribute('aria-invalid', 'true');
    descD.textContent = 'Error D: enter a valid postcode.';
    announce('d', 'Error set on field D. ' + updateReadout('d'));
  });
  document.getElementById('clear-d').addEventListener('click', function () {
    fieldD.removeAttribute('aria-invalid');
    descD.textContent = '';
    announce('d', 'Field D cleared. ' + updateReadout('d'));
  });
})();
