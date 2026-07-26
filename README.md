# Backend_Making_Staff_1

A small Node.js + Express project that implements a basic shop/admin system with owners, users and products. The app uses EJS for server-side views, MongoDB via Mongoose for persistence, and several middleware utilities for sessions, file uploads and authentication.

## Tech stack

- Node.js
- Express
- EJS (views)
- MongoDB (Mongoose)
- Multer (file uploads)
- JSON Web Tokens (jsonwebtoken)
- bcrypt (password hashing)
- dotenv / config for configuration

## Project structure (important files)

- `app.js` - application entrypoint and main router mounting
- `config/mongoose-connection.js` - MongoDB connection
- `config/development.json` - development configuration (contains `MONGODB_URI`)
- `config/keys.js` - JWT / secret related values (reads from env)
- `controllers/` - controllers (e.g. `authController.js`)
- `models/` - Mongoose models (`owner-model.js`, `product-model.js`, `user-models.js`)
- `routes/` - Express routers (`index.js`, `ownersRouter.js`, `productsRouter.js`, `usersRouter.js`)
- `views/` - EJS views
- `public/` - static assets (stylesheets, client JS, images)

## Features

- Owner, user and product management (routes under `/owners`, `/users`, `/products`)
- Session-based flash messages
- JWT helpers for token generation (see `utils/generatetoken.js`)
- File uploads handled with Multer (`config/multer-config.js`)

## Requirements

- Node.js (recommend 16.x or later)
- MongoDB (local or remote)

## Environment / Configuration

This project uses `dotenv` and `config`.

Important configuration values:

- `MONGODB_URI` — default DB connection in `config/development.json` (example: `mongodb://127.0.0.1:27017`).
- `EXPRESS_SESSION_SECRET` — secret for `express-session` (used in `app.js`), set in environment or `.env`.
- `JWT_KEY` — JWT signing key (referenced from `config/keys.js`, provided via environment variable).

Create a `.env` file at the project root (not committed) with the values, for example:

```
EXPRESS_SESSION_SECRET=your_session_secret_here
JWT_KEY=your_jwt_secret_here
MONGODB_URI=mongodb://127.0.0.1:27017/your-db-name
```

Note: `config/development.json` already includes a `MONGODB_URI` default: `mongodb://127.0.0.1:27017` — you can override with `MONGODB_URI` in `.env` or environment.

## Install

1. Clone or copy the repository.
2. Install dependencies:

```bash
npm install
```

## Run the app

Start the app with Node (the project entry point is `app.js`):

```bash
node app.js
```

By default the app listens on port `3000`. Open http://localhost:3000 in your browser.

If you prefer an `npm` script, add this to your `package.json` under `scripts`:

```json
"start": "node app.js"
```

Then run:

```bash
npm start
```

## Routes overview

- `/` - main index (see `routes/index.js`)
- `/owners` - owner administration
- `/users` - user flows (login/register)
- `/products` - product listing / creation

Explore the routes and views to understand the available pages and forms.

## Development notes

- Views are EJS templates located in `views/`. Partials are in `views/partials/`.
- Static files are served from `public/`.
- DB connection logic lives in `config/mongoose-connection.js`.
- Multer configuration is in `config/multer-config.js` for handling product images.

## Contributing

1. Open an issue to discuss proposed changes.
2. Make a feature branch.
3. Create a pull request describing your changes.

## License

This project does not currently include a license. Add one if you intend to publish.

---

If you'd like, I can:

- add a `start` script to `package.json` (safe change),
- add a `.env.example` file documenting required env vars, or
- run a quick pass to fix `config/keys.js` if you'd like it to export values correctly.

Tell me which of those you'd like me to do next.
