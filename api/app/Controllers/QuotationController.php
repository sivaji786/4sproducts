<?php

namespace App\Controllers;

use App\Models\QuotationModel;
use App\Models\QuotationItemModel;
use App\Models\ProductModel;
use CodeIgniter\RESTful\ResourceController;

class QuotationController extends ResourceController
{
    protected $format = 'json';
    protected $modelName = 'App\Models\QuotationModel';

    /**
     * Get all quotations (customer sees only their quotes, admin sees all)
     * GET /api/quotations
     */
    public function index()
    {
        $user = $this->request->user ?? null;

        if (!$user) {
            return $this->failUnauthorized('Not authenticated');
        }

        $quotationModel = new QuotationModel();

        // If customer, only show their quotations
        if ($user->role === 'customer') {
            $quotations = $quotationModel->getQuotationsWithCustomer($user->id);
        } else {
            // Admin can see all quotations
            $quotations = $quotationModel->getQuotationsWithCustomer();
        }

        return $this->respond([
            'success' => true,
            'data' => $quotations
        ]);
    }

    /**
     * Get single quotation with items
     * GET /api/quotations/:id
     */
    public function show($id = null)
    {
        $user = $this->request->user ?? null;

        if (!$user) {
            return $this->failUnauthorized('Not authenticated');
        }

        $quotationModel = new QuotationModel();
        $quotation = $quotationModel->getQuotationWithItems($id);

        if (!$quotation) {
            return $this->failNotFound('Quotation not found');
        }

        // Customers can only view their own quotations
        if ($user->role === 'customer' && $quotation['customer_id'] != $user->id) {
            return $this->failForbidden('Access denied');
        }

        return $this->respond([
            'success' => true,
            'data' => $quotation
        ]);
    }

    /**
     * Create new quotation request
     * POST /api/quotations
     */
    public function create()
    {
        $user = $this->request->user ?? null;

        if (!$user || $user->role !== 'customer') {
            return $this->failUnauthorized('Customer authentication required');
        }

        $json = $this->request->getJSON();
        
        $quotationModel = new QuotationModel();
        $quotationItemModel = new QuotationItemModel();

        // Start transaction
        $db = \Config\Database::connect();
        $db->transStart();

        try {
            // Generate quote number
            $quoteNumber = $quotationModel->generateQuoteNumber();

            // Prepare quotation data
            $quotationData = [
                'quote_number' => $quoteNumber,
                'customer_id' => $user->id,
                'status' => 'pending',
                'message' => $json->message ?? null
            ];

            $quotationId = $quotationModel->insert($quotationData);

            if (!$quotationId) {
                throw new \Exception('Failed to create quotation request');
            }

            // Insert quotation items
            if (isset($json->items) && is_array($json->items)) {
                foreach ($json->items as $item) {
                    // Verify product exists
                    $productModel = new ProductModel();
                    $product = $productModel->find($item->product_id);

                    if (!$product) {
                        throw new \Exception("Product not found: {$item->product_id}");
                    }

                    $itemData = [
                        'quotation_id' => $quotationId,
                        'product_id' => $item->product_id,
                        'product_name' => $product['name'],
                        'quantity' => $item->quantity,
                        'notes' => $item->notes ?? null
                    ];

                    if (!$quotationItemModel->insert($itemData)) {
                        throw new \Exception('Failed to create quotation items');
                    }
                }
            }

            $db->transComplete();

            if ($db->transStatus() === false) {
                return $this->failServerError('Failed to create quotation request');
            }

            $quotation = $quotationModel->getQuotationWithItems($quotationId);

            return $this->respondCreated([
                'success' => true,
                'message' => 'Quotation request submitted successfully',
                'data' => $quotation
            ]);

        } catch (\Exception $e) {
            $db->transRollback();
            return $this->failServerError($e->getMessage());
        }
    }

