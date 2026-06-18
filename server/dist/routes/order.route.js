"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = orderRoutes;
const Order_1 = __importDefault(require("../models/Order"));
const vietqr_service_1 = require("../services/vietqr.service");
async function orderRoutes(app) {
    app.get("/order-status/:orderId", async (req) => {
        const order = await Order_1.default.findOne({
            orderId: req.params.orderId
        });
        if (!order)
            return { status: "not_found" };
        if (order.status === "pending" &&
            order.expireAt &&
            new Date() > order.expireAt) {
            order.status = "expired";
            await order.save();
        }
        return {
            status: order.status
        };
    });
    app.post("/checkout", async (req, reply) => {
        try {
            const { items, user, totalPrice } = req.body;
            // validate cart
            if (!items || items.length === 0) {
                return reply.code(400).send({
                    error: "Cart is empty"
                });
            }
            const orderId = "ORDER" + Date.now() + "VNS";
            const expireAt = new Date(Date.now() + 5 * 60 * 1000);
            const order = await Order_1.default.create({
                orderId,
                userId: user?._id || null,
                items,
                totalPrice,
                paymentContent: orderId,
                status: "pending",
                expireAt,
                customerInfo: {
                    fullname: user?.fullname,
                    phone: user?.phone,
                    address: user?.address,
                    email: user?.email
                }
            });
            const qr = (0, vietqr_service_1.createVietQR)(orderId, totalPrice);
            return {
                order,
                qr
            };
        }
        catch (err) {
            console.log("CHECKOUT ERROR:", err);
            return reply.code(500).send({
                error: "Checkout failed"
            });
        }
    });
    // ADMIN - lấy tất cả đơn hàng
    app.get("/admin/orders", async () => {
        const orders = await Order_1.default.find().sort({ createdAt: -1 });
        return orders;
    });
    // ADMIN - xác nhận thanh toán
    app.put("/admin/orders/:id/pay", async (req) => {
        const order = await Order_1.default.findByIdAndUpdate(req.params.id, { status: "paid" }, { new: true });
        return order;
    });
    app.put("/admin/orders/:id/ship", async (req) => {
        const order = await Order_1.default.findByIdAndUpdate(req.params.id, { status: "shipping" }, { new: true });
        return order;
    });
}
