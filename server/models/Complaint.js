import mongoose from "mongoose";
const historySchema = new mongoose.Schema({ status: { type: String, required: true }, changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, changedAt: { type: Date, default: Date.now }, note: { type: String, trim: true, maxlength: 500, default: "" } }, { _id: false });
const commentSchema = new mongoose.Schema({ author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, message: { type: String, trim: true, required: true, maxlength: 1000 }, createdAt: { type: Date, default: Date.now } });
const schema = new mongoose.Schema({
 ticketId: { type: String, index: true }, title: { type: String, required: true, trim: true, maxlength: 100 }, description: { type: String, required: true, trim: true, maxlength: 2500 },
 site: { type: String, trim: true, default: "", maxlength: 80 }, building: { type: String, trim: true, default: "", maxlength: 80 }, floor: { type: String, trim: true, default: "", maxlength: 40 }, room: { type: String, trim: true, default: "", maxlength: 40 },
 category: { type: String, enum: ["Electrical","Plumbing","Cleaning","Internet","Furniture","Other"], required: true }, location: { type: String, required: true, trim: true, maxlength: 160 },
 priority: { type: String, enum: ["Low","Medium","High","Urgent"], default: "Medium" }, status: { type: String, enum: ["Pending","Assigned","In Progress","Resolved","Rejected","Cancelled"], default: "Pending", index: true },
 submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true }, assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
 repairNotes: { type: String, default: "", maxlength: 1000 }, rejectedReason: { type: String, default: "", maxlength: 500 }, assignedAt: { type: Date, default: null }, startedAt: { type: Date, default: null }, completedAt: { type: Date, default: null }, responseDueAt: { type: Date, default: null }, slaDueAt: { type: Date, default: null },
 statusHistory: { type: [historySchema], default: [] }, comments: { type: [commentSchema], default: [] }, rating: { type: Number, min: 1, max: 5, default: null }, ratingFeedback: { type: String, maxlength: 800, default: "" }, ratedAt: { type: Date, default: null }
}, { timestamps: true });
schema.pre("validate", function () { if (!this.ticketId && this._id) this.ticketId = `FX-${String(this._id).slice(-8).toUpperCase()}`; if (this.isNew && !this.statusHistory.length) this.statusHistory.push({ status: this.status, changedBy: this.submittedBy, changedAt: new Date(), note: "Request submitted" }); });
schema.index({ status: 1, createdAt: -1 }); schema.index({ assignedTo: 1, status: 1 }); schema.index({ submittedBy: 1, createdAt: -1 });
export default mongoose.model("Complaint", schema);
