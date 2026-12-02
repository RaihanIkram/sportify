import { DEMO_ACCOUNTS } from '../data/demoAccounts';
import { buildSeedData } from '../data/seedData';

const KEYS = {
  SESSION: 'sportify_session',
  TIER_OVERRIDES: 'sportify_tier_overrides',
  PROFILES: 'sportify_profiles',
  SCHEDULES: 'sportify_schedules',
  ACTIVITIES: 'sportify_activities',
  VENUES: 'sportify_venues',
  BLOCKED_SLOTS: 'sportify_blocked_slots',
  BOOKINGS: 'sportify_bookings',
  EVENTS: 'sportify_events',
  SAVED_EVENTS: 'sportify_saved_events',
};

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function hasKey(key) {
  return window.localStorage.getItem(key) !== null;
}

/**
 * Seed data awal hanya ketika key localStorage terkait belum tersedia.
 */
export function ensureSeedData() {
  const seed = buildSeedData();

  if (!hasKey(KEYS.TIER_OVERRIDES)) writeJSON(KEYS.TIER_OVERRIDES, seed.accountsTierOverrides);
  if (!hasKey(KEYS.PROFILES)) writeJSON(KEYS.PROFILES, seed.memberProfiles);
  if (!hasKey(KEYS.SCHEDULES)) writeJSON(KEYS.SCHEDULES, seed.schedules);
  if (!hasKey(KEYS.ACTIVITIES)) writeJSON(KEYS.ACTIVITIES, seed.activities);
  if (!hasKey(KEYS.VENUES)) writeJSON(KEYS.VENUES, seed.venues);
  if (!hasKey(KEYS.BLOCKED_SLOTS)) writeJSON(KEYS.BLOCKED_SLOTS, seed.blockedSlots);
  if (!hasKey(KEYS.BOOKINGS)) writeJSON(KEYS.BOOKINGS, seed.bookings);
  if (!hasKey(KEYS.EVENTS)) writeJSON(KEYS.EVENTS, seed.events);
  if (!hasKey(KEYS.SAVED_EVENTS)) writeJSON(KEYS.SAVED_EVENTS, seed.savedEventIdsByUser);
}

/**
 * Mengembalikan seluruh dataset demo ke kondisi awal yang bersih.
 */
export function resetAllDemoData() {
  const seed = buildSeedData();
  writeJSON(KEYS.TIER_OVERRIDES, seed.accountsTierOverrides);
  writeJSON(KEYS.PROFILES, seed.memberProfiles);
  writeJSON(KEYS.SCHEDULES, seed.schedules);
  writeJSON(KEYS.ACTIVITIES, seed.activities);
  writeJSON(KEYS.VENUES, seed.venues);
  writeJSON(KEYS.BLOCKED_SLOTS, seed.blockedSlots);
  writeJSON(KEYS.BOOKINGS, seed.bookings);
  writeJSON(KEYS.EVENTS, seed.events);
  writeJSON(KEYS.SAVED_EVENTS, seed.savedEventIdsByUser);

  // Sinkronkan tier sesi aktif bila user sedang login sebagai member
  const session = getActiveSession();
  if (session) {
    const baseAccount = DEMO_ACCOUNTS.find((acc) => acc.id === session.id);
    if (baseAccount) {
      setActiveSession({
        ...session,
        tier: baseAccount.tier,
        tierLabel: baseAccount.tierLabel,
      });
    }
  }
}

// --- Session & Auth ---
export function getActiveSession() {
  ensureSeedData();
  const session = readJSON(KEYS.SESSION, null);
  if (!session) return null;
  const overrides = readJSON(KEYS.TIER_OVERRIDES, {});
  if (session.role === 'member' && overrides[session.id]) {
    const tier = overrides[session.id];
    return {
      ...session,
      tier,
      tierLabel: tier === 'premium' ? 'Premium' : 'Free',
    };
  }
  return session;
}

export function setActiveSession(account) {
  const overrides = readJSON(KEYS.TIER_OVERRIDES, {});
  const resolvedTier = account.role === 'member' ? overrides[account.id] || account.tier : account.tier;
  const sessionPayload = {
    id: account.id,
    email: account.email,
    name: account.name,
    role: account.role,
    tier: resolvedTier,
    roleLabel: account.roleLabel,
    tierLabel:
      account.role === 'member'
        ? resolvedTier === 'premium'
          ? 'Premium'
          : 'Free'
        : account.tierLabel,
  };
  writeJSON(KEYS.SESSION, sessionPayload);
  return sessionPayload;
}

