# TESTING STRATEGY — PHASE 1

1. **Unit & Security Tests (`npm run test`):**
   - `src/lib/__tests__/validation.test.ts` (6 tests)
   - `src/server/__tests__/rbac-security.test.ts` (6 tests: cross-village, cross-district, citizen isolation, privilege escalation, scrypt/session tampering, login rate limit)
2. **Integration Tests:**
   - `src/lib/__tests__/store.integration.test.tsx` (3 tests)
3. **CI/CD:** Otomatis dijalankan oleh `.github/workflows/ci.yml` pada setiap push dan pull request ke `main`.
