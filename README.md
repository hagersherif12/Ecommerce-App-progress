# Product Management API System

Backend API for managing users, categories, and products with authentication, authorization, image uploads, validation, and global error handling.

## Run Project

1. Install dependencies:
   - `npm install`
2. Make sure MongoDB is running.
3. Update `.env` values.
   - Or copy `.env.example` then fill values.
4. Start server:
   - `npm run dev`

## Base URL

- `http://localhost:5000`

## Main Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Categories
- `GET /api/categories`
- `GET /api/categories/:id`
- `POST /api/categories` (admin only)
- `PUT /api/categories/:id` (admin only)
- `DELETE /api/categories/:id` (admin only)

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin only)
- `PUT /api/products/:id` (admin only)
- `DELETE /api/products/:id` (admin only)
- `POST /api/products/:id/upload-image` (admin only)

## Authentication

For protected routes, send:

- `Authorization: Bearer <token>`

## Static Files

Uploaded images are available from:

- `/uploads/<fileName>`

## Postman

- Import `Product-Management-API.postman_collection.json`
