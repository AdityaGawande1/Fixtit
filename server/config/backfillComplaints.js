import Complaint from "../models/Complaint.js";

// Give existing records a stable ticket number and make the missing-history limitation explicit.
const backfillComplaints = async () => {
  const cursor = Complaint.find({ $or: [{ ticketId: { $exists: false } }, { ticketId: null }, { statusHistory: { $exists: false } }, { statusHistory: { $size: 0 } }] }).cursor();
  let updated = 0;
  for await (const complaint of cursor) {
    let changed = false;
    if (!complaint.ticketId) { complaint.ticketId = `FX-${String(complaint._id).slice(-8).toUpperCase()}`; changed = true; }
    if (!complaint.statusHistory?.length) {
      complaint.statusHistory = [{ status: complaint.status || "Pending", changedBy: complaint.submittedBy || null, changedAt: complaint.updatedAt || complaint.createdAt || new Date(), note: "Existing request imported; earlier status events were not recorded." }];
      changed = true;
    }
    if (changed) { await complaint.save(); updated += 1; }
  }
  if (updated) console.log(`FixIt migration: updated ${updated} legacy request record(s).`);
};
export default backfillComplaints;
