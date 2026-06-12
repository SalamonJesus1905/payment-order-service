import { z } from "zod";

export const initiatePaymentSchema = z.object({
    scenario: z.enum([
        "SUCCESS",
        "FAILURE",
        "TIMEOUT"
    ])
});