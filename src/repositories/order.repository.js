import prisma from "../config/db.js";

export const findProductsByIds = async (productIds) => {

    return prisma.product.findMany({
        where: {
            id: { in: productIds }
        }
    });
}

export const createOrderTransaction = async (callback) => {
    return prisma.$transaction(callback);
}

export const getOrderById = async (id) => {

    return prisma.order.findUnique({
        where: { id },
        include: {
            items: {
                include: {
                    product: true
                }
            },
            payments: true
        }
    });
}
