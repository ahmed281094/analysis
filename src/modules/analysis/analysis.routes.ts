import { Router } from "express";
import { createAnalysis, getAnalysesByWebsite } from "./analysis.controller.js";

const router = Router();


router.post("/websites/analysis", createAnalysis);


router.get("/websites/:id/analyses", getAnalysesByWebsite);

export default router;
