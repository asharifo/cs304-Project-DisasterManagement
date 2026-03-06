// TODO: Install and configure the `oracledb` package when wiring real DB access.
// TODO: Create a singleton Oracle connection pool and expose acquire/release helpers.
// TODO: Ensure every query uses bind variables (no direct string interpolation).

let pool = null;

export async function initOraclePool() {
  // TODO: Initialize Oracle pool with credentials from env.js.
  // Example target: pool = await oracledb.createPool({...})
  return pool;
}

export function getOraclePool() {
  // TODO: Return initialized pool and throw if pool is not ready.
  return pool;
}
