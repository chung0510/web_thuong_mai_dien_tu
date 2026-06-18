"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const Admin_1 = __importDefault(require("./models/Admin"));
dotenv_1.default.config();
const run = async () => {
    await mongoose_1.default.connect(process.env.MONGO_URL);
    // 🧨 XÓA ADMIN CŨ
    await Admin_1.default.deleteMany({});
    const hashed = await bcryptjs_1.default.hash("123456", 10);
    await Admin_1.default.create({
        username: "admin",
        password: hashed
    });
    console.log("Admin created");
    process.exit();
};
run();
