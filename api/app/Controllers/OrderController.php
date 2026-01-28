<?php

namespace App\Controllers;

use App\Models\OrderModel;
use App\Models\OrderItemModel;
use App\Models\ProductModel;
use CodeIgniter\API\ResponseTrait;

class OrderController extends BaseController
{
    use ResponseTrait;

    protected $orderModel;
    protected $orderItemModel;

    public function __construct()
    {
        $this->orderModel = new OrderModel();
        $this->orderItemModel = new OrderItemModel();
    }

    /**
     * Place a new order
     */
    public function placeOrder()
    {
        $json = $this->request->getJSON();
        
        if (!$json || !isset($json->items) || empty($json->items)) {
            return $this->fail('Invalid order data', 400);
        }

        $db = \Config\Database::connect();
        $db->transStart();

        try {
            $orderData = [
                'user_id' => $json->user_id ?? null,
                'total_amount' => $json->total_amount,
                'status' => 'pending',
                'shipping_address' => $json->shipping_address,
                'customer_name' => $json->customer_name,
                'customer_email' => $json->customer_email,
                'customer_phone' => $json->customer_phone ?? null,
            ];

            $orderId = $this->orderModel->insert($orderData);

            if (!$orderId) {
                throw new \Exception('Failed to create order');
            }

            foreach ($json->items as $item) {
                $itemData = [
                    'order_id' => $orderId,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'subtotal' => $item->quantity * $item->unit_price,
                ];

                $this->orderItemModel->insert($itemData);
            }

            $db->transComplete();

            if ($db->transStatus() === false) {
                return $this->fail('Transaction failed', 500);
            }

            return $this->respondCreated([
                'status' => 201,
                'message' => 'Order placed successfully',
                'order_id' => $orderId
            ]);

        } catch (\Exception $e) {
            $db->transRollback();
            return $this->fail($e->getMessage(), 500);
        }
    }

    /**
     * Get order details
     */
    public function getOrder($id)
    {
        $order = $this->orderModel->getOrderWithItems($id);
        
        if (!$order) {
            return $this->failNotFound('Order not found');
        }

        return $this->respond($order);
    }

    /**
     * Get user orders
     */
    public function getUserOrders($userId)
    {
        $orders = $this->orderModel->getUserOrders($userId);
        return $this->respond($orders);
    }

    /**
     * Get all orders (for admin)
     */
    public function index()
    {
        $orders = $this->orderModel->orderBy('created_at', 'DESC')->findAll();
        return $this->respond($orders);
    }

    /**
     * Update order status
     */
    public function updateStatus($id)
    {
        $json = $this->request->getJSON();
        
        if (!$json || !isset($json->status)) {
            return $this->fail('Status is required', 400);
        }

        if ($this->orderModel->update($id, ['status' => $json->status])) {
            return $this->respond(['message' => 'Order status updated successfully']);
        }

        return $this->fail('Failed to update order status');
    }
}
