<?php

namespace App\Models;

use CodeIgniter\Model;

class OrderModel extends Model
{
    protected $table = 'orders';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'user_id',
        'total_amount',
        'status',
        'shipping_address',
        'customer_name',
        'customer_email',
        'customer_phone'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    /**
     * Get order with items
     */
    public function getOrderWithItems($id)
    {
        $order = $this->find($id);
        if (!$order) {
            return null;
        }

        $orderItemModel = new OrderItemModel();
        $order['items'] = $orderItemModel->where('order_id', $id)
            ->select('order_items.*, products.name as product_name, products.image as product_image')
            ->join('products', 'products.id = order_items.product_id')
            ->findAll();

        return $order;
    }

    /**
     * Get user orders
     */
    public function getUserOrders($userId)
    {
        return $this->where('user_id', $userId)
            ->orderBy('created_at', 'DESC')
            ->findAll();
    }
}
