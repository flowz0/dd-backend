import mongoose from "mongoose";

const viewSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    count: {
      type: Number,
      required: true,
      default: 0,
    },
    lastViewed: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const View = mongoose.models.View || mongoose.model("View", viewSchema);