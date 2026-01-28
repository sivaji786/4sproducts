<?php

namespace App\Controllers;

use App\Models\VendorModel;
use CodeIgniter\RESTful\ResourceController;

class VendorController extends ResourceController
{
    protected $format = 'json';
    protected $modelName = 'App\Models\VendorModel';

    /**
     * Get all vendors (Admin only)
     * GET /api/vendors
     */
    public function index()
    {
        $vendorModel = new VendorModel();
        $vendors = $vendorModel->findAll();

        return $this->respond([
            'success' => true,
            'data' => $vendors
        ]);
    }

    /**
     * Get single vendor (Admin only)
     * GET /api/vendors/:id
     */
    public function show($id = null)
    {
        $vendorModel = new VendorModel();
        $vendor = $vendorModel->find($id);

        if (!$vendor) {
            return $this->failNotFound('Vendor not found');
        }

        return $this->respond([
            'success' => true,
            'data' => $vendor
        ]);
    }

    /**
     * Create vendor (Admin only)
     * POST /api/vendors
     */
    public function create()
    {
        $vendorModel = new VendorModel();

        $data = [
            'name' => $this->request->getPost('name'),
            'contact_person' => $this->request->getPost('contactPerson'),
            'email' => $this->request->getPost('email'),
            'phone' => $this->request->getPost('phone'),
            'address' => $this->request->getPost('address'),
            'city' => $this->request->getPost('city'),
            'state' => $this->request->getPost('state'),
            'pincode' => $this->request->getPost('pincode'),
            'gst_number' => $this->request->getPost('gstNumber'),
            'category' => $this->request->getPost('category'),
            'status' => $this->request->getPost('status') ?? 'pending',
            'rating' => $this->request->getPost('rating') ?? 0,
            'total_orders' => $this->request->getPost('totalOrders') ?? 0,
            'joined_date' => $this->request->getPost('joinedDate') ?? date('Y-m-d'),
            'products' => json_encode($this->request->getPost('products') ?? []),
            'payment_terms' => $this->request->getPost('paymentTerms'),
            'notes' => $this->request->getPost('notes')
        ];

        $vendorId = $vendorModel->insert($data);

        if (!$vendorId) {
            return $this->failValidationErrors($vendorModel->errors());
        }

        $vendor = $vendorModel->find($vendorId);

        return $this->respondCreated([
            'success' => true,
            'message' => 'Vendor created successfully',
            'data' => $vendor
        ]);
    }

    /**
     * Update vendor (Admin only)
     * PUT /api/vendors/:id
     */
    public function update($id = null)
    {
        $vendorModel = new VendorModel();

        if (!$vendorModel->find($id)) {
            return $this->failNotFound('Vendor not found');
        }

        $data = [
            'name' => $this->request->getVar('name'),
            'contact_person' => $this->request->getVar('contactPerson'),
            'email' => $this->request->getVar('email'),
            'phone' => $this->request->getVar('phone'),
            'address' => $this->request->getVar('address'),
            'city' => $this->request->getVar('city'),
            'state' => $this->request->getVar('state'),
            'pincode' => $this->request->getVar('pincode'),
            'gst_number' => $this->request->getVar('gstNumber'),
            'category' => $this->request->getVar('category'),
            'status' => $this->request->getVar('status'),
            'rating' => $this->request->getVar('rating'),
            'total_orders' => $this->request->getVar('totalOrders'),
            'joined_date' => $this->request->getVar('joinedDate'),
            'products' => json_encode($this->request->getVar('products') ?? []),
            'payment_terms' => $this->request->getVar('paymentTerms'),
            'notes' => $this->request->getVar('notes')
        ];

        if (!$vendorModel->update($id, $data)) {
            return $this->failValidationErrors($vendorModel->errors());
        }

        $vendor = $vendorModel->find($id);

        return $this->respond([
            'success' => true,
            'message' => 'Vendor updated successfully',
            'data' => $vendor
        ]);
    }

    /**
     * Delete vendor (Admin only)
     * DELETE /api/vendors/:id
     */
    public function delete($id = null)
    {
        $vendorModel = new VendorModel();

        if (!$vendorModel->find($id)) {
            return $this->failNotFound('Vendor not found');
        }

        if (!$vendorModel->delete($id)) {
            return $this->failServerError('Failed to delete vendor');
        }

        return $this->respondDeleted([
            'success' => true,
            'message' => 'Vendor deleted successfully'
        ]);
    }
}
