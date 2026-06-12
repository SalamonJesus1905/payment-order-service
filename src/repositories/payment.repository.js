import prisma from "../config/db.js";

export const create = async (data) => {
    return prisma.payment.create({
        data
    });
}

export const findById = async (id) => {
    return prisma.payment.findUnique({
        where: { id }
    });
}

export const getOrder = async (orderId) => {
    return prisma.order.findUnique({
        where: { id: orderId }
    });
}

export const updatePayment = async (id, data) => {
    return prisma.payment.update({
        where: { id },
        data
    });
}

export const updateOrder = async (id, data) => {
    return prisma.order.update({
        where: { id },
        data
    });
}

export const getLatestAttempt = async (orderId) => {
    return prisma.payment.findFirst({
        where: { orderId },
        orderBy: { attemptNumber: "desc" }
    });
}