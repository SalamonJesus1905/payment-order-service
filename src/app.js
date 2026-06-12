import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./middlewares/errorHandler.js";
import productRoutes from "./routes/product.routes.js"
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan(":method :url :status :response-time ms"));

app.use(errorHandler);

app.get("/", (req, res) => {
    return res.status(200).json({ success: true, message: "Server is healthy" });
});

app.use("/", healthRoutes);

app.use('/product', productRoutes)
app.use('/order', orderRoutes)
app.use("/payment", paymentRoutes);

export default app;