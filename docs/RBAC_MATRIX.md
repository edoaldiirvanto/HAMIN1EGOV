# RBAC MATRIX — LACAKDESA PEMDA EDITION

| Permission | SUPER_ADMIN | PEMDA_ADMIN | DISTRICT_ADMIN | VILLAGE_HEAD | VILLAGE_SECRETARY | VILLAGE_OPERATOR | CITIZEN |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `application.view` | ✅ | ✅ (Region) | ✅ (District) | ✅ (Village) | ✅ (Village) | ✅ (Village) | ✅ (Own) |
| `application.create` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| `application.verify` | ✅ | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| `application.approve` | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| `application.update_status` | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| `document.view` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (Own) |
| `document.download` | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| `report.view` / `export` | ✅ | ✅ | ✅ (View) | ✅ (View) | ✅ (View) | ❌ | ❌ |
| `user.manage` / `role.assign` | ✅ | ✅ (Manage) | ❌ | ❌ | ❌ | ❌ | ❌ |
| `audit.view` | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
