<?php

namespace App\Controllers;

use App\Models\CustomerClientModel;
use CodeIgniter\RESTful\ResourceController;

class CustomerClientController extends ResourceController
{
    protected $format = 'json';
    protected $modelName = 'App\Models\CustomerClientModel';

    /**
     * Get all clients for the authenticated customer
     * GET /api/customer/clients
     */
    public function index()
    {
        $user = $this->request->user;
        
        if (!$user) {
            return $this->failUnauthorized('User not authenticated');
        }

        $clientModel = new CustomerClientModel();
        
        // Filter by customer_id
        $clientModel->where('customer_id', $user->id);

        // Search
        $search = $this->request->getVar('search');
        if ($search) {
            $clientModel->groupStart()
                ->like('name', $search)
                ->orLike('company_name', $search)
                ->orLike('mobile', $search)
                ->orLike('address', $search)
                ->groupEnd();
        }

        // Sorting
        $sort = $this->request->getVar('sort') ?? 'created_at';
        $order = $this->request->getVar('order') ?? 'desc';
        
        // Allowed sort fields
        $allowedSorts = ['name', 'company_name', 'mobile', 'created_at'];
        if (in_array($sort, $allowedSorts)) {
            $clientModel->orderBy($sort, $order);
        }

        $clients = $clientModel->findAll();

        return $this->respond([
            'success' => true,
            'data' => $clients
        ]);
    }

    /**
     * Create a new client
     * POST /api/customer/clients
     */
    public function create()
    {
        $user = $this->request->user;
        
        if (!$user) {
            return $this->failUnauthorized('User not authenticated');
        }

        $clientModel = new CustomerClientModel();

        $data = [
            'customer_id' => $user->id,
            'name' => $this->request->getVar('name'),
            'company_name' => $this->request->getVar('companyName'),
            'mobile' => $this->request->getVar('mobile'),
            'address' => $this->request->getVar('address'),
        ];

        if (!$clientModel->save($data)) {
            return $this->failValidationErrors($clientModel->errors());
        }

        return $this->respondCreated([
            'success' => true,
            'message' => 'Client added successfully',
            'data' => $clientModel->find($clientModel->getInsertID())
        ]);
    }

    /**
     * Update a client
     * PUT /api/customer/clients/:id
     */
    public function update($id = null)
    {
        $user = $this->request->user;
        
        if (!$user) {
            return $this->failUnauthorized('User not authenticated');
        }

        $clientModel = new CustomerClientModel();
        
        // Verify ownership
        $client = $clientModel->find($id);
        if (!$client || $client['customer_id'] != $user->id) {
            return $this->failNotFound('Client not found');
        }

        $data = [
            'name' => $this->request->getVar('name'),
            'company_name' => $this->request->getVar('companyName'),
            'mobile' => $this->request->getVar('mobile'),
            'address' => $this->request->getVar('address'),
        ];

        // Remove nulls
        $data = array_filter($data, function($v) { return !is_null($v); });

        if (!$clientModel->update($id, $data)) {
            return $this->failValidationErrors($clientModel->errors());
        }

        return $this->respond([
            'success' => true,
            'message' => 'Client updated successfully',
            'data' => $clientModel->find($id)
        ]);
    }

    /**
     * Delete a client
     * DELETE /api/customer/clients/:id
     */
    public function delete($id = null)
    {
        $user = $this->request->user;
        
        if (!$user) {
            return $this->failUnauthorized('User not authenticated');
        }

        $clientModel = new CustomerClientModel();
        
        // Verify ownership
        $client = $clientModel->find($id);
        if (!$client || $client['customer_id'] != $user->id) {
            return $this->failNotFound('Client not found');
        }

        if (!$clientModel->delete($id)) {
            return $this->failServerError('Failed to delete client');
        }

        return $this->respondDeleted([
            'success' => true,
            'message' => 'Client deleted successfully'
        ]);
    }
}
