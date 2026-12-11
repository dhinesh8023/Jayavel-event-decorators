import crypto from 'crypto';
import { signAdminToken } from '../middleware/auth.js';
import {
  appendAuditLog,
  deleteBookingRecord,
  getBookingById,
  getStorageMode,
  listAuditLogs,
  listBlockedDates,
  listBookings,
  setBlockedDateRecord,
  updateBookingRecord
} from '../services/datastore.js';

const VALID_STATUSES = [
  'Enquiry Submitted',
  'Under Review',
  'Quotation Prepared',
  'Awaiting Approval',
  'Awaiting Payment',
  'Confirmed',
  'Event In Progress',
  'Completed',
  'Cancelled'
];

export function computeAnalytics(bookings) {
  const overall = {
    totalOrders: bookings.length,
    pendingEnquiries: 0,
    confirmedOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    totalQuotedRevenue: 0,
    totalAdvancePaid: 0,
    totalOutstandingBalance: 0,
    totalGuests: 0,
    byServiceMode: { decoration: 0, catering: 0, both: 0 }
  };

  const monthlyMap = new Map();
  const decorCountMap = new Map();
  const cateringDishMap = new Map();
  const cateringCatMap = new Map();
  const eventTypeMap = new Map();

  for (const b of bookings) {
    const quoted = Number(b.quotationAmount || 0);
    const paid = Number(b.amountPaid || 0);
    const balance = Math.max(0, quoted - paid);
    const guests = Number(b.guestCount || 0);
    const isCancelled = b.status === 'Cancelled';

    if (b.status === 'Completed') overall.completedOrders += 1;
    else if (b.status === 'Confirmed' || b.status === 'Event In Progress') overall.confirmedOrders += 1;
    else if (isCancelled) overall.cancelledOrders += 1;
    else overall.pendingEnquiries += 1;

    if (!isCancelled) {
      overall.totalQuotedRevenue += quoted;
      overall.totalAdvancePaid += paid;
      overall.totalOutstandingBalance += balance;
    }
    overall.totalGuests += guests;
    if (overall.byServiceMode[b.serviceMode] !== undefined) {
      overall.byServiceMode[b.serviceMode] += 1;
    }

    // Monthly Bucket (by eventMonth, falling back to createdAt month)
    const monthKey = b.eventMonth || String(b.createdAt || '').slice(0, 7) || 'Unknown';
    if (!monthlyMap.has(monthKey)) {
      monthlyMap.set(monthKey, {
        month: monthKey,
        orders: 0,
        decorationOrders: 0,
        cateringOrders: 0,
        bothOrders: 0,
        confirmedOrCompleted: 0,
        quotedRevenue: 0,
        advanceCollected: 0,
        outstandingBalance: 0,
        guests: 0
      });
    }
    const m = monthlyMap.get(monthKey);
    m.orders += 1;
    if (b.serviceMode === 'decoration') m.decorationOrders += 1;
    else if (b.serviceMode === 'catering') m.cateringOrders += 1;
    else m.bothOrders += 1;

    if (['Confirmed', 'Event In Progress', 'Completed'].includes(b.status)) {
      m.confirmedOrCompleted += 1;
    }
    if (!isCancelled) {
      m.quotedRevenue += quoted;
      m.advanceCollected += paid;
      m.outstandingBalance += balance;
    }
    m.guests += guests;

    // Event Type breakdown
    const et = b.eventType || 'Other';
    eventTypeMap.set(et, (eventTypeMap.get(et) || 0) + 1);

    // Most Ordered Decoration Models
    if (b.serviceMode !== 'catering' && b.decoration?.modelNo) {
      const key = b.decoration.modelNo;
      if (!decorCountMap.has(key)) {
        decorCountMap.set(key, {
          modelNo: b.decoration.modelNo,
          title: b.decoration.title || b.decoration.modelNo,
          modelPrice: Number(b.decoration.modelPrice || 0),
          orders: 0,
          totalRevenue: 0
        });
      }
      const d = decorCountMap.get(key);
      d.orders += 1;
      if (!isCancelled) {
        d.totalRevenue += Number(b.decoration.modelPrice || quoted || 0);
      }
    }

    // Most Ordered Catering Items & Categories
    if (b.serviceMode !== 'decoration' && Array.isArray(b.catering?.items)) {
      for (const item of b.catering.items) {
        const dishName = item.name || item.id;
        if (!dishName) continue;
        if (!cateringDishMap.has(dishName)) {
          cateringDishMap.set(dishName, {
            name: dishName,
            category: item.category || 'Custom',
            tag: item.tag || '',
            orders: 0,
            totalGuestsServed: 0
          });
        }
        const cd = cateringDishMap.get(dishName);
        cd.orders += 1;
        cd.totalGuestsServed += guests;

        const catName = item.category || 'Custom';
        cateringCatMap.set(catName, (cateringCatMap.get(catName) || 0) + 1);
      }
    }
  }

  const monthlyBreakdown = Array.from(monthlyMap.values()).sort((a, b) =>
    b.month.localeCompare(a.month)
  );
  const topDecorations = Array.from(decorCountMap.values()).sort((a, b) => b.orders - a.orders);
  const topCateringItems = Array.from(cateringDishMap.values()).sort((a, b) => b.orders - a.orders);
  const topCateringCategories = Array.from(cateringCatMap.entries())
    .map(([category, selections]) => ({ category, selections }))
    .sort((a, b) => b.selections - a.selections);
  const topEventTypes = Array.from(eventTypeMap.entries())
    .map(([eventType, orders]) => ({ eventType, orders }))
    .sort((a, b) => b.orders - a.orders);

  return {
    overall,
    monthlyBreakdown,
    topDecorations,
    topCateringItems,
    topCateringCategories,
    topEventTypes
  };
}

