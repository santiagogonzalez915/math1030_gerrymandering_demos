/**
 * Election math: per-district totals and seat counts.
 * Unassigned cells (districtId === null) are excluded from all district totals.
 * Tie in a district: no seat awarded to either party.
 */

/**
 * Compute per-district vote totals and seat counts.
 * @param {Array<Array<{ partyA: number, partyB: number, districtId: number | null }>>} grid
 * @param {Array<number>} districtIds - List of district ids to include (e.g. [1, 2, 3, 4])
 * @returns {{ districtResults: Array<{ districtId: number, votesA: number, votesB: number, winner: 'A' | 'B' | null }>, seatCountA: number, seatCountB: number }}
 */
export function getResults(grid, districtIds) {
  const districtResults = districtIds.map((id) => ({
    districtId: id,
    votesA: 0,
    votesB: 0,
    winner: null,
  }));

  for (const row of grid) {
    for (const cell of row) {
      if (cell.districtId == null) continue;
      const dr = districtResults.find((d) => d.districtId === cell.districtId);
      if (dr) {
        dr.votesA += cell.partyA;
        dr.votesB += cell.partyB;
      }
    }
  }

  for (const dr of districtResults) {
    if (dr.votesA > dr.votesB) dr.winner = 'A';
    else if (dr.votesB > dr.votesA) dr.winner = 'B';
    // tie: winner stays null, no seat
  }

  const seatCountA = districtResults.filter((d) => d.winner === 'A').length;
  const seatCountB = districtResults.filter((d) => d.winner === 'B').length;

  return { districtResults, seatCountA, seatCountB };
}
