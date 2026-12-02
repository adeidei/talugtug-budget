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
    places: [{ label: 'Talugtug', region: 'III' }],
    districts: ['leg:nueva-ecija:2nd'],
    exclude: [],
  },
  reporting: { enabled: false },
});
