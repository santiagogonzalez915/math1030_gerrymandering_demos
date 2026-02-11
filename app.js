import { getPreset, getDefaultDistricts, PRESETS } from './js/grid.js';
import { getResults } from './js/election.js';
import { areAllDistrictsContiguous } from './js/contiguity.js';
import { renderGrid, renderResults } from './js/view.js';

// Smoke test
function add(a, b) {
  return a + b;
}
console.assert(add(1, 2) === 3, 'Smoke test: add(1, 2) should be 3');

// State
const DISTRICT_COUNT = 4;
let currentPresetId = 'default';
let grid = getPreset();
let districts = getDefaultDistricts(DISTRICT_COUNT);
let currentDistrictId = 1;

const app = document.getElementById('app');
if (!app) throw new Error('app container not found');

// Build UI structure: status (optional), controls placeholder, totals+grid, results
const instructions = document.createElement('p');
instructions.className = 'instructions';
instructions.textContent =
  'Select a district, then click cells to assign them. See how the same votes produce different seat outcomes.';
app.appendChild(instructions);

const controlsEl = document.createElement('div');
controlsEl.className = 'controls';
app.appendChild(controlsEl);

const presetLabel = document.createElement('label');
presetLabel.textContent = 'Preset: ';
presetLabel.htmlFor = 'preset-select';
const presetSelect = document.createElement('select');
presetSelect.id = 'preset-select';
PRESETS.forEach((p) => {
  const opt = document.createElement('option');
  opt.value = p.id;
  opt.textContent = p.name;
  presetSelect.appendChild(opt);
});
controlsEl.appendChild(presetLabel);
controlsEl.appendChild(presetSelect);

const resetBtn = document.createElement('button');
resetBtn.type = 'button';
resetBtn.textContent = 'Reset';
controlsEl.appendChild(resetBtn);

const districtLabel = document.createElement('span');
districtLabel.textContent = ' District: ';
controlsEl.appendChild(districtLabel);

const districtButtons = [];
for (let i = 1; i <= DISTRICT_COUNT; i++) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = String(i);
  btn.dataset.districtId = String(i);
  if (i === 1) btn.classList.add('active');
  controlsEl.appendChild(btn);
  districtButtons.push(btn);
}

const gridContainer = document.createElement('div');
gridContainer.className = 'grid-container';
app.appendChild(gridContainer);

const resultsEl = document.createElement('p');
resultsEl.className = 'results';
app.appendChild(resultsEl);

const contiguityEl = document.createElement('p');
contiguityEl.className = 'contiguity';
app.appendChild(contiguityEl);

function refreshUI() {
  renderGrid(gridContainer, grid);
  const results = getResults(grid, districts.map((d) => d.id));
  renderResults(resultsEl, results);
  const districtIds = districts.map((d) => d.id);
  const contiguous = areAllDistrictsContiguous(grid, districtIds);
  contiguityEl.textContent = `Districts contiguous: ${contiguous ? 'yes' : 'no'}`;
  districtButtons.forEach((btn) => {
    const id = Number(btn.dataset.districtId);
    btn.classList.toggle('active', id === currentDistrictId);
  });
}

// Preset change: load new grid, clear assignments
presetSelect.addEventListener('change', () => {
  currentPresetId = presetSelect.value;
  const preset = PRESETS.find((p) => p.id === currentPresetId);
  if (preset) {
    grid = preset.getGrid();
    refreshUI();
  }
});

// Reset: clear all district assignments
resetBtn.addEventListener('click', () => {
  for (const row of grid) {
    for (const cell of row) {
      cell.districtId = null;
    }
  }
  refreshUI();
});

// District selector: set current district
controlsEl.querySelectorAll('button[data-district-id]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentDistrictId = Number(btn.dataset.districtId);
    refreshUI();
  });
});

function assignCellAt(r, c) {
  if (Number.isInteger(r) && Number.isInteger(c) && grid[r] && grid[r][c]) {
    grid[r][c].districtId = currentDistrictId;
    refreshUI();
  }
}

// Click on grid cell: assign to current district
gridContainer.addEventListener('click', (e) => {
  const cell = e.target.closest('.grid-cell');
  if (!cell) return;
  assignCellAt(Number(cell.dataset.row), Number(cell.dataset.col));
});

// Keyboard: Enter or Space on focused grid cell assigns it
gridContainer.addEventListener('keydown', (e) => {
  const cell = e.target.closest('.grid-cell');
  if (!cell || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault();
  assignCellAt(Number(cell.dataset.row), Number(cell.dataset.col));
});

// Initial render
refreshUI();

console.log('loaded');
