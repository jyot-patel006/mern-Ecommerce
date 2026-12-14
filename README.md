# 🛒 QuickCart: MERN E-Commerce

A full-stack **e-commerce web application** built with the **MERN stack** (MongoDB, Express, React, Node.js). Users can browse and search products, manage a cart and check out with **Braintree** payments. Admins manage categories, products and orders.

---

## ✨ Features

### 👤 Users
- Sign up, sign in and sign out with **JWT authentication**
- Browse products, search by name and filter by category and price
- See **related products** on each product page
- **Shopping cart** saved to the user account
- **Checkout with Braintree** (credit card or PayPal, sandbox mode)
- View and update the user profile
- **Purchase history**

### 🛠️ Admins
- Create, update and delete **categories**
- Create, update and delete **products**, with photo upload
- View all **orders** and update their status:
  `Not processed` → `Processing` → `Shipped` → `Delivered` / `Cancelled`
- Stock levels are **updated automatically** when an order is placed

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite), served from the production build |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens (`jsonwebtoken`, `express-jwt`), salted HMAC password hashing |
| Payments | Braintree (sandbox) |
| Validation | express-validator |
| File uploads | formidable (product photos stored in MongoDB) |
| Utilities | morgan, cookie-parser, cors, lodash, dotenv, nodemon |

---

## 📂 Project Structure

```text
mern-Ecommerce/
├── server.js            # Express app entry point
├── controllers/         # Request handlers
│   ├── auth.js          #   signup, signin, signout, auth middleware
│   ├── braintree.js     #   payment token and processing
│   ├── category.js
│   ├── order.js
│   ├── product.js
│   └── user.js
├── models/              # Mongoose schemas
│   ├── user.js          #   name, email, hashed password, role, cart, history
│   ├── category.js
│   ├── product.js       #   name, description, price, category, quantity, sold, photo
│   └── order.js         #   products, amount, address, status, transaction id
├── routes/              # API route definitions
├── validator/           # Signup validation rules
├── helpers/             # MongoDB error handling
├── seed.js              # Seeds sample categories and products
├── createAdmin.js       # Creates an admin account
├── build/               # Production build of the React frontend
└── *.png / *.jpeg       # Sample product images used by seed.js
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A MongoDB database, either local or on [MongoDB Atlas](https://www.mongodb.com/atlas)
- A [Braintree sandbox](https://www.braintreepayments.com/sandbox) account for payments

### 1. Clone and install

```bash
git clone https://github.com/jyot-patel006/mern-Ecommerce.git
cd mern-Ecommerce
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=a_long_random_secret
BRAINTREE_MERCHANT_ID=your_braintree_merchant_id
BRAINTREE_PUBLIC_KEY=your_braintree_public_key
BRAINTREE_PRIVATE_KEY=your_braintree_private_key
```

> ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

### 3. Seed sample data (optional)

```bash
node seed.js
```

This adds 4 categories (Electronics, Fashion, Home & Garden, Sports) and 5 sample products.

> ⚠️ `seed.js` **deletes all existing categories and products** before inserting the samples.

### 4. Create an admin account

```bash
node createAdmin.js
```

This creates an admin user with the email and password set in `createAdmin.js`. **Change the password** before using this anywhere other than your own machine.

### 5. Start the server

```bash
# Development (auto-restarts on changes)
npm run server

# Production
npm start
```

The API runs at `http://localhost:5000/api`.

> The server serves the React app from `../frontend/dist`, a folder next to this one. Put the frontend build there, or change the static path in `server.js` to `build/`.

---

## 📡 API Reference

All routes start with `/api`. 🔒 = requires a signed-in user (JWT in the `Authorization: Bearer <token>` header). 👑 = admin only.

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | Register a new user |
| POST | `/signin` | Sign in and receive a JWT |
| GET | `/signout` | Sign out |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/user/:userId` 🔒 | Get a profile |
| PUT | `/user/:userId` 🔒 | Update a profile |
| GET | `/orders/by/user/:userId` 🔒 | Purchase history |
| GET | `/cart/user/:userId` 🔒 | Get the cart |
| PUT | `/cart/user/:userId` 🔒 | Update the cart |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | List all categories |
| GET | `/category/:categoryId` | Get one category |
| POST | `/category/create/:userId` 👑 | Create a category |
| PUT | `/category/:categoryId/:userId` 👑 | Update a category |
| DELETE | `/category/:categoryId/:userId` 👑 | Delete a category |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List products (supports `sortBy`, `order`, `limit`) |
| GET | `/products/search` | Search by name and category |
| POST | `/products/by/search` | Filter by category and price range |
| GET | `/products/related/:productId` | Related products |
| GET | `/products/categories` | Categories that have products |
| GET | `/product/:productId` | Get one product |
| GET | `/product/photo/:productId` | Get a product photo |
| POST | `/product/create/:userId` 👑 | Create a product (multipart form) |
| PUT | `/product/:productId/:userId` 👑 | Update a product |
| DELETE | `/product/:productId/:userId` 👑 | Delete a product |

### Payments (Braintree)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/braintree/getToken/:userId` 🔒 | Get a client token |
| POST | `/braintree/payment/:userId` 🔒 | Process a payment |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/order/create/:userId` 🔒 | Place an order (also updates stock and purchase history) |
| GET | `/order/list/:userId` 👑 | List all orders |
| GET | `/order/status-values/:userId` 👑 | Get the allowed status values |
| PUT | `/order/:orderId/status/:userId` 👑 | Update an order's status |

---

## 🔐 Roles

| `role` value | Access |
|:------------:|--------|
| `0` | Regular user (default) |
| `1` | Admin |

---

## 🙏 Acknowledgements

Based on [ashraf-kabir/mern-ecommerce](https://github.com/ashraf-kabir/mern-ecommerce) (MIT License).

## 👤 Author

**Jyot Patel**: [@jyot-patel006](https://github.com/jyot-patel006)
