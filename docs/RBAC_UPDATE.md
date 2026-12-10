# RBAC UPDATE — PROVINSI LAMPUNG

Pembatasan akses wilayah pada `src/server/rbac.ts` tetap berlaku penuh:
- `PEMDA_ADMIN`: Terbatas pada `regionId` yang ditugaskan.
- `DISTRICT_ADMIN`: Terbatas pada `districtId` yang ditugaskan.
- `VILLAGE_HEAD`, `VILLAGE_SECRETARY`, `VILLAGE_OPERATOR`: Terbatas pada `villageId` masing-masing.
- `CITIZEN`: Terbatas pada `citizenId` miliknya sendiri.
