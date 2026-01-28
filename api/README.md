# B2B Product Listing Application - API Backend

## Overview
This is a complete CodeIgniter 4 REST API backend for the B2B Product Listing Application.

## Features
- JWT-based authentication
- Admin and Customer user management
- Product CRUD with nutritional information
- Vendor management
- Terms & Conditions management
- CORS enabled for all origins
- RESTful API design

## Installation

### Prerequisites
- PHP 8.1 or higher
- MySQL 5.7 or higher
- Composer

### Setup Steps

1. **Install Dependencies**
   ```bash
   cd api
   composer install
   ```

2. **Configure Environment**
   - The `.env` file is already configured with:
     - Database: `product_listing_db`
     - Username: `root`
     - Password: `root`
     - JWT Secret Key

3. **Create Database**
   ```bash
   mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS product_listing_db"
   ```

4. **Run Database Schema**
   ```bash
   mysql -u root -proot product_listing_db < database/schema.sql
   ```

5. **Seed Database**
   ```bash
   mysql -u root -proot product_listing_db < database/seeder.sql
   ```

6. **Start Server**
   ```bash
   php -S localhost:8080 -t public
   ```

## API Endpoints

### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/customer/login` - Customer login
- `POST /api/auth/customer/register` - Customer registration
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user (requires auth)

### Products (Public)
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get single product

### Products (Admin Only)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Customers
- `GET /api/customers` - List all customers (Admin only)
- `GET /api/customers/:id` - Get customer details
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer (Admin only)

### Vendors (Admin Only)
- `GET /api/vendors` - List all vendors
- `GET /api/vendors/:id` - Get vendor details
- `POST /api/vendors` - Create vendor
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

### Terms & Conditions
- `GET /api/terms` - Get terms (Public)
- `PUT /api/terms` - Update terms (Admin only)

### Dashboard (Admin Only)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/recent-activity` - Recent activities
- `GET /api/admin/recent-orders` - Recent orders

## Default Credentials

### Admin
- Email: `admin@startrading.com`
- Password: `admin123`

### Sample Customer
- Email: `demo@customer.com`
- Password: `password123`

## Testing

### Test Admin Login
```bash
curl -X POST http://localhost:8080/api/auth/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@startrading.com","password":"admin123"}'
```

### Test Get Products
```bash
curl http://localhost:8080/api/products
```

### Test Customer Registration
```bash
curl -X POST http://localhost:8080/api/auth/customer/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"test123",
    "firstName":"Test",
    "lastName":"User",
    "phone":"+91 99999 99999"
  }'
```

## CORS Configuration
The API is configured to accept requests from all origins (`*`). This is set in:
- `.env` file: `CORS_ALLOWED_ORIGINS = *`
- `app/Filters/CorsFilter.php`

## Database Structure
- `users` - Admin users
- `customers` - Customer users (dealers, distributors, wholesalers, retailers)
- `products` - Product catalog
- `nutritional_info` - Nutritional information for products
- `vendors` - Vendor management
- `terms_conditions` - Terms and conditions content

## Security
- Passwords are hashed using PHP's `password_hash()` with bcrypt
- JWT tokens expire after 24 hours (configurable in `.env`)
- Authentication required for protected routes
- Admin-only routes have additional authorization checks
