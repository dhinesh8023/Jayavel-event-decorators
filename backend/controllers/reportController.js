import PDFDocument from 'pdfkit';
import { listBookings } from '../services/datastore.js';
import { computeAnalytics } from './adminController.js';

function formatInr(num) {
  return `Rs. ${Number(num || 0).toLocaleString('en-IN')}`;
}

export async function downloadAdminPdfReport(req, res) {
  try {
    const { month = '', status = '', serviceMode = '' } = req.query;
    const allBookings = await listBookings();
    const filtered = allBookings.filter((b) => {
      if (month && b.eventMonth !== month) return false;
      if (status && b.status !== status) return false;
      if (serviceMode && b.serviceMode !== serviceMode) return false;
      return true;
    });

    const analytics = computeAnalytics(filtered);
    const scopeLabel = month ? `Month: ${month}` : 'Overall All-Time Report';

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="jayavel-orders-report-${month || 'overall'}.pdf"`
    );

    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(res);

    // Header
    doc
      .fillColor('#29231F')
      .fontSize(18)
      .font('Helvetica-Bold')
      .text('JAYAVEL WEDDING EVENTS & CATERING', { align: 'left' });
    doc
      .fontSize(10)
      .font('Helvetica')
      .fillColor('#81766B')
      .text('RPRS Mahal, Near Govt Engineering College, Teakadai, Settikarai Post, Dharmapuri - 636704')
      .text('Phone: 6379253969 / 6379920662 | Email: jsdjayavel2260@gmail.com')
      .text('Owner: M. Jayavel (Decorations & Catering) | Co-Owner: J. Sudha')
      .moveDown(0.4);

    doc
      .strokeColor('#B08D57')
      .lineWidth(1.5)
      .moveTo(40, doc.y)
      .lineTo(555, doc.y)
      .stroke()
      .moveDown(0.7);

    doc
      .fillColor('#8C6B3B')
      .font('Helvetica-Bold')
      .fontSize(13)
      .text(`Business & Customer Orders Report (${scopeLabel})`)
      .font('Helvetica')
      .fontSize(9)
      .fillColor('#685E54')
      .text(`Generated on: ${new Date().toLocaleString('en-IN')}`)
      .moveDown(0.8);

    // Overall / Scope Summary Box
    const o = analytics.overall;
    doc
      .font('Helvetica-Bold')
      .fontSize(11)
      .fillColor('#29231F')
      .text('1. Order & Revenue Summary')
      .moveDown(0.3)
      .font('Helvetica')
      .fontSize(10)
      .text(
        `Total Orders: ${o.totalOrders}  |  Pending: ${o.pendingEnquiries}  |  Confirmed: ${o.confirmedOrders}  |  Completed: ${o.completedOrders}  |  Cancelled: ${o.cancelledOrders}`
      )
      .text(
        `Service Split -> Decoration Only: ${o.byServiceMode.decoration}  |  Catering Only: ${o.byServiceMode.catering}  |  Both: ${o.byServiceMode.both}`
      )
      .text(
        `Quoted Revenue: ${formatInr(o.totalQuotedRevenue)}  |  Advance Paid: ${formatInr(o.totalAdvancePaid)}  |  Balance: ${formatInr(o.totalOutstandingBalance)}`
      )
      .moveDown(0.8);

    // Monthly Breakdown Table
    doc
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('2. Monthly Order & Revenue Calculation')
      .moveDown(0.3)
      .font('Helvetica')
      .fontSize(9);

    if (analytics.monthlyBreakdown.length === 0) {
      doc.text('No orders recorded yet for this period.').moveDown(0.5);
    } else {
      analytics.monthlyBreakdown.forEach((m) => {
        doc.text(
          `${m.month}  |  Orders: ${m.orders} (Deco: ${m.decorationOrders}, Cat: ${m.cateringOrders}, Both: ${m.bothOrders})  |  Quoted: ${formatInr(m.quotedRevenue)}  |  Paid: ${formatInr(m.advanceCollected)}  |  Balance: ${formatInr(m.outstandingBalance)}`
        );
      });
      doc.moveDown(0.8);
    }

    // Profession Improvement Insights: Most Ordered Decorations & Catering
    doc
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('3. Top Ordered Decorations (For Business Growth)')
      .moveDown(0.3)
      .font('Helvetica')
      .fontSize(9);

    if (analytics.topDecorations.length === 0) {
      doc.text('No decoration model orders recorded yet.').moveDown(0.5);
    } else {
      analytics.topDecorations.slice(0, 10).forEach((d, idx) => {
        doc.text(
          `${idx + 1}. ${d.modelNo} (${d.title}) — ${d.orders} order(s) | Listed: ${formatInr(d.modelPrice)} | Revenue: ${formatInr(d.totalRevenue)}`
        );
      });
      doc.moveDown(0.8);
    }

    doc
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('4. Top Ordered Catering Items')
      .moveDown(0.3)
      .font('Helvetica')
      .fontSize(9);

    if (analytics.topCateringItems.length === 0) {
      doc.text('No catering dish orders recorded yet.').moveDown(0.5);
    } else {
      analytics.topCateringItems.slice(0, 12).forEach((c, idx) => {
        doc.text(
          `${idx + 1}. ${c.name} [${c.category}] — ${c.orders} order(s) | Total Guests: ${c.totalGuestsServed}`
        );
      });
      doc.moveDown(0.8);
    }

    // Customer & Booking Details
    doc
      .font('Helvetica-Bold')
      .fontSize(11)
      .text(`5. Customer & Booking Details (${filtered.length} Records)`)
      .moveDown(0.4);

    if (filtered.length === 0) {
      doc.font('Helvetica').fontSize(9).text('No customer bookings match the selected filters.');
    } else {
      filtered.forEach((b, idx) => {
        if (doc.y > 720) doc.addPage();
        const balance = Math.max(0, Number(b.quotationAmount || 0) - Number(b.amountPaid || 0));
        const decorLine =
          b.serviceMode !== 'catering' && b.decoration?.modelNo
            ? `Model: ${b.decoration.modelNo} (${formatInr(b.decoration.modelPrice)})`
            : 'No Decoration';
        const cateringCount = b.catering?.items?.length || 0;
        const cateringLine =
          b.serviceMode !== 'decoration'
            ? `Catering: ${b.catering?.dietaryPreference || 'Custom'} (${cateringCount} selected dishes)`
            : 'No Catering';

        doc
          .font('Helvetica-Bold')
          .fontSize(9.5)
          .fillColor('#29231F')
          .text(`${idx + 1}. ${b.id} — ${b.fullName} (${b.mobile}) [${b.status}]`)
          .font('Helvetica')
          .fontSize(8.8)
          .fillColor('#4A4038')
          .text(
            `   Event: ${b.eventType} | Date: ${b.eventDate} ${b.eventTime || ''} | Venue: ${b.venueName || 'TBD'}, ${b.eventLocation} | Guests: ${b.guestCount}`
          )
          .text(`   Service: ${b.serviceMode.toUpperCase()} | ${decorLine} | ${cateringLine}`)
          .text(
            `   Quoted: ${formatInr(b.quotationAmount)} | Paid: ${formatInr(b.amountPaid)} | Balance: ${formatInr(balance)} | Method: ${b.paymentMethod || 'Pending'}`
          );

        if (b.adminNotes) {
          doc.text(`   Notes: ${b.adminNotes}`);
        }
        doc.moveDown(0.45);
      });
    }

    doc.end();
  } catch (err) {
    console.error('downloadAdminPdfReport error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Unable to generate PDF report.' });
    }
  }
}
