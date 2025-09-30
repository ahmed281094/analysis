import type{ Request, Response } from "express";
import { db } from "../../db.js";
import { analyses, websites } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";

// export const createAnalysis = async (req: Request, res: Response) => {
//   try {
//     const websiteIdStr = req.params.id;
//     if (!websiteIdStr) {
//       return res.status(400).json({ error: "Website ID is required" });
//     }
//     const websiteId = parseInt(websiteIdStr, 10);

//     // تحقق إن الموقع موجود
//     const [website] = await db
//       .select()
//       .from(websites)
//       .where(eq(websites.id, websiteId));

//     if (!website) {
//       return res.status(404).json({ error: "Website not found" });
//     }

//     // تشغيل Lighthouse
//     const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless"] });
//     const options = {
//       logLevel: "info" as const,
//       output: "json" as const,
//       port: chrome.port,
//     };
//     const runnerResult = await lighthouse(website.url, options);
//     await chrome.kill();

//     if (!runnerResult || !runnerResult.report) {
//       return res.status(500).json({ error: "Lighthouse failed to generate report" });
//     }

//     const reportStr = Array.isArray(runnerResult.report)
//   ? runnerResult.report.join("")
//   : runnerResult.report;

// const reportJson = JSON.parse(reportStr);

//     // تخزين التحليل في DB
//     const [analysis] = await db
//       .insert(analyses)
//       .values({
//         websiteId,
//         type: "lighthouse",
//         report: reportJson,
//       })
//       .returning();

//     res.status(201).json(analysis);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to create analysis" });
//   }
// };


export const createAnalysis = async (req: Request, res: Response) => {
  try {
    const websiteIdStr = req.body;
    if (!websiteIdStr) {
      return res.status(400).json({ error: "Website ID is required" });
    }
    const websiteId = parseInt(websiteIdStr, 10);


 const [website] = await db
      .select()
      .from(websites)
      .where(eq(websites.id, websiteId));

    if (!website) {
      return res.status(404).json({ error: "Website not found" });
    }

    const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless"] });
    const options = {
      logLevel: "info" as const,
      output: "json" as const,
      port: chrome.port,
    };

    const runnerResult = await lighthouse(website.url, options);
    await chrome.kill();

    if (!runnerResult || !runnerResult.report) {
      return res.status(500).json({ error: "Lighthouse failed to generate report" });
    }

    const reportStr = Array.isArray(runnerResult.report)
      ? runnerResult.report.join("")
      : runnerResult.report;

    const reportJson = JSON.parse(reportStr);

    const [analysis] = await db
      .insert(analyses)
      .values({
        websiteId,
        type: "lighthouse",
        report: reportJson,
      })
      .returning();

    res.status(201).json(analysis);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create analysis" });
  }
};


export const getAnalysesByWebsite = async (req: Request, res: Response) => {
  try {
    const websiteIdStr = req.params.id;
    if (!websiteIdStr) {
      return res.status(400).json({ error: "Website ID is required" });
    }
    const websiteId = parseInt(websiteIdStr, 10);

    const result = await db
      .select()
      .from(analyses)
      .where(eq(analyses.websiteId, websiteId));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch analyses" });
  }
};




