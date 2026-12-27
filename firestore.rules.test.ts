/**
 * Security Rules Verification Specification for Ghanwa Favorites & Playlists.
 * Verifies all 12 "Dirty Dozen" adversarial payloads must be denied (PERMISSION_DENIED)
 * against firestore.rules when run with the Firebase Rules Unit Testing emulator.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  blockingRule: string;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Cross-user favorite creation',
    operation: 'create',
    path: '/users/victim_uid/favorites/el-bakht',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      songId: 'el-bakht',
      ownerId: 'attacker_uid',
      position: 0,
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isVerifiedOwner(userId) && data.ownerId == userId',
  },
  {
    id: 2,
    name: 'Owner field spoofing inside own path',
    operation: 'create',
    path: '/users/attacker_uid/playlists/pl-1',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      ownerId: 'victim_uid',
      name: 'Spoofed',
      description: '',
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidUserPlaylist: data.ownerId == request.auth.uid',
  },
  {
    id: 3,
    name: 'Shadow ghost field injection on playlist create',
    operation: 'create',
    path: '/users/attacker_uid/playlists/pl-2',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      ownerId: 'attacker_uid',
      name: 'Night Mix',
      description: '',
      isAdmin: true,
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'data.keys().hasOnly([ownerId, name, description, createdAt, updatedAt])',
  },
  {
    id: 4,
    name: 'Shadow ghost field injection on favorite update',
    operation: 'update',
    path: '/users/attacker_uid/favorites/el-bakht',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      position: 2,
      updatedAt: 'SERVER_TIMESTAMP',
      role: 'superadmin',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'incoming().diff(existing()).affectedKeys().hasOnly([position, updatedAt])',
  },
  {
    id: 5,
    name: 'Unverified email write bypass',
    operation: 'create',
    path: '/users/unverified_uid/favorites/el-bakht',
    auth: { uid: 'unverified_uid', email_verified: false },
    payload: {
      songId: 'el-bakht',
      ownerId: 'unverified_uid',
      position: 0,
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isVerifiedUser() requires request.auth.token.email_verified == true',
  },
  {
    id: 6,
    name: 'Orphaned track write under non-existent playlist',
    operation: 'create',
    path: '/users/attacker_uid/playlists/ghost-playlist/tracks/el-bakht',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      songId: 'el-bakht',
      playlistId: 'ghost-playlist',
      ownerId: 'attacker_uid',
      position: 0,
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'hasValidPlaylistParent(userId, playlistId) Master Gate exists()/get()',
  },
  {
    id: 7,
    name: 'Path variable ID poisoning with invalid characters',
    operation: 'create',
    path: '/users/attacker_uid/playlists/bad$id!chars/tracks/el-bakht',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      songId: 'el-bakht',
      playlistId: 'bad$id!chars',
      ownerId: 'attacker_uid',
      position: 0,
      createdAt: 'SERVER_TIMESTAMP',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidId(playlistId) regex ^[a-zA-Z0-9_\\-]+$',
  },
  {
    id: 8,
    name: 'Value poisoning with oversized playlist description (> 240 chars)',
    operation: 'update',
    path: '/users/attacker_uid/playlists/pl-1',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      name: 'Valid',
      description: 'a'.repeat(300),
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidUserPlaylist: data.description.size() <= 240',
  },
  {
    id: 9,
    name: 'Value poisoning with negative integer position',
    operation: 'update',
    path: '/users/attacker_uid/favorites/el-bakht',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      position: -5,
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidFavoriteSong: data.position is int && data.position >= 0 && data.position <= 100000',
  },
  {
    id: 10,
    name: 'Immutable createdAt tampering on update',
    operation: 'update',
    path: '/users/attacker_uid/playlists/pl-1',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      name: 'Renamed',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: 'SERVER_TIMESTAMP',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'incoming().createdAt == existing().createdAt && affectedKeys().hasOnly([name, description, updatedAt])',
  },
  {
    id: 11,
    name: 'Client-forged timestamp on create',
    operation: 'create',
    path: '/users/attacker_uid/playlists/pl-3',
    auth: { uid: 'attacker_uid', email_verified: true },
    payload: {
      ownerId: 'attacker_uid',
      name: 'Backdated',
      description: '',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 12,
    name: 'Cross-user blanket list scraping',
    operation: 'list',
    path: '/users/victim_uid/favorites',
    auth: { uid: 'attacker_uid', email_verified: true },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isOwner(userId) && existing().ownerId == request.auth.uid',
  },
];
