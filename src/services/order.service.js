import { v4 as uuidv4 } from "uuid";

import { findProductsByIds, createOrderTransaction, getOrderById } from "../repositories/order.repository.js";
import AppError from "../utils/AppError.js";

export const createOrder = async (payload) => {

    // Prevent duplicate products in request
    const uniqueProductIds = new Set();

    for (const item of payload.items) {

        if (uniqueProductIds.has(item.productId)) {
            throw new AppError(`Duplicate productId ${item.productId} found in request`, 400);
        }

        uniqueProductIds.add(item.productId);
    }

    const productIds = payload.items.map(item => item.productId);

    const products = await findProductsByIds(productIds);

    if (products.length !== productIds.length) {
        throw new AppError("One or more products not found", 404);
    }

    return createOrderTransaction(
        async (tx) => {

            let totalAmount = 0;

            const orderItems = [];

            for (const item of payload.items) {

                const product = products.find(p => p.id === item.productId);

                if (!product) {
                    throw new AppError(`Product ${item.productId} not found`, 404);
                }

                const updatedProduct = await tx.product.updateMany({
                    where: {
                        id: product.id,
                        stock: {
                            gte: item.quantity
                        }
                    },
                    data: {
                        stock: {
                            decrement: item.quantity
                        }
                    }
                });

                if (updatedProduct.count === 0) {
                    throw new AppError(`Insufficient stock for ${product.name}`, 400);
                }

                const subtotal = Number(product.price) * item.quantity;

                totalAmount += subtotal;

                orderItems.push({
                    productId: product.id,
                    quantity: item.quantity,
                    unitPrice: product.price,
                    subtotal
                });
            }

            const order = await tx.order.create({
                data: {
                    orderNumber: uuidv4(),
                    status: "PAYMENT_PENDING",
                    totalAmount,
                    items: { create: orderItems }
                },

                include: {
                    items: {
                        include: {
                            product: true
                        }
                    }
                }
            });

            return order;
        }
    );
}

export const getOrder = async (id) => {

    const order = await getOrderById(id);

    if (!order) {
        throw new AppError("Order not found", 404);
    }

    return order;
}