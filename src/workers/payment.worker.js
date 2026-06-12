import { Worker } from "bullmq";
import connection from "../config/redis.js";
import { updateOrder, updatePayment } from "../repositories/payment.repository.js";

const worker = new Worker(
    "payment-processing",
    async (job) => {
        console.log(job)
        const { paymentId, orderId, scenario } = job.data;

        await updatePayment(paymentId,
            {
                status: "PROCESSING"
            }
        );

        await updateOrder(orderId,
            {
                status: "PAYMENT_PROCESSING"
            }
        );

        await new Promise(resolve =>
            setTimeout(resolve, 5000)
        );

        if (scenario === "SUCCESS") {

            await updatePayment(paymentId,
                {
                    status: "SUCCESS",
                    processedAt: new Date()
                }
            );

            await updateOrder(orderId,
                {
                    status: "PAID"
                }
            );
        }
        else {

            await updatePayment(paymentId,
                {
                    status: "FAILED",
                    failureReason: scenario,
                    processedAt: new Date()
                }
            );

            await updateOrder(orderId,
                {
                    status: "PAYMENT_FAILED"
                }
            );
        }
    },

    {
        connection
    }
);

worker.on("completed", (job) => {
    console.log(`Payment ${job.id} completed`);
});

worker.on("failed", (job, error) => {
    console.error(error);
});