export async function adminLogin(req, res) {
  const password = String(req.body?.password || '');
  const expectedPassword = String(process.env.ADMIN_PASSWORD || '');

  if (!expectedPassword) {
    return res.status(500).json({ error: 'Server admin password is not configured.' });
  }

  const pBuf = Buffer.from(password);
  const eBuf = Buffer.from(expectedPassword);
  const match = pBuf.length === eBuf.length && crypto.timingSafeEqual(pBuf, eBuf);

  if (!match) {
    await appendAuditLog('ADMIN_LOGIN_FAILED', { ip: req.ip });
    return res.status(401).json({ error: 'Incorrect admin password.' });
  }

  const token = signAdminToken({
    username: process.env.ADMIN_USERNAME || 'M.Jayavel',
    coOwner: 'J. Sudha'
  });

  appendAuditLog('ADMIN_LOGIN_SUCCESS', { username: process.env.ADMIN_USERNAME || 'M.Jayavel' }).catch(() => {});

  return res.json({
    token,
    admin: {
      owner: 'M. Jayavel',
      coOwner: 'J. Sudha',
      business: 'JAYAVEL WEDDING EVENTS & CATERING',
      storageMode: getStorageMode()
    }
  });
}

export async function getAdminOverview(req, res) {
  try {
    const { month = '', status = '', serviceMode = '', search = '' } = req.query;
    const [allBookings, blockedDates, auditLogs] = await Promise.all([
      listBookings(),
      listBlockedDates(),
      listAuditLogs()
    ]);

    const filteredBookings = allBookings.filter((b) => {
      if (month && b.eventMonth !== month) return false;
      if (status && b.status !== status) return false;
      if (serviceMode && b.serviceMode !== serviceMode) return false;
      if (search) {
        const q = String(search).toLowerCase();
        const hay = `${b.id} ${b.fullName} ${b.mobile} ${b.venueName} ${b.decoration?.modelNo || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const analytics = computeAnalytics(allBookings);
    const filteredAnalytics = month ? computeAnalytics(filteredBookings) : analytics;

    return res.json({
      storageMode: getStorageMode(),
      bookings: filteredBookings,
      allBookingsCount: allBookings.length,
      analytics,
      filteredAnalytics,
      blockedDates,
      auditLogs
    });
  } catch (err) {
    console.error('getAdminOverview error:', err);
    return res.status(500).json({ error: 'Unable to load admin overview.' });
  }
}

export async function updateBookingByAdmin(req, res) {
  try {
    const { id } = req.params;
    const existing = await getBookingById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    const patch = { updatedAt: new Date().toISOString() };

    if (req.body.status !== undefined) {
      if (!VALID_STATUSES.includes(req.body.status)) {
        return res.status(400).json({ error: 'Invalid booking status.' });
      }
      patch.status = req.body.status;
    }
    if (req.body.quotationAmount !== undefined) {
      patch.quotationAmount = Math.max(0, Number(req.body.quotationAmount) || 0);
    }
    if (req.body.advanceAmount !== undefined) {
      patch.advanceAmount = Math.max(0, Number(req.body.advanceAmount) || 0);
    }
    if (req.body.amountPaid !== undefined) {
      patch.amountPaid = Math.max(0, Number(req.body.amountPaid) || 0);
    }
    if (req.body.paymentMethod !== undefined) {
      patch.paymentMethod = String(req.body.paymentMethod).slice(0, 60);
    }
    if (req.body.adminNotes !== undefined) {
      patch.adminNotes = String(req.body.adminNotes).slice(0, 600);
    }

    const updated = await updateBookingRecord(id, patch);
    await appendAuditLog('BOOKING_UPDATED', { bookingId: id, patch });

    return res.json({ booking: updated });
  } catch (err) {
    console.error('updateBookingByAdmin error:', err);
    return res.status(500).json({ error: 'Failed to update booking.' });
  }
}

export async function deleteBookingByAdmin(req, res) {
  try {
    const { id } = req.params;
    const removed = await deleteBookingRecord(id);
    if (!removed) return res.status(404).json({ error: 'Booking not found.' });
    await appendAuditLog('BOOKING_DELETED', { bookingId: id });
    return res.json({ ok: true });
  } catch (err) {
    console.error('deleteBookingByAdmin error:', err);
    return res.status(500).json({ error: 'Failed to delete booking.' });
  }
}

export async function toggleBlockedDateByAdmin(req, res) {
  try {
    const date = String(req.body?.date || '').trim();
    const reason = String(req.body?.reason || 'Unavailable').trim();
    const blocked = Boolean(req.body?.blocked);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'Date must be YYYY-MM-DD.' });
    }

    const blockedDates = await setBlockedDateRecord(date, reason, blocked);
    await appendAuditLog('BLOCKED_DATE_UPDATED', { date, blocked, reason });
    return res.json({ blockedDates });
  } catch (err) {
    console.error('toggleBlockedDateByAdmin error:', err);
    return res.status(500).json({ error: 'Failed to update blocked date.' });
  }
}
