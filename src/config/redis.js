import IORedis from "ioredis";
console.log({ host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),})
const connection = new IORedis({
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),

    maxRetriesPerRequest: null
});

export default connection;