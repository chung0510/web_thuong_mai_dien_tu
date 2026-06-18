"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRoutes = productRoutes;
const Product_1 = __importDefault(require("../models/Product"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function productRoutes(fastify) {
    // GET ALL
    fastify.get("/", async () => {
        return await Product_1.default.find();
    });
    // GET BY TAG (chỉ lấy sản phẩm active)
    fastify.get("/tag/:tag", async (request) => {
        const { tag } = request.params;
        return await Product_1.default.find({
            tags: tag,
            active: true
        });
    });
    fastify.get("/:id", async (request) => {
        const { id } = request.params;
        return await Product_1.default.findById(id);
    });
    // CREATE PRODUCT
    fastify.post("/", async (request) => {
        const parts = request.parts();
        let name = "";
        let price = 0;
        let description = "";
        let tags = [];
        let sizes = [];
        let imageUrl = "";
        for await (const part of parts) {
            if (part.type === "file") {
                const filename = Date.now() + "-" + part.filename;
                const filepath = path_1.default.join("uploads", filename);
                const buffer = await part.toBuffer();
                fs_1.default.writeFileSync(filepath, buffer);
                imageUrl = `http://localhost:3000/uploads/${filename}`;
            }
            if (part.type === "field") {
                if (part.fieldname === "name")
                    name = part.value;
                if (part.fieldname === "price")
                    price = Number(part.value);
                if (part.fieldname === "description")
                    description = part.value;
                if (part.fieldname === "tags")
                    tags = JSON.parse(part.value);
                if (part.fieldname === "sizes")
                    sizes = JSON.parse(part.value);
            }
        }
        const product = await Product_1.default.create({
            name,
            price,
            image: imageUrl,
            description,
            tags,
            sizes,
            active: true
        });
        return product;
    });
    // DELETE PRODUCT
    fastify.delete("/:id", async (request) => {
        const { id } = request.params;
        await Product_1.default.findByIdAndDelete(id);
        return { message: "Product deleted" };
    });
    // TOGGLE HIDE / SHOW
    fastify.put("/toggle/:id", async (request) => {
        const { id } = request.params;
        const product = await Product_1.default.findById(id);
        if (!product) {
            return { message: "Product not found" };
        }
        product.active = !product.active;
        await product.save();
        return product;
    });
    // EDIT PRODUCT
    fastify.put("/:id", async (request) => {
        const { id } = request.params;
        const parts = request.parts();
        let name = "";
        let price = 0;
        let description = "";
        let tags = [];
        let sizes = [];
        let imageUrl = "";
        let active = true;
        for await (const part of parts) {
            if (part.type === "file") {
                const filename = Date.now() + "-" + part.filename;
                const filepath = path_1.default.join("uploads", filename);
                const buffer = await part.toBuffer();
                fs_1.default.writeFileSync(filepath, buffer);
                imageUrl = `http://localhost:3000/uploads/${filename}`;
            }
            if (part.type === "field") {
                if (part.fieldname === "name")
                    name = part.value;
                if (part.fieldname === "price")
                    price = Number(part.value);
                if (part.fieldname === "description")
                    description = part.value;
                if (part.fieldname === "tags")
                    tags = JSON.parse(part.value);
                if (part.fieldname === "sizes")
                    sizes = JSON.parse(part.value);
                if (part.fieldname === "active")
                    active = part.value === "true";
            }
        }
        const updateData = {
            name,
            price,
            description,
            tags,
            sizes,
            active
        };
        if (imageUrl) {
            updateData.image = imageUrl;
        }
        const product = await Product_1.default.findByIdAndUpdate(id, updateData, { new: true });
        return product;
    });
    fastify.get("/search", async (request, reply) => {
        const { keyword } = request.query;
        if (!keyword)
            return [];
        const products = await Product_1.default.find({
            $or: [
                { name: { $regex: keyword, $options: "i" } }
            ]
        })
            .limit(20);
        return products;
    });
}