export function clearActiveSession() {
  // Logout hanya menghapus sesi aktif, bukan dataset demo
  window.localStorage.removeItem(KEYS.SESSION);
}

export function updateMemberTier(userId, newTier) {
  ensureSeedData();
  const overrides = readJSON(KEYS.TIER_OVERRIDES, {});
  overrides[userId] = newTier;
  writeJSON(KEYS.TIER_OVERRIDES, overrides);

  const session = getActiveSession();
  if (session && session.id === userId) {
    return setActiveSession({
      ...session,
      tier: newTier,
    });
  }
  return session;
}

// --- Profiles ---
export function getMemberProfile(userId) {
  ensureSeedData();
  const profiles = readJSON(KEYS.PROFILES, {});
  return profiles[userId] || null;
}

export function saveMemberProfile(userId, profileData) {
  ensureSeedData();
  const profiles = readJSON(KEYS.PROFILES, {});
  profiles[userId] = {
    ...profiles[userId],
    ...profileData,
    userId,
  };
  writeJSON(KEYS.PROFILES, profiles);

  // Sinkronkan displayName jika sesi aktif sama
  const session = getActiveSession();
  if (session && session.id === userId && profileData.displayName) {
    writeJSON(KEYS.SESSION, {
      ...session,
      name: profileData.displayName,
    });
  }
  return profiles[userId];
}

// --- Workout Schedules ---
export function getSchedulesByUser(userId) {
  ensureSeedData();
  const all = readJSON(KEYS.SCHEDULES, []);
  return all.filter((item) => item.userId === userId);
}

export function upsertScheduleItem(item) {
  ensureSeedData();
  const all = readJSON(KEYS.SCHEDULES, []);
  if (item.id) {
    const updated = all.map((existing) => (existing.id === item.id ? { ...existing, ...item } : existing));
    writeJSON(KEYS.SCHEDULES, updated);
    return item;
  }
  const created = {
    ...item,
    id: `sch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    completed: Boolean(item.completed),
  };
  writeJSON(KEYS.SCHEDULES, [...all, created]);
  return created;
}

export function deleteScheduleItem(id) {
  ensureSeedData();
  const all = readJSON(KEYS.SCHEDULES, []);
  writeJSON(
    KEYS.SCHEDULES,
    all.filter((item) => item.id !== id)
  );
}

// --- Activities ---
export function getActivitiesByUser(userId) {
  ensureSeedData();
  const all = readJSON(KEYS.ACTIVITIES, []);
  return all
    .filter((item) => item.userId === userId)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export function addActivityItem(item) {
  ensureSeedData();
  const all = readJSON(KEYS.ACTIVITIES, []);
  const created = {
    ...item,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  writeJSON(KEYS.ACTIVITIES, [created, ...all]);
  return created;
}

export function deleteActivityItem(id) {
  ensureSeedData();
  const all = readJSON(KEYS.ACTIVITIES, []);
  writeJSON(
    KEYS.ACTIVITIES,
    all.filter((item) => item.id !== id)
  );
}

// --- Events ---
export function getEvents() {
  ensureSeedData();
  return readJSON(KEYS.EVENTS, []);
}

export function getSavedEventIds(userId) {
  ensureSeedData();
  const map = readJSON(KEYS.SAVED_EVENTS, {});
  return map[userId] || [];
}

export function toggleSavedEvent(userId, eventId) {
  ensureSeedData();
  const map = readJSON(KEYS.SAVED_EVENTS, {});
  const current = map[userId] || [];
  const exists = current.includes(eventId);
  const next = exists ? current.filter((id) => id !== eventId) : [...current, eventId];
  map[userId] = next;
  writeJSON(KEYS.SAVED_EVENTS, map);
  return next;
}

// --- Venues ---
export function getAllVenues() {
  ensureSeedData();
  return readJSON(KEYS.VENUES, []);
}

export function getApprovedVenues() {
  return getAllVenues().filter((v) => v.status === 'approved');
}

export function getVenuesByOwner(ownerId) {
  return getAllVenues().filter((v) => v.ownerId === ownerId);
}

export function upsertVenue(venueData) {
  ensureSeedData();
  const all = readJSON(KEYS.VENUES, []);
  if (venueData.id) {
    const updated = all.map((v) => (v.id === venueData.id ? { ...v, ...venueData } : v));
    writeJSON(KEYS.VENUES, updated);
    return updated.find((v) => v.id === venueData.id);
  }
  const created = {
    ...venueData,
    id: `ven-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    status: 'pending', // Manager tidak bisa langsung approve venue miliknya sendiri
    rejectionNote: '',
  };
  writeJSON(KEYS.VENUES, [created, ...all]);
  return created;
}

