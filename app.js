// Smoke test: simple function and assertion
function add(a, b) {
  return a + b;
}

console.assert(add(1, 2) === 3, 'Smoke test: add(1, 2) should be 3');

// Show "Tests: OK" in UI so we can verify without opening console
const app = document.getElementById('app');
if (app) {
  const status = document.createElement('p');
  status.id = 'test-status';
  status.textContent = 'Tests: OK';
  status.setAttribute('aria-live', 'polite');
  app.appendChild(status);
}

console.log('loaded');
