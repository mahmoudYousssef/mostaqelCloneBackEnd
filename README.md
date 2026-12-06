# Mostaqel Backend API

REST API for a freelance marketplace, built with Node.js, Express and MongoDB. The frontend is in [Mostaqel](https://github.com/mahmoudYousssef/Mostaqel).

Built as the ITI graduation project by a team. My part: payments (Stripe and PayPal) and parts of the frontend and backend.

There is no live deployment right now.

## Features

- User accounts with JWT authentication and hashed passwords
- Projects, proposals, reviews, portfolio and skills
- Real-time messaging and conversations (Pusher, Ably, Socket.IO)
- Payments with Stripe and PayPal, plus balance, transactions and earnings
- Admin routes, complaints and notifications
- Request validation with Joi

## Tech stack

Node.js, Express, MongoDB with Mongoose, JWT, bcryptjs, Stripe, PayPal, Pusher, Ably, Socket.IO, Multer, Joi.

## Run locally

You need Node.js 18 or newer and a MongoDB database. Stripe, PayPal, Pusher and Ably accounts are needed for those features.

```bash
git clone https://github.com/mahmoudYousssef/mostaqelCloneBackEnd.git
cd mostaqelCloneBackEnd
npm install
```

Create `.env`:

```env
PORT=3344
MYDB=your_mongodb_connection_string
SECRET=your_jwt_secret
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
PUSHER_APP_ID=your_pusher_app_id
PUSHER_KEY=your_pusher_key
PUSHER_SECRET=your_pusher_secret
PUSHER_CLUSTER=your_pusher_cluster
ABLY_API_KEY=your_ably_api_key
```

```bash
npm start
```

The server listens on `PORT` (default 3344). `npm start` runs nodemon.

## Folder structure

```
controllers/   request handling and business logic
models/        Mongoose models
routes/        API routes
middlewares/   custom middleware
uploads/       uploaded files
static/        static files
index.js       entry point
```

## API routes

`/users`, `/messages`, `/conversations`, `/payment`, `/paypal`, `/categories`, `/proposals`, `/reviews`, `/projects`, `/complaints`, `/admins`, `/notifications`, `/skills`, `/portfolio`, `/balance`, `/transactions`, `/earning`, `/platformEarnings`
