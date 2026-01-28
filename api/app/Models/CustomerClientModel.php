<?php

namespace App\Models;

use CodeIgniter\Model;

class CustomerClientModel extends Model
{
    protected $table = 'customer_clients';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'customer_id',
        'name',
        'company_name',
        'mobile',
        'address'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'customer_id' => 'required|integer',
        'name' => 'required|min_length[2]|max_length[100]',
        'mobile' => 'required|min_length[10]|max_length[20]',
        'company_name' => 'permit_empty|max_length[150]',
        'address' => 'permit_empty',
    ];

    protected $validationMessages = [
        'name' => [
            'required' => 'Client name is required',
            'min_length' => 'Client name must be at least 2 characters long'
        ],
        'mobile' => [
            'required' => 'Mobile number is required',
            'min_length' => 'Please provide a valid mobile number'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;
}
