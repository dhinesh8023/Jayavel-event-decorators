import crypto from 'crypto';
import {
  appendAuditLog,
  createReviewRecord,
  deleteReviewRecord,
  listActiveReviews
} from '../services/datastore.js';

export async function getReviews(_req, res) {
  try {
    const reviews = await listActiveReviews();
    return res.json({ reviews });
  } catch (err) {
    console.error('getReviews error:', err);
    return res.status(500).json({ error: 'Unable to load customer reviews.' });
  }
}

export async function createReview(req, res) {
  try {
    const reviewerName = String(req.body?.reviewerName || '').trim();
    const eventType = String(req.body?.eventType || 'Wedding Stage & Catering').trim();
    const message = String(req.body?.message || '').trim();
    const rating = Math.min(5, Math.max(1, Math.round(Number(req.body?.rating || 5))));
    const rawDays = Number(req.body?.retentionDays || 30);
    const retentionDays = rawDays === 45 ? 45 : 30;

    if (reviewerName.length < 2 || reviewerName.length > 80) {
      return res.status(400).json({ error: 'Please enter your name (2–80 characters).' });
    }
    if (message.length < 6 || message.length > 600) {
      return res.status(400).json({ error: 'Please share feedback between 6 and 600 characters.' });
    }

    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + retentionDays * 24 * 60 * 60 * 1000);

    const review = {
      id: `REV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      reviewerName,
      eventType: eventType.slice(0, 80),
      rating,
      message,
      retentionDays,
      createdAt: createdAt.toISOString(),
      expiresAt: expiresAt.toISOString()
    };

    await createReviewRecord(review);
    await appendAuditLog('REVIEW_SUBMITTED', {
      reviewId: review.id,
      reviewerName: review.reviewerName,
      retentionDays: review.retentionDays
    });

    return res.status(201).json({ review });
  } catch (err) {
    console.error('createReview error:', err);
    return res.status(500).json({ error: 'Unable to save feedback right now.' });
  }
}

export async function deleteReviewByAdmin(req, res) {
  try {
    const { id } = req.params;
    const removed = await deleteReviewRecord(id);
    if (!removed) return res.status(404).json({ error: 'Review not found.' });
    await appendAuditLog('REVIEW_DELETED', { reviewId: id });
    return res.json({ ok: true });
  } catch (err) {
    console.error('deleteReviewByAdmin error:', err);
    return res.status(500).json({ error: 'Unable to delete review.' });
  }
}
