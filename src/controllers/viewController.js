import { View } from "../models/View.js";

export const incrementView = async (req, res) => {
  try {
    const { slug } = req.params;

    const result = await View.findOneAndUpdate(
      { slug },
      { $inc: { count: 1 }, $set: { lastViewed: new Date() } },
      { new: true, upsert: true }
    );

    res.json({ views: result.count });
  } catch (error) {
    console.error("Error incrementing view count:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getAllViewCounts = async (req, res) => {
  const views = await View.find().sort({ updatedAt: -1 });
  res.json(views);
};