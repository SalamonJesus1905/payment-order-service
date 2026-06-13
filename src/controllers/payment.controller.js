import prisma from "../config/db.js";
import { createOrderTransaction } from "../repositories/order.repository.js";
import { initiatePayment } from "../services/payment.service.js";
import { initiatePaymentSchema } from "../validations/payment.validation.js";

export const pay = async (req, res, next) => {

    try {

        const payload = initiatePaymentSchema.parse(req.body);

        const payment = await initiatePayment(Number(req.params.id), payload.scenario);

        return res.status(202).json({ success: true, message: "Payment queued", data: payment });

    } catch (error) {
        next(error);
    }
}

export const refund = async (req, res, next) => {
    try {
        const { id } = req.params
        const { status } = req.body

        let modifiedQuantity = 0;

        const productDetails = await prisma.orderItem.findMany({
            where: {
                orderId: Number(id)
            }
        })

        for (const prod of productDetails) {

            const productData = await prisma.product.findUnique({
                where: {
                    id: prod?.productId
                }
            })

            modifiedQuantity = productData.stock + prod.quantity

            await createOrderTransaction(async (tx) => {

                await tx.order.update({
                    where: {
                        id: Number(id)
                    },
                    data: {
                        status: status || "CANCELED"
                    }
                })

                await tx.orderItem.updateMany({
                    where: {
                        orderId: Number(id)
                    },
                    data: {
                        status: "CANCELED"
                    }
                })

                await tx.product.update({
                    where: {
                        id: Number(productData.id)
                    },
                    data: {
                        stock: Number(modifiedQuantity)
                    }

                })

            })
        };

        const dat = await prisma.payment.updateMany({
            where: {
                orderId: Number(id)
            },
            data: {
                status: "REFUNDED"
            }
        })

        return res.status(200).send({ status: "SUCCESS", message: "Amount refunded successfully" })

    } catch (e) {
        next(e)
    }
}