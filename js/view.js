/**
 * View: render grid and totals. Read-only display; no click handlers here.
 */
import { getGridTotals } from './grid.js';

/**
 * Render the grid and totals into the given container.
 * @param {HTMLElement} container
 * @param {Array<Array<{ partyA: number, partyB: number, districtId: number | null }>>} grid
 */
export function renderGrid(container, grid) {
  container.innerHTML = '';

  const totals = getGridTotals(grid);
  const totalsEl = document.createElement('p');
  totalsEl.className = 'totals';
  totalsEl.textContent = `Party A votes / Party B votes — Total: A = ${totals.totalA}, B = ${totals.totalB}`;
  container.appendChild(totalsEl);

  const gridWrap = document.createElement('div');
  gridWrap.className = 'grid-wrap';
  gridWrap.setAttribute('role', 'grid');
  gridWrap.setAttribute('aria-label', 'Voting grid');

  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    const rowEl = document.createElement('div');
    rowEl.className = 'grid-row';
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];
      const cellEl = document.createElement('div');
      cellEl.className = 'grid-cell';
      cellEl.dataset.row = String(r);
      cellEl.dataset.col = String(c);
      if (cell.districtId != null) {
        cellEl.classList.add(`district-${cell.districtId}`);
      }
      cellEl.textContent = `${cell.partyA} / ${cell.partyB}`;
      cellEl.setAttribute('role', 'gridcell');
      cellEl.setAttribute('tabindex', '0');
      rowEl.appendChild(cellEl);
    }
    gridWrap.appendChild(rowEl);
  }
  container.appendChild(gridWrap);
}

/**
 * Update only the results section (seats and optional per-district breakdown).
 * @param {HTMLElement} container - element that holds the results paragraph
 * @param {{ seatCountA: number, seatCountB: number, districtResults?: Array<{ districtId: number, winner: string | null }> }} results
 */
export function renderResults(container, results) {
  let html = `Seats: A – ${results.seatCountA}, B – ${results.seatCountB}`;
  if (results.districtResults && results.districtResults.length > 0) {
    const parts = results.districtResults.map(
      (d) => `D${d.districtId}: ${d.winner ?? '–'}`
    );
    html += ' — ' + parts.join(', ');
  }
  container.textContent = html;
}
