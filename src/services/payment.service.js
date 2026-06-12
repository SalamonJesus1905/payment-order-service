import { create, getOrder, getLatestAttempt } from "../repositories/payment.repository.js";
import paymentQueue from "../queues/payment.queue.js";
import AppError from "../utils/AppError.js";



export const initiatePayment = async (orderId, scenario) => {

    const order = await getOrder(orderId);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    if (order.status === "PAYMENT_PROCESSING") {
        throw new AppError("Payment already processing", 409);
    }

    if (order.status === "PAID") {
        throw new AppError("Order already paid", 400);
    }

    const latestAttempt = await getLatestAttempt(orderId);

    const payment = await create({
        orderId,
        status: "PENDING",
        scenario,
        attemptNumber: latestAttempt ? latestAttempt.attemptNumber + 1 : 1
    });

    await paymentQueue.add(
        "process-payment",
        {
            paymentId: payment.id,
            orderId,
            scenario
        },
        {
            attempts: 3,

            backoff: {
                type: "exponential",
                delay: 5000
            }
        }
    );

    return payment;
}