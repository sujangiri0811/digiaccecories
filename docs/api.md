# API routes (all start with /api)
Access: Public, User (logged in), Admin

| Method | Route | Access |
|---|---|---|
| POST | /auth/register, /auth/login | Public |
| POST | /auth/forgot-password, /auth/reset-password/:token | Public |
| POST | /auth/logout | User |
| GET, PUT | /users/me | User |
| GET | /users | Admin |
| GET | /categories, /products, /products/:slug | Public |
| POST | /categories, /products | Admin |
| PUT, DELETE | /categories/:id, /products/:id | Admin |
| GET | /cart | User |
| POST | /cart/items | User |
| PUT, DELETE | /cart/items/:productId | User |
| GET | /wishlist | User |
| POST, DELETE | /wishlist/:productId | User |
| POST | /orders | User |
| GET | /orders/mine, /orders/:id | User |
| PUT | /orders/:id/cancel | User |
| GET | /orders | Admin |
| PUT | /orders/:id/status | Admin |
| POST | /payments/esewa/initiate | User |
| GET | /payments/esewa/verify | User |
| GET | /products/:id/reviews | Public |
| POST | /products/:id/reviews | User |
