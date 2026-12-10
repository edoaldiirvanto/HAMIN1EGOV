# ENTITY RELATIONSHIP DIAGRAM (ERD)

```mermaid
erDiagram
    REGIONS ||--o{ DISTRICTS : has
    DISTRICTS ||--o{ VILLAGES : has
    USERS ||--o{ USER_ASSIGNMENTS : assigned
    ROLES ||--o{ USER_ASSIGNMENTS : grants
    ROLES ||--o{ ROLE_PERMISSIONS : has
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : mapped
    VILLAGES ||--o{ CITIZENS : resides
    CITIZENS ||--o{ APPLICATIONS : submits
    SERVICE_TYPES ||--o{ APPLICATIONS : categorizes
    APPLICATIONS ||--o{ APPLICATION_STEPS : tracks
    APPLICATIONS ||--o{ STATUS_HISTORY : logs
    APPLICATIONS ||--o{ DOCUMENTS : attaches
    DOCUMENTS ||--o{ DOCUMENT_VERSIONS : versions
    APPLICATIONS ||--o{ APPROVALS : reviewed_by
    USERS ||--o{ AUDIT_LOGS : performs
```
