# Bloomify - Online Flower Shop

A complete, dynamic e-commerce website for selling flowers online.

## Features

- Beautiful flower-themed UI
- Product catalog with categories & search
- Shopping cart
- User authentication (Customer & Admin)
- **One-way MD5 password encryption** (as requested)
- Order management
- Payment gateway integration structure (demo mode + ready for Stripe/Razorpay)
- Admin dashboard (manage products, orders, users)
- Fully dynamic (backend API driven)

## Tech Stack

**Frontend**: React 18 + Vite + React Router + Axios  
**Backend**: Node.js + Express  
**Auth**: JWT + MD5 hashing  
**Storage**: JSON file (easy to migrate to MongoDB/PostgreSQL)

## Project Structure

```
flower-shop/
├── frontend/          # React application
└── backend/           # Express API
```

## How to Run

### 1. Backend

```bash
cd backend
npm install
npm start
```

Backend runs on `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Demo Credentials

**Admin Account**
- Email: `admin@flowershop.com`
- Password: `admin123`

## User Types

| Role     | Access                                      |
|----------|---------------------------------------------|
| Customer | Browse, Cart, Checkout, View own orders     |
| Farmer   | Upload stock, update quantities, trigger alerts |
| Admin    | Full access + Manage products/orders/users + View alerts |

## Farmer Stock Upload + Mobile Alerts

Farmers can log in and upload new flower stock.  
When stock is uploaded or updated:

1. An alert is created in the system
2. The shop owner (Admin) can view it at `/alerts`
3. **Mobile phone alerts** via Web Push Notifications (works on Android/iOS browsers)
4. HTML catalog can be generated at `GET /api/html/catalog`

### Enable Mobile Alerts
1. Login as Admin
2. Go to **Alerts** page
3. Click **Enable Mobile Alerts**
4. Allow notifications in your browser (especially on mobile)

### Demo Farmer Account
- Email: `farmer@flowershop.com`
- Password: `farmer123`

### Generate HTML Catalog
Visit: `http://localhost:5000/api/html/catalog`  
This returns a full static HTML page of all products (including farmer-uploaded stock).

## Payment Integration

The checkout currently uses a **demo payment flow**.  
To integrate a real payment gateway (Stripe, Razorpay, etc.):

1. Create a payment intent on the backend
2. Use the gateway's client SDK on the frontend
3. Confirm payment and then create the order

The order creation endpoint is already ready to receive `paymentId`.

## Security Note

MD5 is used exactly as requested for one-way encryption of passwords.  
**For production, replace MD5 with bcrypt** for stronger security.

---

Made with ❤️ for flower lovers.