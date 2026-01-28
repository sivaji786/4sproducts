<?php

namespace App\Controllers;

use App\Models\CustomerModel;
use CodeIgniter\RESTful\ResourceController;

class CustomerController extends ResourceController
{
    protected $format = 'json';
    protected $modelName = 'App\Models\CustomerModel';

    /**
     * Get all customers (Admin only)
     * GET /api/customers
     */
    public function index()
    {
        $customerModel = new CustomerModel();
        $customers = $customerModel->findAll();

        // Remove passwords from response
        foreach ($customers as &$customer) {
            unset($customer['password']);
        }

        return $this->respond([
            'success' => true,
            'data' => $customers
        ]);
    }

    /**
     * Get single customer
     * GET /api/customers/:id
     */
    public function show($id = null)
    {
        $customerModel = new CustomerModel();
        $customer = $customerModel->find($id);

        if (!$customer) {
            return $this->failNotFound('Customer not found');
        }

        unset($customer['password']);

        return $this->respond([
            'success' => true,
            'data' => $customer
        ]);
    }

    /**
     * Update customer
     * PUT /api/customers/:id
     */
    public function update($id = null)
    {
        $customerModel = new CustomerModel();

        if (!$customerModel->find($id)) {
            return $this->failNotFound('Customer not found');
        }

        $data = [
            'first_name' => $this->request->getVar('firstName'),
            'last_name' => $this->request->getVar('lastName'),
            'phone' => $this->request->getVar('phone'),
            'customer_type' => $this->request->getVar('customerType'),
            'street' => $this->request->getVar('street'),
            'city' => $this->request->getVar('city'),
            'state' => $this->request->getVar('state'),
            'pincode' => $this->request->getVar('pincode'),
            'country' => $this->request->getVar('country'),
            'password' => $this->request->getVar('password'),
        ];

        // Only allow admin to update is_active
        $user = $this->request->user ?? null;
        if ($user && isset($user->role) && $user->role === 'admin') {
            $data['is_active'] = $this->request->getVar('isActive');
        }

        // Remove null values
        $data = array_filter($data, function($value) {
            return $value !== null;
        });

        if (!$customerModel->update($id, $data)) {
            return $this->failValidationErrors($customerModel->errors());
        }

        $customer = $customerModel->find($id);
        unset($customer['password']);

        return $this->respond([
            'success' => true,
            'message' => 'Customer updated successfully',
            'data' => $customer
        ]);
    }

    /**
     * Delete customer (Admin only)
     * DELETE /api/customers/:id
     */
    public function delete($id = null)
    {
        $customerModel = new CustomerModel();

        if (!$customerModel->find($id)) {
            return $this->failNotFound('Customer not found');
        }

        if (!$customerModel->delete($id)) {
            return $this->failServerError('Failed to delete customer');
        }

        return $this->respondDeleted([
            'success' => true,
            'message' => 'Customer deleted successfully'
        ]);
    }
}
