<?php

namespace App\Models;

use CodeIgniter\Model;

class CustomerModel extends Model
{
    protected $table = 'customers';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'email',
        'password',
        'first_name',
        'last_name',
        'phone',
        'customer_type',
        'street',
        'city',
        'state',
        'pincode',
        'country',
        'is_active'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'email' => 'required|valid_email|is_unique[customers.email,id,{id}]',
        'password' => 'permit_empty|min_length[6]',
        'first_name' => 'required|min_length[2]',
        'last_name' => 'required|min_length[2]',
        'phone' => 'permit_empty|min_length[10]',
    ];

    protected $validationMessages = [
        'email' => [
            'required' => 'Email is required',
            'valid_email' => 'Please provide a valid email address',
            'is_unique' => 'This email is already registered'
        ],
        'password' => [
            'required' => 'Password is required',
            'min_length' => 'Password must be at least 6 characters long'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    // Callbacks
    protected $beforeInsert = ['hashPassword'];
    protected $beforeUpdate = ['hashPassword'];

    protected function hashPassword(array $data)
    {
        if (isset($data['data']['password'])) {
            $data['data']['password'] = password_hash($data['data']['password'], PASSWORD_DEFAULT);
        }
        return $data;
    }

    /**
     * Find customer by email
     */
    public function findByEmail($email)
    {
        return $this->where('email', $email)->first();
    }

    /**
     * Verify customer password
     */
    public function verifyPassword($email, $password)
    {
        $customer = $this->findByEmail($email);
        
        if (!$customer) {
            return false;
        }

        return password_verify($password, $customer['password']);
    }

    /**
     * Get active customers
     */
    public function getActiveCustomers()
    {
        return $this->where('is_active', true)->findAll();
    }
}
