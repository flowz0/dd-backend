import express from "express";
import { getAllViewCounts, incrementView } from "../controllers/viewController.js";

const router = express.Router();

router.post("/:slug", incrementView);
router.get("/", getAllViewCounts);

export default router;