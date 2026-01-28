<?php

namespace App\Controllers;

use App\Models\ProductModel;
use App\Models\CustomerModel;
use App\Models\VendorModel;
use CodeIgniter\RESTful\ResourceController;

class DashboardController extends ResourceController
{
    protected $format = 'json';

    /**
     * Get dashboard statistics (Admin only)
     * GET /api/admin/stats
     */
    public function stats()
    {
        $productModel = new ProductModel();
        $customerModel = new CustomerModel();
        $vendorModel = new VendorModel();

        $totalProducts = $productModel->countAll();
        $totalCustomers = $customerModel->countAll();
        $activeCustomers = $customerModel->where('is_active', true)->countAllResults();
        $totalVendors = $vendorModel->countAll();
        $activeVendors = $vendorModel->where('status', 'active')->countAllResults();

        $stats = [
            'totalProducts' => $totalProducts,
            'totalCustomers' => $totalCustomers,
            'activeCustomers' => $activeCustomers,
            'totalVendors' => $totalVendors,
            'activeVendors' => $activeVendors,
            'totalRevenue' => '₹45,280',
            'totalOrders' => 156,
            'revenueChange' => '+12% from last month',
            'ordersChange' => '+8% from last month',
            'customersChange' => '+5 new customers'
        ];

        return $this->respond([
            'success' => true,
            'data' => $stats
        ]);
    }

    /**
     * Get recent activity (Admin only)
     * GET /api/admin/recent-activity
     */
    public function recentActivity()
    {
        // Mock data for now - in production, this would come from an activity log table
        $activities = [
            [
                'id' => 1,
                'action' => 'New customer registered',
                'customer' => 'John Doe',
                'time' => '2 hours ago',
                'status' => 'completed'
            ],
            [
                'id' => 2,
                'action' => 'Product updated',
                'product' => 'Sambar Premix',
                'time' => '5 hours ago',
                'status' => 'completed'
            ],
            [
                'id' => 3,
                'action' => 'New vendor added',
                'vendor' => 'Spice Masters',
                'time' => '1 day ago',
                'status' => 'completed'
            ]
        ];

        return $this->respond([
            'success' => true,
            'data' => $activities
        ]);
    }

    /**
     * Get recent orders (Admin only)
     * GET /api/admin/recent-orders
     */
    public function recentOrders()
    {
        // Mock data for now - in production, this would come from an orders table
        $orders = [
            [
                'id' => 'ORD-001',
                'customer' => 'Rajesh Kumar',
                'product' => 'Sambar Premix',
                'quantity' => 2,
                'amount' => '₹398',
                'status' => 'processing',
                'date' => '2025-12-25'
            ],
            [
                'id' => 'ORD-002',
                'customer' => 'Priya Sharma',
                'product' => 'Rasam Premix',
                'quantity' => 1,
                'amount' => '₹185',
                'status' => 'shipped',
                'date' => '2025-12-24'
            ]
        ];

        return $this->respond([
            'success' => true,
            'data' => $orders
        ]);
    }
}
