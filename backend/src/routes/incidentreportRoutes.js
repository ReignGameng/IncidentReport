import express from "express";
import { createIncidentReport, deleteIncidentReport, getAllIncidentReport, getOneIncidentReport, updateIncidentReport } from "../controllers/incidentreportControllers.js";

const router = express.Router();

router.get("/", getAllIncidentReport);
router.get("/:id", getOneIncidentReport);
router.post("/", createIncidentReport);
router.put("/:id", updateIncidentReport);
router.delete("/:id", deleteIncidentReport);

export default router;