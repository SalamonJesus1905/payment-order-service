import { Router } from "express";
import { create, getAll, getOne } from "../controllers/product.controller.js";
import { id } from "zod/locales";

const router = Router();

router.post("/", create);

router.get("/", getAll);

router.get("/:id", getOne);

export default router;