"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVietQR = void 0;
const createVietQR = (orderId, amount) => {
    const bank = "MB";
    const account = "0601200488889";
    const name = "NGUYEN ANH MINH";
    return `https://api.vietqr.io/image/${bank}-${account}-compact.png?amount=${amount}&addInfo=${orderId}&accountName=${encodeURIComponent(name)}`;
};
exports.createVietQR = createVietQR;
