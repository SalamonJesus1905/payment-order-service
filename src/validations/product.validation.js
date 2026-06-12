import { z } from "zod";

export const createProductSchema = z.object({
    sku: z.string().min(1),
    name: z.string().min(1),
    price: z.number().positive(),
    stock: z.number().int().nonnegative()
});