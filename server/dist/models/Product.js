"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const sizeSchema = new mongoose_1.default.Schema({
    size: String,
    quantity: Number
});
const productSchema = new mongoose_1.default.Schema({
    name: String,
    price: Number,
    image: String,
    description: String,
    tags: [String], // Nam, Nu, Unisex
    sizes: [sizeSchema], // size + quantity
    active: { type: Boolean, default: true }
}, { timestamps: true });
exports.default = mongoose_1.default.model("Product", productSchema);
