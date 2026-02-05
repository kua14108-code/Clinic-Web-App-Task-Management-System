import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    updatesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);
taskSchema.index({ user: 1, date: 1 });
export default mongoose.model("Task", taskSchema);
