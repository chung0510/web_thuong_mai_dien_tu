"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = sepayRoutes;
const Order_1 = __importDefault(require("../models/Order"));
const Product_1 = __importDefault(require("../models/Product"));
async function sepayRoutes(app) {
    app.post("/payment-webhook", async (req) => {
        try {
            console.log("SEPAY WEBHOOK:", req.body);
            const { content } = req.body;
            if (!content) {
                console.log("Webhook không có content");
                return { success: false };
            }
            const match = content.match(/ORDER\d+VNS/);
            if (!match) {
                console.log("OrderId not found in content:", content);
                return { success: false };
            }
            const orderId = match[0];
            console.log("MATCHED ORDER ID:", orderId);
            const order = await Order_1.default.findOne({ orderId });
            if (!order) {
                console.log("Order not found:", orderId);
                return { success: false };
            }
            if (order.status === "paid") {
                console.log("Order already paid:", orderId);
                return { success: true };
            }
            for (const item of order.items) {
                const product = await Product_1.default.findById(item.productId);
                if (!product) {
                    console.log("Product not found:", item.productId);
                    continue;
                }
                const sizeIndex = product.sizes.findIndex((s) => s.size === item.size);
                if (sizeIndex === -1) {
                    console.log("Size not found:", item.size, "in product:", product.name);
                    continue;
                }
                const current = product.sizes[sizeIndex].quantity || 0;
                const qty = item.quantity || 0;
                const newQty = Math.max(0, current - qty);
                console.log(`TRU KHO | Product: ${product.name} | Size: ${item.size} | Current: ${current} | Minus: ${qty} | New: ${newQty}`);
                product.sizes[sizeIndex].quantity = newQty;
                await product.save();
            }
            order.status = "paid";
            await order.save();
            console.log("ORDER PAID:", orderId);
            return { success: true };
        }
        catch (error) {
            console.log("SEPAY WEBHOOK ERROR:", error);
            return { success: false };
        }
    });
}
