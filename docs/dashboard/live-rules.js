const form = document.querySelector('#rule-form');
const result = document.querySelector('#rule-result');
const suite = document.querySelector('#run-boundaries');
const summary = document.querySelector('#boundary-summary');
const table = document.querySelector('#boundary-results');
const body = table.querySelector('tbody');

const cases = [
  ['name', ' ข้าวผัด ', 'ข้าวผัด'],
  ['name', '   ', null],
  ['price', '0', 0],
  ['price', '120.50', 120.5],
  ['price', '-0.01', null],
  ['price', 'NaN', null],
  ['price', 'Infinity', null],
  ['people', '1', 1],
  ['people', '1.5', null],
  ['people', '2147483647', 2147483647],
  ['people', '2147483648', null],
];

function evaluate(rule, input) {
  if (typeof window.foodTrackerEvaluateRule !== 'function') {
    throw new Error('The compiled Dart rules could not load. Reload the page and try again.');
  }
  return JSON.parse(window.foodTrackerEvaluateRule(rule, input));
}

function display(value) {
  return value === null ? 'Rejected' : JSON.stringify(value);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  try {
    const value = evaluate(fields.get('rule'), fields.get('input'));
    result.textContent = value === null ? 'Rejected by Dart' : `Accepted by Dart · ${display(value)}`;
    result.dataset.tone = value === null ? 'failure' : 'success';
  } catch (error) {
    result.textContent = error.message;
    result.dataset.tone = 'failure';
  }
});

suite.addEventListener('click', () => {
  try {
    let passed = 0;
    body.replaceChildren(...cases.map(([rule, input, expected]) => {
      const actual = evaluate(rule, input);
      const ok = actual === expected;
      if (ok) passed++;
      const row = document.createElement('tr');
      for (const value of [rule, JSON.stringify(input), display(expected), display(actual), ok ? 'Pass' : 'Fail']) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      }
      row.lastElementChild.dataset.result = ok ? 'success' : 'failure';
      return row;
    }));
    table.hidden = false;
    summary.textContent = `${passed} of ${cases.length} cases passed in this browser.`;
  } catch (error) {
    table.hidden = true;
    summary.textContent = error.message;
  }
});
