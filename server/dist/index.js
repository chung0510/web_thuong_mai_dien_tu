"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./plugins/db");
const admin_route_1 = require("./routes/admin.route");
const product_route_1 = require("./routes/product.route");
const user_route_1 = require("./routes/user.route");
const multipart_1 = __importDefault(require("@fastify/multipart"));
const static_1 = __importDefault(require("@fastify/static"));
// import paymentRoutes from "./routes/payment.route"
const order_route_1 = __importDefault(require("./routes/order.route"));
const sepay_route_1 = __importDefault(require("./routes/sepay.route"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
const app = (0, fastify_1.default)({
    bodyLimit: 20 * 1024 * 1024 // 20MB
});
// CORS
app.register(user_route_1.userRoutes, { prefix: "/api/users" });
app.register(cors_1.default, {
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
});
// upload ảnh
app.register(multipart_1.default, {
    limits: {
        fileSize: 20 * 1024 * 1024 // 20MB
    }
});
// serve ảnh
app.register(static_1.default, {
    root: path_1.default.join(__dirname, "../uploads"),
    prefix: "/uploads/"
});
/* app.register(paymentRoutes,{
prefix:"/api"
}) */
app.register(order_route_1.default, {
    prefix: "/api"
});
app.register(sepay_route_1.default, {
    prefix: "/api"
});
// connect database
(0, db_1.connectDB)();
// routes
app.register(admin_route_1.adminRoutes, { prefix: "/api/admin" });
app.register(product_route_1.productRoutes, { prefix: "/api/products" });
app.listen({ port: Number(process.env.PORT) || 3000, host: "0.0.0.0" }, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Server running at ${address}`);
});
