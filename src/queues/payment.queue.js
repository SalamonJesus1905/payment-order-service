import { Queue } from "bullmq";
import connection from "../config/redis.js";

const paymentQueue = new Queue(
    "payment-processing",
    {
        connection
    }
);

export default paymentQueue;