# Security Specification — Ghanwa Favorites & Playlists

## 1. Data Invariants
1. **Strict Ownership Isolation**: Every document under `/users/{userId}` and its subcollections (`favorites`, `playlists`, `tracks`) is strictly private to `request.auth.uid == userId` with verified email (`request.auth.token.email_verified == true`) on all writes.
2. **Master Gate Relational Sync**:
   - A `FavoriteSong` or `UserPlaylist` cannot be read, created, updated, or deleted unless the parent `/users/{userId}` document exists and its `ownerId == request.auth.uid`.
   - A `PlaylistTrack` cannot be read, created, updated, or deleted unless its parent `/users/{userId}/playlists/{playlistId}` document exists and its `ownerId == request.auth.uid`.
3. **Zero PII Storage**: `/users/{userId}` stores only `ownerId`, `displayName` (<= 80 chars), `createdAt`, and `updatedAt`. Emails, phone numbers, and addresses are never stored in Firestore.
4. **Immutable Identity & Creation Timestamps**: `ownerId`, `songId`, `playlistId`, and `createdAt` can never change after creation. `createdAt` must equal `request.time` on create; `updatedAt` must equal `request.time` on create and update.
5. **Bounded Types & ID Hardening**: All path IDs (`userId`, `songId`, `playlistId`) must match `^[a-zA-Z0-9_\-]+$` with length 1–128 on single-document operations. Every string has explicit `.size()` bounds; `position` is an integer in `[0, 100000]`.
6. **Zero Unbounded Arrays**: Playlist tracks are modeled as a subcollection (`tracks/{songId}`), never an array field.
7. **Rule-Side List Query Enforcement**: Every `allow list` verifies `resource.data.ownerId == request.auth.uid` (and `resource.data.playlistId == playlistId` for tracks) so client queries cannot scrape unauthorized records.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)

1. **Cross-User Identity Spoofing (Create Favorite for Another User)**
   - Target: `CREATE /users/victim_uid/favorites/el-bakht` as `attacker_uid`
   - Payload: `{"songId":"el-bakht","ownerId":"attacker_uid","position":0,"createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
2. **Owner Field Spoofing Inside Own Path**
   - Target: `CREATE /users/attacker_uid/playlists/pl-1` as `attacker_uid`
   - Payload: `{"ownerId":"victim_uid","name":"Spoofed","description":"","createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
3. **Shadow Field Injection ("Ghost Field") on Playlist Create**
   - Target: `CREATE /users/attacker_uid/playlists/pl-2` as `attacker_uid`
   - Payload: `{"ownerId":"attacker_uid","name":"Night Mix","description":"","isAdmin":true,"createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
4. **Shadow Field Injection on Favorite Update**
   - Target: `UPDATE /users/attacker_uid/favorites/el-bakht` as `attacker_uid`
   - Payload: `{"position":2,"updatedAt":"<serverTimestamp>","role":"superadmin"}`
5. **Unverified Email Write Bypass**
   - Target: `CREATE /users/unverified_uid/favorites/el-bakht` with `email_verified: false`
   - Payload: `{"songId":"el-bakht","ownerId":"unverified_uid","position":0,"createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
6. **Orphaned Track Write (Non-Existent Parent Playlist)**
   - Target: `CREATE /users/attacker_uid/playlists/ghost-playlist/tracks/el-bakht` as `attacker_uid`
   - Payload: `{"songId":"el-bakht","playlistId":"ghost-playlist","ownerId":"attacker_uid","position":0,"createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
7. **Path ID Poisoning (Invalid Characters / Oversized ID)**
   - Target: `CREATE /users/attacker_uid/playlists/bad$id!with*chars/tracks/el-bakht`
   - Payload: `{"songId":"el-bakht","playlistId":"bad$id!with*chars","ownerId":"attacker_uid","position":0,"createdAt":"<serverTimestamp>","updatedAt":"<serverTimestamp>"}`
8. **Value Poisoning — Oversized Playlist Description (> 240 chars)**
   - Target: `UPDATE /users/attacker_uid/playlists/pl-1` as `attacker_uid`
   - Payload: `{"name":"Valid","description":"<300-char-string>","updatedAt":"<serverTimestamp>"}`
9. **Value Poisoning — Invalid Type for `position` (String / Negative Int)**
   - Target: `UPDATE /users/attacker_uid/favorites/el-bakht` as `attacker_uid`
   - Payload: `{"position":-5,"updatedAt":"<serverTimestamp>"}`
10. **Immutable Field Tampering (`createdAt` Backdating on Update)**
    - Target: `UPDATE /users/attacker_uid/playlists/pl-1` as `attacker_uid`
    - Payload: `{"name":"Renamed","createdAt":"2020-01-01T00:00:00Z","updatedAt":"<serverTimestamp>"}`
11. **Client-Forged Timestamp on Create**
    - Target: `CREATE /users/attacker_uid/playlists/pl-3` as `attacker_uid`
    - Payload: `{"ownerId":"attacker_uid","name":"Backdated","description":"","createdAt":"2020-01-01T00:00:00Z","updatedAt":"2020-01-01T00:00:00Z"}`
12. **Cross-User Blanket List Scraping**
    - Target: `LIST /users/victim_uid/favorites` as `attacker_uid`
    - Payload: Query without owner match against another user's subcollection.
