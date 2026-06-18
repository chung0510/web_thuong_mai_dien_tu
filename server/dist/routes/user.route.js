"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = userRoutes;
const User_1 = __importDefault(require("../models/User"));
async function userRoutes(fastify) {
    // REGISTER
    fastify.post("/register", async (request) => {
        const user = await User_1.default.create(request.body);
        return user;
    });
    // LOGIN
    fastify.post("/login", async (request) => {
        const { username, password } = request.body;
        const user = await User_1.default.findOne({ username, password });
        if (!user) {
            return { error: "Invalid login" };
        }
        return user;
    });
    fastify.put("/update/:id", async (req) => {
        const { id } = req.params;
        const user = await User_1.default.findByIdAndUpdate(id, req.body, { new: true });
        return user;
    });
}
