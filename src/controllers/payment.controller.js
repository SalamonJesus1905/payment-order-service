import { initiatePayment } from "../services/payment.service.js";
import { initiatePaymentSchema } from "../validations/payment.validation.js";

export const pay = async (req, res, next) => {

    try {

        const payload = initiatePaymentSchema.parse(req.body);

        const payment = await initiatePayment(Number(req.params.id), payload.scenario);

        return res.status(202).json({ success: true, message: "Payment queued", data: payment });

    } catch (error) {
        console.log(error)
        next(error);
    }
}
