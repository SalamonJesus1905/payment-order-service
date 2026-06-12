import { Router } from "express";
import { create, getOne } from "../controllers/order.controller.js";

const router = Router();

router.post("/", create);

router.get("/:id", getOne);

export default router;