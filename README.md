# 🛍️ ShopVerse — E-Commerce Store

> **CodeAlpha Internship — Task 1: Simple E-Commerce Store**

A full-stack e-commerce web application built with **HTML, CSS, JavaScript** on the frontend and **Node.js, Express.js, MongoDB** on the backend. Features user authentication, product browsing, shopping cart, and order placement.

---

## ✨ Features

### 🔐 User Authentication
- User Registration with form validation
- User Login with JWT-based session
- Logout functionality
- Protected routes (cart checkout, order placement)

### 🛒 Product Management
- Product listing with responsive card grid
- Individual product detail page
- Product images, descriptions, pricing, stock status
- Category badges on product cards

### 🛍️ Shopping Cart
- Add products to cart with quantity selector
- Update item quantities (increment/decrement)
- Remove individual items
- Real-time cart total calculation
- Persistent cart via localStorage
- Free shipping on orders over $150

### 📦 Order Placement
- Secure checkout with shipping form
- Order summary with itemized breakdown
- Place order via authenticated API
- Success confirmation modal with order details

### 🎨 UI/UX
- Dark glassmorphism design theme
- Violet (#6C63FF) and Coral (#FF6B6B) accent colors
- Smooth animations and hover effects
- Skeleton loading states
- Toast notification system
- Fully responsive (desktop, tablet, mobile)
- Mobile hamburger navigation

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript     |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB with Mongoose ODM           |
| Auth       | JWT (JSON Web Tokens), bcrypt.js    |
| Fonts      | Google Fonts (Inter, Outfit)        |

---

## 📁 Project Structure

```
ShopVerse-E-Commerce/
│
├── backend/                    # Server-side code
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, Login, Profile
│   │   ├── orderController.js  # Place order, Get orders
│   │   └── productController.js# Get all/single products
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/
│   │   ├── User.js             # User schema (bcrypt hashing)
│   │   ├── Product.js          # Product schema
│   │   └── Order.js            # Order schema
│   ├── routes/
│   │   ├── authRoutes.js       # Auth endpoints
│   │   ├── orderRoutes.js      # Order endpoints
│   │   └── productRoutes.js    # Product endpoints
│   ├── seed.js                 # Database seeder (8 products)
│   └── server.js               # Express app entry point
│
├── frontend/                   # Client-side code
│   ├── css/
│   │   └── style.css           # Complete stylesheet (1600+ lines)
│   ├── js/
│   │   ├── api.js              # API request wrapper
│   │   ├── app.js              # Navbar, toasts, shared utilities
│   │   ├── auth.js             # Auth utilities (localStorage)
│   │   ├── cart.js             # Cart utilities (localStorage)
│   │   └── pages/
│   │       ├── home.js         # Home page (featured products)
│   │       ├── products.js     # Product listing page
│   │       ├── productDetail.js# Single product detail
│   │       ├── cartPage.js     # Shopping cart page
│   │       ├── checkout.js     # Checkout & order placement
│   │       ├── login.js        # Login form handler
│   │       └── register.js     # Register form handler
│   ├── index.html              # Home page
│   ├── products.html           # All products page
│   ├── product.html            # Product detail page
│   ├── cart.html               # Shopping cart page
│   ├── checkout.html           # Checkout page
│   ├── login.html              # Login page
│   └── register.html           # Registration page
│
├── .env                        # Environment variables
├── .gitignore                  # Git ignore rules
├── package.json                # NPM configuration
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rajeevkaroshe2005/CodeAlpha_Simple-E-commerce-Store.git
   cd CodeAlpha_Simple-E-commerce-Store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:
   ```env
   MONGO_URI=mongodb://localhost:27017/shopverse
   JWT_SECRET=your_secret_key_here
   PORT=5000
   ```

4. **Seed the database** (adds 8 sample products)
   ```bash
   npm run seed
   ```

5. **Start the server**
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

6. **Open in browser**
   ```
   http://localhost:5000
   ```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint              | Description          | Access  |
|--------|-----------------------|----------------------|---------|
| POST   | `/api/auth/register`  | Register new user    | Public  |
| POST   | `/api/auth/login`     | Login user           | Public  |
| GET    | `/api/auth/profile`   | Get user profile     | Private |

### Products
| Method | Endpoint              | Description          | Access  |
|--------|-----------------------|----------------------|---------|
| GET    | `/api/products`       | Get all products     | Public  |
| GET    | `/api/products/:id`   | Get product by ID    | Public  |

### Orders
| Method | Endpoint              | Description          | Access  |
|--------|-----------------------|----------------------|---------|
| POST   | `/api/orders`         | Place a new order    | Private |
| GET    | `/api/orders/my`      | Get user's orders    | Private |

---

## 🗄️ Database Collections

| Collection | Fields                                                     |
|------------|------------------------------------------------------------|
| Users      | name, email, password (hashed), createdAt                  |
| Products   | name, description, price, image, category, stock, createdAt|
| Orders     | user, items[], shippingAddress, totalAmount, status, createdAt |

---

## 📸 Pages Overview

| Page              | URL                    | Description                      |
|-------------------|------------------------|----------------------------------|
| Home              | `/`                    | Hero section + featured products |
| Products          | `/products.html`       | Full product catalog grid        |
| Product Detail    | `/product.html?id=...` | Single product with add-to-cart  |
| Shopping Cart     | `/cart.html`           | Cart items with quantity control |
| Checkout          | `/checkout.html`       | Shipping form + order placement  |
| Login             | `/login.html`          | User sign-in form                |
| Register          | `/register.html`       | New account registration         |

---

## 👨‍💻 Author

**Rajeev Karoshe**
- GitHub: [@rajeevkaroshe2005](https://github.com/rajeevkaroshe2005)
- Project: CodeAlpha Web Development Internship — Task 1

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙏 Acknowledgements

- [CodeAlpha](https://www.codealpha.tech/) — Internship opportunity
- [MongoDB](https://www.mongodb.com/) — Database
- [Express.js](https://expressjs.com/) — Backend framework
- [Google Fonts](https://fonts.google.com/) — Typography (Inter, Outfit)
- [Picsum Photos](https://picsum.photos/) — Product placeholder images
