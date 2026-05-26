# 🛍️ ShopWave — Full-Stack E-Commerce Application

A production-ready e-commerce platform built with **React**, **Node.js/Express**, and **MongoDB**.

---

## ✨ Features

### User Features
- 🛒 Product catalog with search, filtering, sorting, and pagination
- 📦 Product detail pages with image gallery and customer reviews
- 🛍️ Shopping cart with persistent storage (localStorage)
- 💳 Checkout with shipping address and payment method selection
- 📋 Order history with real-time status tracking
- 👤 User profile management
- 🔐 JWT-based authentication

### Admin Features
- 📊 Dashboard with revenue stats, order counts, and recent orders
- 📦 Full product CRUD (create, read, update, delete)
- 🚚 Order management with status updates (Pending → Processing → Shipped → Delivered)
- 👥 User management and role overview

### Technical Features
- Role-based access control (Admin / User)
- RESTful API with Express
- MongoDB via Mongoose ODM
- Password hashing with bcrypt
- JWT authentication with protected routes
- Responsive design (mobile-friendly)

---

## 🗂️ Project Structure

```
shopwave/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js            # JWT protect + role authorization
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── seed.js                # Demo data seeder
│   ├── server.js              # Express entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js / .css
    │   │   ├── Footer.js / .css
    │   │   ├── ProductCard.js / .css
    │   │   └── ProtectedRoute.js
    │   ├── context/
    │   │   ├── AuthContext.js  # Global auth state
    │   │   └── CartContext.js  # Cart state + localStorage
    │   ├── pages/
    │   │   ├── Home.js / .css
    │   │   ├── Products.js / .css
    │   │   ├── ProductDetail.js / .css
    │   │   ├── Cart.js / .css
    │   │   ├── Checkout.js / .css
    │   │   ├── Login.js / Auth.css
    │   │   ├── Register.js
    │   │   ├── Orders.js / .css
    │   │   ├── OrderDetail.js / .css
    │   │   ├── Profile.js / .css
    │   │   └── Admin.js / .css
    │   ├── utils/
    │   │   └── api.js          # Axios instance + all API calls
    │   ├── App.js              # Routes
    │   └── index.css           # Global styles + CSS variables
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local install or [MongoDB Atlas](https://cloud.mongodb.com) free tier)
- **npm** or **yarn**

---

### Step 1 — Clone & Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

### Step 2 — Configure Environment

```bash
# In the backend folder, copy the example env file
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopwave
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
```

> **Using MongoDB Atlas?** Replace `MONGODB_URI` with your Atlas connection string:
> `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/shopwave`

---

### Step 3 — Seed Demo Data

```bash
cd backend
node seed.js
```

This creates:
- ✅ **12 sample products** across all categories
- ✅ **Admin account**: `admin@shopwave.com` / `admin123`
- ✅ **User account**: `user@shopwave.com` / `user1234`

---

### Step 4 — Start the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev       # development (nodemon)
# or
npm start         # production
```
Backend runs at: `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```
Frontend runs at: `http://localhost:3000`

---

## 🔑 Demo Credentials

| Role  | Email                  | Password   |
|-------|------------------------|------------|
| Admin | admin@shopwave.com     | admin123   |
| User  | user@shopwave.com      | user1234   |

> You can also click the "Demo Admin" or "Demo User" buttons on the login page.

---

## 📡 API Reference

### Auth Routes
| Method | Endpoint                | Access  | Description         |
|--------|-------------------------|---------|---------------------|
| POST   | `/api/auth/register`    | Public  | Register new user   |
| POST   | `/api/auth/login`       | Public  | Login & get token   |
| GET    | `/api/auth/me`          | Private | Get current user    |
| PUT    | `/api/auth/updateprofile` | Private | Update profile    |
| GET    | `/api/auth/users`       | Admin   | List all users      |

### Product Routes
| Method | Endpoint                      | Access  | Description              |
|--------|-------------------------------|---------|--------------------------|
| GET    | `/api/products`               | Public  | List with filters/paging |
| GET    | `/api/products/featured`      | Public  | Featured products        |
| GET    | `/api/products/:id`           | Public  | Single product           |
| POST   | `/api/products`               | Admin   | Create product           |
| PUT    | `/api/products/:id`           | Admin   | Update product           |
| DELETE | `/api/products/:id`           | Admin   | Soft-delete product      |
| POST   | `/api/products/:id/reviews`   | Private | Add review               |
| GET    | `/api/products/admin/all`     | Admin   | All products (incl. inactive) |

### Order Routes
| Method | Endpoint                      | Access  | Description              |
|--------|-------------------------------|---------|--------------------------|
| POST   | `/api/orders`                 | Private | Create order             |
| GET    | `/api/orders/myorders`        | Private | User's orders            |
| GET    | `/api/orders/:id`             | Private | Order detail             |
| PUT    | `/api/orders/:id/pay`         | Private | Mark as paid             |
| GET    | `/api/orders`                 | Admin   | All orders               |
| PUT    | `/api/orders/:id/status`      | Admin   | Update order status      |
| GET    | `/api/orders/admin/stats`     | Admin   | Dashboard statistics     |

---

## 🧪 Testing the API

Using cURL:

```bash
# Health check
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shopwave.com","password":"admin123"}'

# Get products
curl http://localhost:5000/api/products

# Search + filter
curl "http://localhost:5000/api/products?keyword=phone&category=Electronics&sort=price_asc&page=1&limit=6"
```

---

## 🏗️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router v6           |
| Styling    | Custom CSS with CSS Variables       |
| HTTP Client| Axios                               |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB + Mongoose ODM              |
| Auth       | JWT (JSON Web Tokens) + bcryptjs    |
| Dev Tools  | nodemon, morgan                     |

---

## 🔧 Configuration Notes

- **Free Shipping**: Auto-applied for orders over ₹999
- **Tax**: 18% GST calculated automatically
- **Stock Management**: Order creation reduces product stock automatically
- **Soft Delete**: Products are marked inactive, not permanently deleted
- **JWT Expiry**: Tokens expire in 7 days by default (configurable in `.env`)

---

## 🚀 Deployment

### Backend (e.g., Railway, Render, Heroku)
1. Set environment variables in your hosting platform
2. Set `NODE_ENV=production`
3. Point `MONGODB_URI` to your Atlas cluster

### Frontend (e.g., Vercel, Netlify)
1. Set `REACT_APP_API_URL=https://your-backend-url.com/api`
2. Run `npm run build` — deploy the `build/` folder

---

## 📝 License

MIT — free to use and modify for personal or commercial projects.
