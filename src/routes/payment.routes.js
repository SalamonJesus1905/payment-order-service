import { Router } from "express";
import { pay, refund } from "../controllers/payment.controller.js";

const router = Router();

router.post("/pay/:id", pay);
router.put("/refund/:id", refund);


export default router;