export function updateVenueStatus(venueId, status, rejectionNote = '') {
  ensureSeedData();
  const all = readJSON(KEYS.VENUES, []);
  const updated = all.map((v) =>
    v.id === venueId
      ? {
          ...v,
          status,
          rejectionNote: status === 'rejected' ? rejectionNote : '',
        }
      : v
  );
  writeJSON(KEYS.VENUES, updated);
  return updated.find((v) => v.id === venueId);
}

// --- Blocked Slots & Bookings ---
export function getBlockedSlots(venueId = null) {
  ensureSeedData();
  const all = readJSON(KEYS.BLOCKED_SLOTS, []);
  return venueId ? all.filter((b) => b.venueId === venueId) : all;
}

export function toggleBlockedSlot({ venueId, date, slot, reason = 'Ditutup pengelola (offline)' }) {
  ensureSeedData();
  const all = readJSON(KEYS.BLOCKED_SLOTS, []);
  const exists = all.find((b) => b.venueId === venueId && b.date === date && b.slot === slot);
  if (exists) {
    const next = all.filter((b) => b.id !== exists.id);
    writeJSON(KEYS.BLOCKED_SLOTS, next);
    return { blocked: false };
  }
  const created = {
    id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    venueId,
    date,
    slot,
    reason,
  };
  writeJSON(KEYS.BLOCKED_SLOTS, [...all, created]);
  return { blocked: true, item: created };
}

export function getAllBookings() {
  ensureSeedData();
  return readJSON(KEYS.BOOKINGS, []).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export function getBookingsByUser(userId) {
  return getAllBookings().filter((b) => b.userId === userId);
}

export function getBookingsByManager(managerId) {
  const managerVenueIds = new Set(getVenuesByOwner(managerId).map((v) => v.id));
  return getAllBookings().filter((b) => managerVenueIds.has(b.venueId));
}

export function isSlotUnavailable(venueId, date, slot) {
  const bookings = getAllBookings();
  const hasActiveBooking = bookings.some(
    (b) =>
      b.venueId === venueId &&
      b.date === date &&
      b.slot === slot &&
      (b.status === 'pending' || b.status === 'confirmed')
  );
  if (hasActiveBooking) return { unavailable: true, reason: 'Sudah dipesan' };

  const blocked = getBlockedSlots(venueId);
  const isBlocked = blocked.some((blk) => blk.date === date && blk.slot === slot);
  if (isBlocked) return { unavailable: true, reason: 'Ditutup pengelola' };

  return { unavailable: false, reason: '' };
}

export function createBooking({ venue, user, date, slot, notes = '' }) {
  ensureSeedData();
  if (!venue || venue.status !== 'approved') {
    throw new Error('Venue belum disetujui atau tidak tersedia untuk dipesan.');
  }
  const check = isSlotUnavailable(venue.id, date, slot);
  if (check.unavailable) {
    throw new Error(`Slot ${slot} pada tanggal tersebut tidak tersedia (${check.reason}).`);
  }

  const all = readJSON(KEYS.BOOKINGS, []);
  const created = {
    id: `bkg-${Date.now().toString().slice(-6)}`,
    venueId: venue.id,
    venueName: venue.name,
    sportCategory: venue.sportCategory,
    userId: user.id,
    memberName: user.name,
    memberEmail: user.email,
    date,
    slot,
    pricePerHour: venue.pricePerHour,
    status: 'pending',
    notes,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  writeJSON(KEYS.BOOKINGS, [created, ...all]);
  return created;
}

export function updateBookingStatus(bookingId, newStatus) {
  ensureSeedData();
  const all = readJSON(KEYS.BOOKINGS, []);
  const updated = all.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b));
  writeJSON(KEYS.BOOKINGS, updated);
  return updated.find((b) => b.id === bookingId);
}
