# Mostaqel Backend API

REST API for a freelance marketplace, built with Node.js, Express and MongoDB. The frontend is in [Mostaqel](https://github.com/mahmoudYousssef/Mostaqel).

Built as the ITI graduation project by a team.


![Chrome showing a successful local categories endpoint response with seeded sample categories](docs/local-categories.png)

*Actual response from the running Express API on a local demo database. The [frontend repository](https://github.com/mahmoudYousssef/Mostaqel) shows the marketplace UI.*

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
npm ci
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

## Architecture decisions

- **Boundaries:** Express routes group actions by domain, controllers handle requests, and Mongoose models describe stored data. The frontend calls these interfaces rather than talking directly to the database.
- **Marketplace entities:** projects, proposals, profiles and reviews are separate collections connected by IDs. The demo seed is a way to see those relationships using a local database.
- **Third-party services:** payment and realtime flows depend on separately configured services. Start with a local database and the public `GET /categories` endpoint before exercising optional integrations. Use a throwaway database for the demo seed, and never use live payment keys for local testing.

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

## Demo data

`npm run seed` inserts a small set of demo records through the models: two clients, four freelancers with skills and portfolio items, five projects, five proposals and two reviews. Every seeded account uses an `@mostaqel.demo` email, which is how the script recognises its own rows, so it never touches real data. It is safe to re-run: it exits early if the demo rows are already there, and `node scripts/seed.js --force` wipes and re-inserts them.

```bash
MYDB="your_mongodb_connection_string" npm run seed
```

Demo logins (password `Demo1234!`): `sara.ibrahim@mostaqel.demo` (freelancer) and `nour.hassan@mostaqel.demo` (client).

## Optional integrations

Realtime chat (Pusher, Ably) and payments (Stripe, PayPal) are optional. Their clients are only created when the matching environment variables are set, so the API boots and serves everything else without them. With no keys, the messaging, balance, payment and payout endpoints return errors and the rest of the app works normally.
