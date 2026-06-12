import { create, findAll, findById, findBySku } from "../repositories/product.repository.js";
import AppError from "../utils/AppError.js";


export const createProduct = async (payload) => {

    const existingProduct = await findBySku(payload.sku);

    if (existingProduct) {
        throw new AppError("SKU already exists", 400);
    }

    return create(payload);
}

export const getProducts = async () => {
    return findAll();
}

export const getProduct = async (id) => {

    const product = await findById(id);

    if (!product) {
        throw new AppError("Product not found", 404);
    }

    return product;
}