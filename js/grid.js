/**
 * Grid model: 2D grid of cells. Each cell has partyA and partyB vote counts.
 * No district assignment in this module (Phase 2).
 */

/**
 * Create an empty grid (all zeros).
 * @param {number} rows
 * @param {number} cols
 * @returns {Array<Array<{ partyA: number, partyB: number }>>}
 */
export function createEmptyGrid(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ partyA: 0, partyB: 0 }))
  );
}

/**
 * Returns a fixed 5×5 preset grid with 13 Party A votes and 12 Party B votes total.
 * Distribution: first 13 cells (row-major) have (1, 0), next 12 have (0, 1).
 * @returns {Array<Array<{ partyA: number, partyB: number }>>}
 */
export function getPreset() {
  const rows = 5;
  const cols = 5;
  const grid = createEmptyGrid(rows, cols);
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (count < 13) {
        grid[r][c] = { partyA: 1, partyB: 0 };
      } else {
        grid[r][c] = { partyA: 0, partyB: 1 };
      }
      count++;
    }
  }
  return grid;
}

/**
 * Sum total votes for a grid (for display and tests).
 * @param {Array<Array<{ partyA: number, partyB: number }>>} grid
 * @returns {{ totalA: number, totalB: number }}
 */
export function getGridTotals(grid) {
  let totalA = 0;
  let totalB = 0;
  for (const row of grid) {
    for (const cell of row) {
      totalA += cell.partyA;
      totalB += cell.partyB;
    }
  }
  return { totalA, totalB };
}
