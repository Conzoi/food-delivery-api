# Food Delivery API

Backend REST API giống GrabFood / ShopeeFood.

## Tech Stack

- NodeJS
- ExpressJS
- MySQL
- JWT
- BCrypt
- VNPay
- Postman

## Features

- Authentication
- Restaurant CRUD
- Food CRUD
- Cart API
- Order API
- COD Payment
- VNPay Payment

## Run Project

```bash
npm install
npm run dev
```

## Environment Variables

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=food_delivery_db

JWT_SECRET=mysecretkey
```

## API Endpoints

### Auth

POST /api/auth/register

POST /api/auth/login

### Restaurants

GET /api/restaurants

POST /api/restaurants

PUT /api/restaurants/:id

DELETE /api/restaurants/:id

### Foods

GET /api/foods

POST /api/foods

PUT /api/foods/:id

DELETE /api/foods/:id

### Cart

POST /api/cart

GET /api/cart

PUT /api/cart/:id

DELETE /api/cart/:id

### Orders

POST /api/orders

GET /api/orders

GET /api/orders/:id