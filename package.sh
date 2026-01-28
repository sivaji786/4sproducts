#!/bin/bash

# package.sh - Bundle the application for deployment
# Usage: ./package.sh

echo "=========================================="
echo "    App Packaging Script"
echo "=========================================="

# 1. Prepare Environment
echo "Step 1: Preparing production environment..."
if [ -f ".env.production" ]; then
    cp .env.production .env
    echo "✓ Copied .env.production to .env"
else
    echo "! Warning: .env.production not found. Skipping env copy."
fi

# 2. Build Frontend
echo "Step 2: Building frontend..."
npm install
npm run build

if [ $? -ne 0 ]; then
    echo "✘ Error: Frontend build failed!"
    exit 1
fi
echo "✓ Frontend build complete."

# 3. Handle Permissions (Local)
echo "Step 3: Setting folder permissions..."
# Ensure writable and uploads are accessible before zipping
chmod -R 775 api/writable
chmod -R 775 api/public/uploads 2>/dev/null || mkdir -p api/public/uploads && chmod -R 775 api/public/uploads
echo "✓ Local permissions set (775)."

# 4. Create app.zip
echo "Step 4: Creating app.zip..."

# Check if zip is installed
if ! command -v zip &> /dev/null; then
    echo "✘ Error: 'zip' command not found. Please install it."
    exit 1
fi

# Remove existing zip if any
rm -f app.zip

# Add build files to the zip (including hidden files like .htaccess)
cd build && zip -r ../app.zip . && cd ..

# Add api files to the zip (from the root of the api folder)
# We now include vendor and writable as they are often needed for direct upload on shared hosting
zip -ru app.zip api -x "api/tests/*" "api/tests_results/*" "api/.git/*" "api/writable/debugbar/*"

echo "=========================================="
echo "✓ Success! Package created: app.zip"
echo "------------------------------------------"
echo "IMPORTANT SERVER PERMISSIONS:"
echo "After extracting on your server, ensure:"
echo "1. api/writable/        -> 755 or 775"
echo "2. api/public/uploads/  -> 755 or 775"
echo "------------------------------------------"
zip -sf app.zip | head -n 20
echo "=========================================="
