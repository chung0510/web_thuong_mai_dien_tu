"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRoutes = adminRoutes;
const Admin_1 = __importDefault(require("../models/Admin"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const Product_1 = __importDefault(require("../models/Product"));
const auth_1 = require("../middleware/auth");
async function adminRoutes(fastify) {
    fastify.post("/login", async (request, reply) => {
        try {
            const { username, password } = request.body;
            const admin = await Admin_1.default.findOne({ username });
            if (!admin) {
                return reply.status(400).send({ message: "Admin not found" });
            }
            const isMatch = await bcryptjs_1.default.compare(password, admin.password);
            if (!isMatch) {
                return reply.status(400).send({ message: "Wrong password" });
            }
            const token = jsonwebtoken_1.default.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
            return { token };
        }
        catch (err) {
            console.error("LOGIN ERROR:", err);
            return reply.status(500).send({ message: "Internal server error" });
        }
    });
    fastify.get("/products", { preHandler: auth_1.verifyAdmin }, async (request, reply) => {
        const products = await Product_1.default.find();
        return reply.send(products);
    });
}
