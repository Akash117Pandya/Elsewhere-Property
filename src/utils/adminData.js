import { readUsers } from '../services/authService';
import { getPropertyOverrides, getUserOverrides, getStayCareTickets } from '../services/adminService';
import { getAllProperties } from './adminProperties';

export function getBookingsFromStorage() {
  try {
    const raw = window.localStorage.getItem('stayscape:bookings');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getAdminUsers() {
  const users = readUsers();
  const overrides = getUserOverrides();
  return users.map((u) => ({
    ...u,
    suspended: Boolean(overrides[u.email]?.suspended),
    adminNotes: overrides[u.email]?.notes || '',
  }));
}

export function getAdminProperties() {
  const base = getAllProperties();
  const overrides = getPropertyOverrides();
  return base.map((p) => {
    const o = overrides[p.id] || {};
    return {
      ...p,
      status: o.status || p.status || 'Published',
      verificationStatus: o.verification || p.verificationStatus || 'Pending',
      adminNotes: o.notes || '',
    };
  });
}

export function saveAdminPropertyStatus(propertyId, status, reason) {
  const overrides = getPropertyOverrides();
  overrides[propertyId] = { ...(overrides[propertyId] || {}), status, reason, updatedAt: new Date().toISOString() };
  // persist via adminService
  try {
    window.localStorage.setItem('stayscape:admin-property-overrides', JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function saveAdminPropertyVerification(propertyId, verification, reason) {
  const overrides = getPropertyOverrides();
  overrides[propertyId] = { ...(overrides[propertyId] || {}), verification, reason, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem('stayscape:admin-property-overrides', JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function setAdminUserSuspended(email, suspended) {
  const overrides = getUserOverrides();
  overrides[email] = { ...(overrides[email] || {}), suspended };
  try {
    window.localStorage.setItem('stayscape:admin-user-overrides', JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export { getStayCareTickets };