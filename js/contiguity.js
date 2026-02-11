/**
 * Contiguity check: a district is contiguous if all its cells form one connected region (4-neighbors).
 */

/**
 * Get 4-neighbor indices (row, col) for a cell. Does not check bounds.
 * @param {number} rows
 * @param {number} cols
 * @param {number} r
 * @param {number} c
 * @returns {Array<[number, number]>}
 */
function getNeighbors(rows, cols, r, c) {
  const out = [];
  if (r > 0) out.push([r - 1, c]);
  if (r < rows - 1) out.push([r + 1, c]);
  if (c > 0) out.push([r, c - 1]);
  if (c < cols - 1) out.push([r, c + 1]);
  return out;
}

/**
 * Check if the set of cells with the given districtId is contiguous (4-connected).
 * @param {Array<Array<{ districtId: number | null }>>} grid
 * @param {number} districtId
 * @returns {boolean}
 */
export function isDistrictContiguous(grid, districtId) {
  const rows = grid.length;
  if (rows === 0) return true;
  const cols = grid[0].length;

  let start = null;
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].districtId === districtId) {
        if (start == null) start = [r, c];
        count++;
      }
    }
  }
  if (count <= 1) return true;
  if (start == null) return true;

  const visited = new Set();
  const queue = [[start[0], start[1]]];
  visited.add(`${start[0]},${start[1]}`);

  while (queue.length > 0) {
    const [r, c] = queue.shift();
    for (const [nr, nc] of getNeighbors(rows, cols, r, c)) {
      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;
      if (grid[nr][nc].districtId !== districtId) continue;
      visited.add(key);
      queue.push([nr, nc]);
    }
  }

  return visited.size === count;
}

/**
 * Check if all given districts are contiguous. Districts with no cells are considered contiguous.
 * @param {Array<Array<{ districtId: number | null }>>} grid
 * @param {Array<number>} districtIds
 * @returns {boolean}
 */
export function areAllDistrictsContiguous(grid, districtIds) {
  for (const id of districtIds) {
    if (!isDistrictContiguous(grid, id)) return false;
  }
  return true;
}
