import prisma from "../config/db.js";

export const create = async (data) => {
    return prisma.product.create({
        data
    });
}

export const findAll = async () => {
    return prisma.product.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}

export const findById = async (id) => {
    return prisma.product.findUnique({
        where: {
            id
        }
    });
}

export const findBySku = async (sku) => {
    return prisma.product.findUnique({
        where: {
            sku
        }
    });
}