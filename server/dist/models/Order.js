"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const itemSchema = new mongoose_1.default.Schema({
    productId: String,
    name: String,
    size: String,
    price: Number,
    quantity: Number
});
const orderSchema = new mongoose_1.default.Schema({
    orderId: String,
    userId: String,
    items: [itemSchema],
    totalPrice: Number,
    customerInfo: {
        fullname: String,
        phone: String,
        address: String,
        email: String
    },
    paymentContent: String,
    status: {
        type: String,
        default: "pending"
    },
    expireAt: {
        type: Date
    }
}, { timestamps: true });
exports.default = mongoose_1.default.model("Order", orderSchema);
