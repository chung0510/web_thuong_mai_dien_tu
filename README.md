# E-commerce Website

Đây là một dự án thương mại điện tử gồm 3 thành phần chính:
- **Client**: giao diện người dùng mua hàng
- **Admin**: quản trị sản phẩm và đơn hàng
- **Server**: API backend và xử lý dữ liệu

## Công nghệ sử dụng

- **Frontend Client**: React + Vite + TypeScript
- **Frontend Admin**: React + Vite + TypeScript
- **Backend**: Fastify + TypeScript + MongoDB
- **Upload ảnh**: Cloudinary
- **Authentication**: JWT

## Cấu trúc dự án

```bash
.
├── admin/       # giao diện quản trị
├── client/      # giao diện khách hàng
├── server/      # API backend
└── README.md    # tài liệu dự án
```

## Tính năng chính

### Client
- Xem danh sách sản phẩm theo danh mục
- Tìm kiếm sản phẩm
- Xem chi tiết sản phẩm
- Đăng ký / đăng nhập người dùng
- Quản lý giỏ hàng
- Thanh toán và theo dõi đơn hàng
- Cập nhật thông tin cá nhân

### Admin
- Đăng nhập quản trị viên
- Quản lý sản phẩm (thêm, sửa, xóa, bật/tắt)
- Quản lý đơn hàng (xác nhận thanh toán, giao hàng, hủy, hoàn hàng)

### Server
- API cho người dùng và admin
- Kết nối MongoDB
- Upload ảnh sản phẩm lên Cloudinary
- Hỗ trợ tạo QR thanh toán (VietQR)

## Yêu cầu môi trường

- Node.js >= 18
- MongoDB
- Tài khoản Cloudinary

## Cài đặt

### 1. Clone project

```bash
git clone <repository-url>
cd tmdt_backup
```

### 2. Cài đặt dependencies

```bash
npm install
cd server && npm install
cd ../client && npm install
cd ../admin && npm install
```

## Cấu hình biến môi trường

Tạo file `.env` trong thư mục `server`:

```env
PORT=3000
MONGO_URL=mongodb://localhost:27017/tmdt
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Với frontend, có thể tạo file `.env` trong `client` và `admin` để cấu hình API:

```env
VITE_API_URL=http://localhost:3000
```

## Chạy dự án

### Backend

```bash
cd server
npm run dev
```

### Client

```bash
cd client
npm run dev
```

### Admin

```bash
cd admin
npm run dev
```

## Scripts hữu ích

### Server
- `npm run dev` : chạy dev server
- `npm run build` : build production
- `npm run start` : chạy bản build

### Client / Admin
- `npm run dev` : khởi động ứng dụng
- `npm run build` : build production
- `npm run preview` : xem bản build local

## Lưu ý

- API server mặc định chạy ở `http://localhost:3000`
- Client và Admin cần trỏ đúng `VITE_API_URL` để gọi API
- Để tạo tài khoản admin ban đầu, có thể chạy script seed hoặc tạo trực tiếp trong database

## Tài liệu API chính

- `POST /api/users/register` : đăng ký tài khoản
- `POST /api/users/login` : đăng nhập
- `GET /api/products` : lấy danh sách sản phẩm
- `GET /api/products/:id` : lấy chi tiết sản phẩm
- `POST /api/products` : thêm sản phẩm (admin)
- `POST /api/checkout` : tạo đơn hàng
- `GET /api/order-status/:orderId` : kiểm tra trạng thái đơn hàng

## Kết luận

Dự án này là một nền tảng thương mại điện tử hoàn chỉnh với hệ thống frontend riêng cho khách hàng và quản trị, cùng API backend mạnh mẽ để quản lý dữ liệu và đơn hàng.
