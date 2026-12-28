# Database design (MongoDB)
All collections also have createdAt and updatedAt.

## users
name, email (unique), password (hashed), phone,
role ("customer" | "admin"), resetTokenHash, resetTokenExpires

## categories
name (unique), slug (unique)

## products
name, slug (unique), description, brand, category (-> categories),
price (NPR), stock, images [String], specs [{ key, value }],
ratingAverage, ratingCount

## carts
user (-> users, unique), items [{ product (-> products), quantity }]

## wishlists
user (-> users, unique), products [-> products]

## orders
user (-> users), items [{ product, name, price, image, quantity }],
address { fullName, phone, district, city, street },
itemsTotal, deliveryCharge, totalAmount,
status (Pending | Paid | Processing | Shipped | Delivered | Cancelled),
transactionUuid (unique), esewaRefId, paidAt

## reviews
user (-> users), product (-> products), rating (1-5), comment
One review per user per product.
