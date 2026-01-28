<?php

namespace App\Models;

use CodeIgniter\Model;

class VendorModel extends Model
{
    protected $table = 'vendors';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'name',
        'contact_person',
        'email',
        'phone',
        'address',
        'city',
        'state',
        'pincode',
        'gst_number',
        'category',
        'status',
        'rating',
        'total_orders',
        'joined_date',
        'products',
        'payment_terms',
        'notes'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'name' => 'required|min_length[3]',
        'contact_person' => 'required',
        'email' => 'required|valid_email',
        'phone' => 'required',
    ];

    protected $validationMessages = [
        'name' => [
            'required' => 'Vendor name is required',
            'min_length' => 'Vendor name must be at least 3 characters long'
        ],
        'email' => [
            'required' => 'Email is required',
            'valid_email' => 'Please provide a valid email address'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Get vendors by status
     */
    public function getByStatus($status)
    {
        return $this->where('status', $status)->findAll();
    }

    /**
     * Get active vendors
     */
    public function getActiveVendors()
    {
        return $this->where('status', 'active')->findAll();
    }

    /**
     * Override find to decode JSON fields
     */
    public function find($id = null)
    {
        $result = parent::find($id);
        
        if ($result && !is_array($result[0] ?? null)) {
            // Single result
            if (isset($result['products']) && is_string($result['products'])) {
                $result['products'] = json_decode($result['products'], true);
            }
        } elseif (is_array($result)) {
            // Multiple results
            foreach ($result as &$vendor) {
                if (isset($vendor['products']) && is_string($vendor['products'])) {
                    $vendor['products'] = json_decode($vendor['products'], true);
                }
            }
        }
        
        return $result;
    }

    /**
     * Override findAll to decode JSON fields
     */
    public function findAll(?int $limit = null, int $offset = 0)
    {
        $results = parent::findAll($limit, $offset);
        
        foreach ($results as &$vendor) {
            if (isset($vendor['products']) && is_string($vendor['products'])) {
                $vendor['products'] = json_decode($vendor['products'], true);
            }
        }
        
        return $results;
    }
}
