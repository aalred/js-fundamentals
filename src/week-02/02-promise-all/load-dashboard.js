import { promiseAll } from './promise-all.js';

/**
 * Loads everything the booking dashboard needs for a tenant, in parallel.
 * `api` is injected so the tests can control timing and failures.
 */
export async function loadDashboard(tenantId, api) {
  const [tenant, services, bookings] = await promiseAll([
    api.getTenant(tenantId),
    api.getServices(tenantId),
    api.getTodayBookings(tenantId),
  ]);
  return { tenant, services, bookings };
}
