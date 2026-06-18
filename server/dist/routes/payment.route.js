"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = paymentRoutes;
const Order_1 = __importDefault(require("../models/Order"));
const Product_1 = __importDefault(require("../models/Product"));
async function paymentRoutes(app) {
    app.post("/payment-webhook", async (req) => {
        const { content } = req.body;
        if (!content)
            return { success: false };
        console.log("BANK CONTENT:", content);
        const order = await Order_1.default.findOne({
            orderId: content
        });
        if (!order)
            return { success: false };
        if (order.status === "paid")
            return { success: true };
        // trừ stock
        for (const item of order.items) {
            const product = await Product_1.default.findById(item.productId);
            if (!product)
                continue;
            const sizeIndex = product.sizes.findIndex((s) => s.size === item.size);
            if (sizeIndex !== -1) {
                const currentQty = product.sizes[sizeIndex].quantity || 0;
                const orderQty = item.quantity || 0;
                product.sizes[sizeIndex].quantity = currentQty - orderQty;
            }
            await product.save();
        }
        order.status = "paid";
        await order.save();
        return { success: true };
    });
}
