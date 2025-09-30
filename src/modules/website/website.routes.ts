
import { Router } from "express";
import { getWebsites, createWebsite, getWebsiteById } from "./website.controller.js";

const router = Router();

router.get("/", getWebsites);
router.post("/", createWebsite);
router.get("/:id", getWebsiteById);
// router.put("/:id", updateWebsite);
// router.delete("/:id", deleteWebsite);

export default router;
