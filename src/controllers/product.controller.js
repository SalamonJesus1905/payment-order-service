import { createProduct, getProducts, getProduct } from "../services/product.service.js";
import { createProductSchema } from "../validations/product.validation.js";

export const create = async (req, res, next) => {

    try {

        const validatedData = createProductSchema.parse(req.body);

        const product = await createProduct(validatedData);

        return res.status(201).json({ success: true, data: product });

    } catch (error) {
        next(error);
    }
}

export const getAll = async (req, res, next) => {

    try {

        const products = await getProducts();

        return res.json({ success: true, data: products });

    } catch (error) {
        next(error);
    }
}

export const getOne = async (req, res, next) => {

    try {

        const product = await getProduct(Number(req.params.id));

        return res.json({ success: true, data: product });

    } catch (error) {
        next(error);
    }
}

