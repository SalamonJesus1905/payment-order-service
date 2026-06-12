import { Router } from "express";
import { pay } from "../controllers/payment.controller.js";

const router = Router();

router.post("/pay/:id", pay);

export default router;