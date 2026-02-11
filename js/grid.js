/**
 * Grid model: 2D grid of cells. Each cell has partyA, partyB, and districtId.
 */

/**
 * Create an empty grid (all zeros, no district assigned).
 * @param {number} rows
 * @param {number} cols
 * @returns {Array<Array<{ partyA: number, partyB: number, districtId: number | null }>>}
 */
export function createEmptyGrid(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ partyA: 0, partyB: 0, districtId: null }))
  );
}

/**
 * Returns a fixed 5×5 preset grid with 13 Party A votes and 12 Party B votes total.
 * All cells start with districtId: null. Distribution: first 13 cells (row-major) have (1, 0), next 12 have (0, 1).
 * @returns {Array<Array<{ partyA: number, partyB: number, districtId: number | null }>>}
 */
/**
 * Returns a fixed 5×5 preset grid with 13 Party A votes and 12 Party B votes total.
 */
export function getPreset() {
  const rows = 5;
  const cols = 5;
  const grid = createEmptyGrid(rows, cols);
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (count < 13) {
        grid[r][c] = { partyA: 1, partyB: 0, districtId: null };
      } else {
        grid[r][c] = { partyA: 0, partyB: 1, districtId: null };
      }
      count++;
    }
  }
  return grid;
}

/**
 * Returns a 6×6 preset: 18 A, 18 B (even split).
 */
export function getPreset2() {
  const rows = 6;
  const cols = 6;
  const grid = createEmptyGrid(rows, cols);
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (count < 18) {
        grid[r][c] = { partyA: 1, partyB: 0, districtId: null };
      } else {
        grid[r][c] = { partyA: 0, partyB: 1, districtId: null };
      }
      count++;
    }
  }
  return grid;
}

/**
 * Returns a 4×4 preset: 8 A, 8 B.
 */
export function getPreset3() {
  const rows = 4;
  const cols = 4;
  const grid = createEmptyGrid(rows, cols);
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (count < 8) {
        grid[r][c] = { partyA: 1, partyB: 0, districtId: null };
      } else {
        grid[r][c] = { partyA: 0, partyB: 1, districtId: null };
      }
      count++;
    }
  }
  return grid;
}

/** Presets list for UI: { id, name, getGrid } */
export const PRESETS = [
  { id: 'default', name: 'Default (5×5)', getGrid: getPreset },
  { id: 'preset2', name: '6×6 even', getGrid: getPreset2 },
  { id: 'preset3', name: '4×4', getGrid: getPreset3 },
];

/**
 * Returns a list of district descriptors for a fixed number of districts.
 * @param {number} count - Number of districts (e.g. 4 or 7)
 * @returns {Array<{ id: number }>}
 */
export function getDefaultDistricts(count) {
  return Array.from({ length: count }, (_, i) => ({ id: i + 1 }));
}

/**
 * Sum total votes for a grid (for display and tests). Ignores district assignment.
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
