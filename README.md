# Bloomify - Online Flower Shop

A complete, production-ready e-commerce platform for selling flowers online. Supports customers, farmers, and admins with a modern React frontend and Node.js backend.

## Features

### Customer
- Browse products with advanced filters (category, color, occasion, price sort)
- Product detail with multiple images, reviews & ratings
- Related products
- Shopping cart
- Wishlist
- Checkout with delivery date & time slot selection
- Saved addresses
- Coupon codes
- Order history with tracking
- Invoice download
- WhatsApp order button

### Farmer
- Upload new stock
- Update stock quantity
- Triggers alerts to shop owner

### Admin
- Full product management
- Order management & status updates
- User management
- Stock alerts (low stock)
- Analytics dashboard (revenue, top products, orders)
- Mobile push alerts for new farmer stock

### Technical
- JWT authentication
- **bcrypt** password hashing
- Role-based access (Customer / Farmer / Admin)
- SEO optimized (meta tags + sitemap)
- Lazy loading images
- Hosting ready (Render, Vercel, Netlify)
- MongoDB-ready structure

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React 18 + Vite + React Router |
| Backend    | Node.js + Express           |
| Auth       | JWT + bcrypt                |
| Storage    | JSON (MongoDB ready)        |
| Styling    | Custom CSS                  |

## Project Structure

```
flower-shop/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/           # All pages
│   │   ├── components/
│   │   ├── context/
│   │   └── services/
│   └── vercel.json
└── backend/                  # Express API
    ├── routes/
    ├── models/
    ├── middleware/
    ├── render.yaml
    └── server.js
```

## How to Run Locally

### 1. Backend
```bash
cd backend
npm install
npm start
```
Runs on `http://localhost:5000`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Opens on `http://localhost:5173`

## Demo Accounts

| Role    | Email                      | Password   |
|---------|----------------------------|------------|
| Admin   | admin@flowershop.com       | admin123   |
| Farmer  | farmer@flowershop.com      | farmer123  |

## Available Coupons

| Code       | Discount          | Min Order |
|------------|-------------------|-----------|
| BLOOM10    | 10% off           | ₹500      |
| FRESH50    | ₹50 flat          | ₹999      |
| WELCOME15  | 15% off           | ₹0        |

## Key Pages

| Path                  | Description                    |
|-----------------------|--------------------------------|
| `/`                   | Home                           |
| `/products`           | Shop with filters              |
| `/product/:id`        | Product detail + reviews       |
| `/occasion/:name`     | Occasion collections           |
| `/cart`               | Shopping cart                  |
| `/checkout`           | Checkout + delivery slots      |
| `/wishlist`           | Wishlist                       |
| `/orders`             | Order history + tracking       |
| `/profile`            | Profile + saved addresses      |
| `/farmer`             | Farmer dashboard               |
| `/alerts`             | Admin stock alerts             |
| `/admin`              | Admin panel + analytics        |

## Deployment

### Backend (Render / Railway)
- Use the included `render.yaml`
- Set environment variables: `JWT_SECRET`
- Optional: `MONGO_URI` when switching to MongoDB

### Frontend (Vercel / Netlify)
- Deploy the `frontend` folder
- Update API URL in `src/services/api.js` to your live backend

## Database

Currently uses a JSON file for easy local development.  
MongoDB migration path is prepared in `backend/models/mongo.js`.

## Deploy Online (Make it Public for All Users)

Follow these steps to put the website live so anyone can access it.

### 1. Deploy Backend (API)

**Option A: Render.com (Free)**
1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repository
4. Root Directory: `backend`
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add Environment Variable: `JWT_SECRET` = any long random string
8. Deploy

You will get a URL like: `https://bloomify-backend.onrender.com`

**Option B: Railway.app**
1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select the `backend` folder
4. Add `JWT_SECRET` variable
5. Deploy

### 2. Deploy Frontend

**Vercel (Recommended)**
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Root Directory: `frontend`
4. Framework Preset: Vite
5. Before deploying, update the API URL:

Edit `frontend/src/services/api.js`:
```js
const api = axios.create({
  baseURL: 'https://your-backend-url.onrender.com/api',  // ← your live backend URL
  headers: { 'Content-Type': 'application/json' }
})
```

6. Deploy

You will get a public URL like: `https://bloomify.vercel.app`

### 3. Final Steps
- Open the Vercel URL in any browser
- The website is now live for all users
- Share the link with customers and farmers

### Important
- Keep the backend service running (Render free tier sleeps after inactivity)
- For production, consider a paid plan or VPS for always-on backend
- Update CORS in `backend/server.js` if needed to allow your frontend domain

---

## Sitemap
Available at: `http://localhost:5000/api/seo/sitemap.xml`

---

Built for flower lovers. Ready for production.