# Security Specification & Red-Team Payloads — Abdi Negara

## 1. Data Invariants
1. **Default-Deny Catch-All**: All unmatched paths are rejected (`allow read, write: if false`).
2. **Email Verification Mandate**: Every authenticated write/read relies on `request.auth.token.email_verified == true`.
3. **Self-Registration Guard**: A user creating `/users/{uid}` may only create their own document (`uid == request.auth.uid`), with `licenseTier: 'free'`, `licenseStatus: 'active'`, `licenseDurationDays: 0`, `licenseExpiresAt: null`, `createdAt == request.time`, and `updatedAt == request.time`.
4. **Privilege Escalation Prevention**: Non-admin users updating `/users/{uid}` may only alter `displayName`, `photoURL`, `whatsapp`, `targetTrack`, `updatedBy`, and `updatedAt`. They can NEVER alter `licenseTier`, `licenseStatus`, `licenseDurationDays`, `licenseExpiresAt`, `licenseNote`, `uid`, `email`, or `createdAt`.
5. **PII Isolation**: Only the owner (`uid == request.auth.uid`) or a verified admin (`isAdmin()`) can `get` `/users/{uid}`. Only `isAdmin()` can `list` `/users`.
6. **Admin Role Isolation**: Only `isAdmin()` can create/delete `/admins/{adminId}` or write `/licenseGrants/{grantId}` or approve/reject `/licenseRequests/{requestId}`.
7. **Query Enforcement**: Non-admin `list` on `/licenseRequests` MUST constrain `resource.data.userId == request.auth.uid`. Non-admin `list` on `/licenseGrants` MUST constrain `resource.data.email == request.auth.token.email.lower()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Self-Upgrade Paid Spoof (`create /users/{uid}`)**: `{ uid, licenseTier: 'paid', licenseDurationDays: 365 }` by non-admin -> DENIED.
2. **Self-Upgrade on Update (`update /users/{uid}`)**: `{ licenseTier: 'paid' }` via `affectedKeys` check -> DENIED.
3. **Shadow Ghost Field (`create /users/{uid}`)**: Valid user fields + `{ isAdmin: true }` -> DENIED by `hasOnly(...)`.
4. **PII Cross-Read (`get /users/{otherUid}`)**: User A tries to read User B's document containing email & WhatsApp -> DENIED.
5. **Blanket User Scraping (`list /users`)**: Non-admin queries `/users` -> DENIED.
6. **Unverified Admin Email Spoof**: Token has `email: 'sungdigit@gmail.com'` with `email_verified: false` -> DENIED.
7. **Self-Admin Escalation (`create /admins/{uid}`)**: Non-admin attempts to add own UID to `/admins` -> DENIED.
8. **Fake Timestamp Injection (`create /licenseRequests/{id}`)**: Client supplies past `createdAt` (`!= request.time`) -> DENIED.
9. **Pre-Approved Request Bypass (`create /licenseRequests/{id}`)**: User submits `{ status: 'approved' }` directly -> DENIED (`status == 'pending'` required).
10. **Amount Tampering (`create /licenseRequests/{id}`)**: User submits `{ amountIdr: 0 }` -> DENIED (`amountIdr == 67000` required).
11. **Grant Hijack (`create /licenseGrants/{id}`)**: Non-admin creates a paid grant for their own email -> DENIED.
12. **ID Poisoning (`create /users/bad..id!with$chars`)**: Oversized or invalid characters in document ID -> DENIED by `isValidId()`.
