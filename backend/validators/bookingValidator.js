export function validateBookingInput(body) {
  const errors = [];
  const fullName = String(body?.fullName || '').trim();
  const mobile = String(body?.mobile || '').trim();
  const whatsapp = String(body?.whatsapp || mobile).trim();
  const email = String(body?.email || '').trim();
  const serviceMode = String(body?.serviceMode || 'both').trim();
  const eventType = String(body?.eventType || 'Wedding Stage & Reception').trim();
  const eventDate = String(body?.eventDate || '').trim();
  const eventTime = String(body?.eventTime || '').trim();
  const venueName = String(body?.venueName || '').trim();
  const venueAddress = String(body?.venueAddress || '').trim();
  const eventLocation = String(body?.eventLocation || 'Dharmapuri').trim();
  const guestCount = Number(body?.guestCount || 0);

  if (fullName.length < 2 || fullName.length > 120) {
    errors.push('Full name must be between 2 and 120 characters.');
  }
  if (!/^[0-9+\-\s]{7,18}$/.test(mobile)) {
    errors.push('Please enter a valid mobile number.');
  }
  if (!['decoration', 'catering', 'both'].includes(serviceMode)) {
    errors.push('Service mode must be decoration, catering, or both.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    errors.push('Event date must be in YYYY-MM-DD format.');
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (Number.isNaN(guestCount) || guestCount < 0 || guestCount > 50000) {
    errors.push('Guest count must be a valid positive number.');
  }

  const decoration =
    serviceMode === 'catering'
      ? null
      : {
          modelId: String(body?.decoration?.modelId || ''),
          modelNo: String(body?.decoration?.modelNo || ''),
          title: String(body?.decoration?.title || ''),
          modelPrice: Number(body?.decoration?.modelPrice || 0),
          themePreference: String(body?.decoration?.themePreference || ''),
          colorPreference: String(body?.decoration?.colorPreference || ''),
          notes: String(body?.decoration?.notes || '')
        };

  const cateringItems =
    serviceMode === 'decoration' || !Array.isArray(body?.catering?.items)
      ? []
      : body.catering.items.slice(0, 60).map((item) => ({
          id: String(item.id || ''),
          name: String(item.name || '').slice(0, 120),
          category: String(item.category || '').slice(0, 80),
          tag: String(item.tag || '').slice(0, 40)
        }));

  const catering =
    serviceMode === 'decoration'
      ? null
      : {
          dietaryPreference: String(body?.catering?.dietaryPreference || 'Veg & Non-Veg'),
          notes: String(body?.catering?.notes || ''),
          items: cateringItems
        };

  return {
    valid: errors.length === 0,
    errors,
    sanitized: {
      fullName,
      mobile,
      whatsapp,
      email,
      serviceMode,
      eventType,
      eventDate,
      eventMonth: eventDate.slice(0, 7),
      eventTime,
      venueName,
      venueAddress,
      eventLocation,
      guestCount: guestCount || 0,
      decoration,
      catering
    }
  };
}
