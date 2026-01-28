<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

// Default route
$routes->get('/', 'Home::index');

// API Routes
$routes->group('api', function($routes) {
    // Single OPTIONS handler for all CORS preflight requests
    $routes->options('(:any)', function() { return; });

    // Authentication routes (no auth required)
    $routes->group('auth', function($routes) {
        $routes->post('admin/login', 'AuthController::adminLogin');
        $routes->post('customer/login', 'AuthController::customerLogin');
        $routes->post('customer/register', 'AuthController::customerRegister');
        $routes->post('logout', 'AuthController::logout');
        $routes->get('me', 'AuthController::me', ['filter' => 'auth']);
    });

    // Public routes (no auth required)
    $routes->get('products', 'ProductController::index');
    $routes->get('products/(:num)', 'ProductController::show/$1');
    $routes->get('terms', 'TermsController::index');

    // Protected routes (auth required)
    $routes->group('', ['filter' => 'auth'], function($routes) {
        
        // Customer routes (authenticated customers can access)
        $routes->get('customers/(:num)', 'CustomerController::show/$1');
        $routes->put('customers/(:num)', 'CustomerController::update/$1');

        // Customer Client Directory Routes
        $routes->group('customer/clients', function($routes) {
            $routes->get('', 'CustomerClientController::index');
            $routes->post('', 'CustomerClientController::create');
            $routes->put('(:num)', 'CustomerClientController::update/$1');
            $routes->delete('(:num)', 'CustomerClientController::delete/$1');
        });
        
        // Quotation routes (customer can create/view their own, admin can view/respond to all)
        $routes->get('quotations', 'QuotationController::index');
        $routes->get('quotations/(:num)', 'QuotationController::show/$1');
        $routes->post('quotations', 'QuotationController::create');
        $routes->put('quotations/(:num)/respond', 'QuotationController::respond/$1');
        $routes->delete('quotations/(:num)', 'QuotationController::delete/$1');
        
        // Admin-only routes
        $routes->group('', ['filter' => 'admin'], function($routes) {
            
            // Product management
            $routes->post('products', 'ProductController::create');
            $routes->put('products/(:num)', 'ProductController::update/$1');
            $routes->delete('products/(:num)', 'ProductController::delete/$1');
            
            // Customer management
            $routes->get('customers', 'CustomerController::index');
            $routes->delete('customers/(:num)', 'CustomerController::delete/$1');
            
            // Quotation management (admin responds to quotes)
            $routes->put('quotations/(:num)', 'QuotationController::update/$1');
            
            // Vendor management
            $routes->get('vendors', 'VendorController::index');
            $routes->get('vendors/(:num)', 'VendorController::show/$1');
            $routes->post('vendors', 'VendorController::create');
            $routes->put('vendors/(:num)', 'VendorController::update/$1');
            $routes->delete('vendors/(:num)', 'VendorController::delete/$1');
            
            // Terms management
            $routes->put('terms', 'TermsController::updateTerms');
            
            // Dashboard
            $routes->get('admin/stats', 'DashboardController::stats');
            $routes->get('admin/recent-activity', 'DashboardController::recentActivity');
            $routes->get('admin/recent-orders', 'DashboardController::recentOrders');

            // Order management (admin)
            $routes->get('orders', 'OrderController::index');
            $routes->put('orders/(:num)/status', 'OrderController::updateStatus/$1');
        });

        // Order routes for customers
        $routes->post('orders', 'OrderController::placeOrder');
        $routes->get('orders/user/(:num)', 'OrderController::getUserOrders/$1');
        $routes->get('orders/(:num)', 'OrderController::getOrder/$1');
    });
});
