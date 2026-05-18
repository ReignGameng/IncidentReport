import express from "express";
import {createPosition, deletePosition, getAllPosition, updatePosition} from "../controllers/positioncontrollers.js";

const router = express.Router();

router.get("/", getAllPosition);
router.post("/", createPosition);
router.put("/:id", updatePosition);
router.delete("/:id", deletePosition);

export default router;