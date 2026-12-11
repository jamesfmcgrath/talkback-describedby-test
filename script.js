(function () {
  'use strict';

  var fieldNames = {
    a: 'First name', b: 'Last name', c: 'Town', d: 'Postcode',
    e: 'Age', f: 'Quantity'
  };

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

  ['a', 'b', 'c', 'd', 'e', 'f'].forEach(updateReadout);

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

  // E and F: the error paragraph is created and inserted at the moment the
  // attributes are set, the way a conditionally rendered React error is.
  // E adds aria-live and aria-atomic to the paragraph; F does not.
  function wireInserted(letter, live, text) {
    var field = document.getElementById('field-' + letter);
    var wrap = document.getElementById('wrap-' + letter);
    var upper = letter.toUpperCase();

    function removeError() {
      var existing = document.getElementById('desc-' + letter);
      if (existing) {
        existing.parentNode.removeChild(existing);
      }
    }

    document.getElementById('set-' + letter).addEventListener('click', function () {
      removeError();
      field.setAttribute('aria-describedby', 'desc-' + letter);
      field.setAttribute('aria-invalid', 'true');
      var error = document.createElement('p');
      error.id = 'desc-' + letter;
      if (live) {
        error.setAttribute('aria-live', 'polite');
        error.setAttribute('aria-atomic', 'true');
      }
      var prefix = document.createElement('span');
      prefix.className = 'visually-hidden';
      prefix.textContent = 'Error:';
      error.appendChild(prefix);
      error.appendChild(document.createTextNode(' ' + text));
      wrap.appendChild(error);
      announce(letter, 'Error set on field ' + upper + '. ' + updateReadout(letter));
    });
    document.getElementById('clear-' + letter).addEventListener('click', function () {
      removeError();
      field.removeAttribute('aria-describedby');
      field.setAttribute('aria-invalid', 'false');
      announce(letter, 'Field ' + upper + ' cleared. ' + updateReadout(letter));
    });
  }

  wireInserted('e', true, 'Error E: enter an age between 18 and 99.');
  wireInserted('f', false, 'Error F: enter a quantity between 1 and 10.');
})();
