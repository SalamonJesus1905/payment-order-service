import { createOrder, getOrder } from "../services/order.service.js";
import { createOrderSchema } from "../validations/order.validation.js";


export const create = async (req, res, next) => {

    try {

        const payload = createOrderSchema.parse(req.body);

        const order = await createOrder(payload);

        return res.status(201).json({ success: true, data: order });

    } catch (error) {
        next(error);
    }
}

export const getOne = async (req, res, next) => {

    try {

        const order = await getOrder(Number(req.params.id));

        return res.json({ success: true, data: order });

    } catch (error) {
        next(error);
    }
}
