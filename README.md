# THE LEGACY LATHE — Full Stack Jewellery E-Commerce

A complete full-stack jewellery e-commerce platform built with Next.js (frontend) and Node.js/Express/MongoDB (backend).

---

## Project Structure

```
/LEGACY_LATHE
  /frontend     ← Next.js 14 (App Router, TypeScript, Tailwind CSS)
  /backend      ← Node.js + Express + MongoDB
```

---

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Razorpay account (for payments)

---

## Backend Setup

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
Edit `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/legacy_lathe
JWT_SECRET=legacy_lathe_super_secret_key_2026
JWT_EXPIRE=7d
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 3. Seed database (required for first run)
```bash
node scripts/seed.js
```
This creates:
- Admin user: `admin@legacylathe.in` / `admin123`
- All product categories
- Metal pricing (gold/silver rates)
- 8 sample products

### 4. Start backend
```bash
npm run dev    # Development (with nodemon)
npm start      # Production
```
Backend runs on: `http://localhost:5000`

---

## Frontend Setup

### 1. Install dependencies
```bash
cd frontend
npm install
# or
pnpm install
```

### 2. Configure environment
Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 3. Start frontend
```bash
npm run dev
```
Frontend runs on: `http://localhost:3000`

---

## Features

### Customer
- ✅ Register / Login with JWT auth
- ✅ Browse products with filters (category, gender, metal, purity, price range)
- ✅ Product search
- ✅ Product detail page
- ✅ Add to cart (synced with backend)
- ✅ Checkout with address form
- ✅ COD payment
- ✅ UPI/Cards via Razorpay
- ✅ Order history
- ✅ Profile & address management
- ✅ Custom jewellery designer (step-by-step)
  - Select type, metal, purity, stones
  - Live price calculation from backend
  - 20% advance payment via Razorpay
- ✅ Wishlist page

### Admin (`/admin/login`)
- ✅ Secure admin login (separate from users)
- ✅ Dashboard with stats (orders, revenue)
- ✅ Manage regular orders (view + update status)
- ✅ Manage custom orders (view details)
- ✅ Update gold/silver pricing in real-time

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get profile (JWT) |
| PUT | `/api/auth/profile` | Update profile (JWT) |
| POST | `/api/auth/address` | Add address (JWT) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (filters: gender, metalType, purity, minPrice, maxPrice, search) |
| GET | `/api/products/:id` | Get single product |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get cart (JWT) |
| POST | `/api/cart/add` | Add item (JWT) |
| PUT | `/api/cart/update` | Update quantity (JWT) |
| DELETE | `/api/cart/remove` | Remove item (JWT) |
| DELETE | `/api/cart/clear` | Clear cart (JWT) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order (JWT) |
| GET | `/api/orders/my-orders` | My orders (JWT) |

### Custom Jewellery
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/customize/calculate` | Calculate price |
| POST | `/api/customize/order` | Create custom order (JWT) |
| GET | `/api/customize/my-orders` | My custom orders (JWT) |

### Payment
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payment/create-order` | Create Razorpay order |
| POST | `/api/payment/create-advance-order` | Custom order advance payment |
| POST | `/api/payment/verify` | Verify Razorpay payment |
| POST | `/api/payment/cod` | Confirm COD order |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/orders` | All orders (Admin JWT) |
| PUT | `/api/admin/orders/:id/status` | Update order status (Admin JWT) |
| GET | `/api/pricing` | Get all pricing |
| PUT | `/api/pricing/:id` | Update metal price (Admin JWT) |

---

## Razorpay Integration

1. Create a Razorpay account at [razorpay.com](https://razorpay.com)
2. Get your Key ID and Key Secret from the dashboard
3. Add them to both `.env` (backend) and `.env.local` (frontend)
4. For testing, use Razorpay test credentials

---

## Technology Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Sonner (toast notifications)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcryptjs (password hashing)
- Razorpay SDK
- Multer (file uploads)
