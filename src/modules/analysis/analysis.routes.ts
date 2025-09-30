import { Router } from "express";
import { createAnalysis, getAnalysesByWebsite } from "./analysis.controller.js";

const router = Router();

// إنشاء تحليل لموقع محدد
router.post("/websites/analysis", createAnalysis);

// جلب كل التحليلات الخاصة بموقع
router.get("/websites/:id/analyses", getAnalysesByWebsite);

export default router;
