#!/bin/bash

# Database Import Script for Customer Portal
# This script imports the quotation tables into your database

echo "======================================"
echo "Customer Portal - Database Setup"
echo "======================================"
echo ""

# Database configuration
read -p "Enter MySQL username [root]: " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Enter MySQL password: " DB_PASS
echo ""

read -p "Enter database name: " DB_NAME

echo ""
echo "Importing schema..."
echo ""

# Import the schema
mysql -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" < api/database/schema.sql

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database schema imported successfully!"
    echo ""
    echo "The following tables were created/updated:"
    echo "  - quotation_requests"
    echo "  - quotation_items"
    echo ""
    echo "Next steps:"
    echo "1. Start the backend server (if not running)"
    echo "2. Start the frontend: npm run dev"
    echo "3. Test customer registration and login"
    echo ""
else
    echo ""
    echo "❌ Error importing schema. Please check:"
    echo "  - Database credentials are correct"
    echo "  - Database exists"
    echo "  - MySQL service is running"
    echo ""
    exit 1
fi
