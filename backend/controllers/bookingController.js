import {
  appendAuditLog,
  createBookingRecord,
  generateBookingId,
  listBlockedDates,
  listBookings
} from '../services/datastore.js';
import { validateBookingInput } from '../validators/bookingValidator.js';

export async function createBooking(req, res) {
  try {
    const { valid, errors, sanitized } = validateBookingInput(req.body);
    if (!valid) {
      return res.status(400).json({ error: errors.join(' '), errors });
    }

    const blocked = await listBlockedDates();
    const isBlocked = blocked.find((d) => d.date === sanitized.eventDate);
    if (isBlocked) {
      return res.status(409).json({
        error: `Selected date (${sanitized.eventDate}) is currently marked unavailable: ${isBlocked.reason}. Please choose another date or call 6379253969.`
      });
    }

    // Prevent accidental duplicate double-click submissions within 60 seconds
    const existing = await listBookings();
    const recentDup = existing.find(
      (b) =>
        b.mobile === sanitized.mobile &&
        b.eventDate === sanitized.eventDate &&
        b.serviceMode === sanitized.serviceMode &&
        Date.now() - new Date(b.createdAt).getTime() < 60000
    );
    if (recentDup) {
      return res.status(200).json({
        booking: recentDup,
        message: 'Enquiry already received moments ago. Keeping your original booking reference.'
      });
    }

    const baseDecorPrice = sanitized.decoration?.modelPrice || 0;
    const now = new Date().toISOString();
    const booking = {
      id: generateBookingId(),
      ...sanitized,
      status: 'Enquiry Submitted',
      quotationAmount: baseDecorPrice,
      advanceAmount: 0,
      amountPaid: 0,
      paymentMethod: 'Pending',
      adminNotes: '',
      createdAt: now,
      updatedAt: now
    };

    await createBookingRecord(booking);
    await appendAuditLog('BOOKING_SUBMITTED', {
      bookingId: booking.id,
      customer: booking.fullName,
      eventDate: booking.eventDate,
      serviceMode: booking.serviceMode
    });

    return res.status(201).json({
      booking,
      message: 'Enquiry submitted successfully! Status is pending admin review.'
    });
  } catch (err) {
    console.error('createBooking error:', err);
    return res.status(500).json({ error: 'Unable to save booking enquiry right now.' });
  }
}

export async function getAvailability(req, res) {
  try {
    const [blockedDates, bookings] = await Promise.all([listBlockedDates(), listBookings()]);
    const confirmedCounts = {};
    bookings
      .filter((b) => b.status === 'Confirmed' || b.status === 'Event In Progress')
      .forEach((b) => {
        confirmedCounts[b.eventDate] = (confirmedCounts[b.eventDate] || 0) + 1;
      });

    return res.json({ blockedDates, confirmedCounts });
  } catch (err) {
    console.error('getAvailability error:', err);
    return res.status(500).json({ error: 'Unable to load availability.' });
  }
}
