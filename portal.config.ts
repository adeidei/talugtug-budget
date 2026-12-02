/**
 * Budget transparency portal for Talugtug, Nueva Ecija.
 * Check the scope against the live API with `npm run check -- --verbose`.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'talugtug',
  kind: 'municipality',
  name: 'Talugtug Budget Transparency Portal',
  shortName: 'Talugtug',
  siteUrl: 'https://talugtug-budget.vercel.app',
  operator: { name: 'Independent community project' },
  scope: {
    // Match Talugtug by name without importing the district office's whole ledger.
    // Some 2020–2026 titles spell the town "Talugtog". That spelling is also a barangay
    // in Solsona, Ilocos Norte, so those lines are excluded below.
    places: [
      { label: 'Talugtug', region: 'III' },
      { label: 'Talugtug (spelled "Talugtog")', q: 'Talugtog', region: 'III' },
    ],
    districts: ['leg:nueva-ecija:2nd'],
    exclude: [
      {
        key: 'gaa:18-001|completion of the construction of multipurpose bldg brgy talugtog solsona ilocos norte',
        reason: 'The published title places this project in Barangay Talugtog, Solsona, Ilocos Norte.',
      },
      {
        key: 'gaa:18-001|construction of multipurpose buildings covered court barangay talugtog solsona ilocos norte',
        reason: 'The published title places this project in Barangay Talugtog, Solsona, Ilocos Norte.',
      },
      {
        key: 'gaa:18-001|construction of talugtog to manalpac road barangay manalpac solsona ilocos norte',
        reason: 'The published title places this project in Barangay Talugtog, Solsona, Ilocos Norte.',
      },
    ],
  },
  reporting: { enabled: false },
});