    /**
     * Update quotation (admin responds with quote)
     * PUT /api/quotations/:id
     */
    public function update($id = null)
    {
        $user = $this->request->user ?? null;

        if (!$user || $user->role !== 'admin') {
            return $this->failForbidden('Admin access required');
        }

        $quotationModel = new QuotationModel();
        $quotation = $quotationModel->find($id);

        if (!$quotation) {
            return $this->failNotFound('Quotation not found');
        }

        $json = $this->request->getJSON();
        
        // Update quotation
        $data = [
            'status' => $json->status ?? $quotation['status'],
            'admin_response' => $json->admin_response ?? $quotation['admin_response'],
            'quoted_amount' => $json->quoted_amount ?? $quotation['quoted_amount']
        ];

        // Set quoted_at timestamp if status is being changed to 'quoted'
        if ($data['status'] === 'quoted' && $quotation['status'] !== 'quoted') {
            $data['quoted_at'] = date('Y-m-d H:i:s');
        }

        if (!$quotationModel->update($id, $data)) {
            return $this->failValidationErrors($quotationModel->errors());
        }

        // Update item prices if provided
        if (isset($json->items) && is_array($json->items)) {
            $quotationItemModel = new QuotationItemModel();
            foreach ($json->items as $item) {
                if (isset($item->id) && isset($item->unit_price)) {
                    $quotationItemModel->update($item->id, [
                        'unit_price' => $item->unit_price
                    ]);
                }
            }
        }

        $updatedQuotation = $quotationModel->getQuotationWithItems($id);

        return $this->respond([
            'success' => true,
            'message' => 'Quotation updated successfully',
            'data' => $updatedQuotation
        ]);
    }

    /**
     * Customer accepts/rejects quotation
     * PUT /api/quotations/:id/respond
     */
    public function respondToQuotation($id = null)
    {
        $user = $this->request->user ?? null;

        if (!$user || $user->role !== 'customer') {
            return $this->failUnauthorized('Customer authentication required');
        }

        $quotationModel = new QuotationModel();
        $quotation = $quotationModel->find($id);

        if (!$quotation) {
            return $this->failNotFound('Quotation not found');
        }

        if ($quotation['customer_id'] != $user->id) {
            return $this->failForbidden('Access denied');
        }

        if ($quotation['status'] !== 'quoted') {
            return $this->failValidationErrors(['status' => 'Can only respond to quoted requests']);
        }

        $json = $this->request->getJSON();
        $action = $json->action ?? null; // 'accept' or 'reject'

        if (!in_array($action, ['accept', 'reject'])) {
            return $this->failValidationErrors(['action' => 'Action must be accept or reject']);
        }

        $status = $action === 'accept' ? 'accepted' : 'rejected';

        if (!$quotationModel->update($id, ['status' => $status])) {
            return $this->failServerError('Failed to update quotation');
        }

        $updatedQuotation = $quotationModel->getQuotationWithItems($id);

        return $this->respond([
            'success' => true,
            'message' => "Quotation {$action}ed successfully",
            'data' => $updatedQuotation
        ]);
    }

    /**
     * Cancel quotation request
     * DELETE /api/quotations/:id
     */
    public function delete($id = null)
    {
        $user = $this->request->user ?? null;

        if (!$user) {
            return $this->failUnauthorized('Not authenticated');
        }

        $quotationModel = new QuotationModel();
        $quotation = $quotationModel->find($id);

        if (!$quotation) {
            return $this->failNotFound('Quotation not found');
        }

        // Customers can only cancel their own pending quotations
        if ($user->role === 'customer') {
            if ($quotation['customer_id'] != $user->id) {
                return $this->failForbidden('Access denied');
            }

            if (!in_array($quotation['status'], ['pending', 'reviewed'])) {
                return $this->failForbidden('Can only cancel pending or reviewed quotations');
            }
        }

        // Update status to cancelled instead of deleting
        if (!$quotationModel->update($id, ['status' => 'cancelled'])) {
            return $this->failServerError('Failed to cancel quotation');
        }

        return $this->respond([
            'success' => true,
            'message' => 'Quotation cancelled successfully'
        ]);
    }
}
