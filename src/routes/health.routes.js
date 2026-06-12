import { Router } from "express";

const router = Router();

router.get("/health", (req, res) => {
    res.json({
        success: true,
        service: "payment-order-service",
        status: 200,
        timestamp: new Date()
    });
});

export default router;