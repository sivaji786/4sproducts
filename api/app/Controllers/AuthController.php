<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Models\CustomerModel;
use CodeIgniter\RESTful\ResourceController;
use Firebase\JWT\JWT;

class AuthController extends ResourceController
{
    protected $format = 'json';

    /**
     * Admin login
     * POST /api/auth/admin/login
     */
    public function adminLogin()
    {
        $rules = [
            'email' => 'required|valid_email',
            'password' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $json = $this->request->getJSON();
        $email = $json->email ?? $this->request->getPost('email');
        $password = $json->password ?? $this->request->getPost('password');

        $userModel = new UserModel();
        $user = $userModel->findByEmail($email);

        if (!$user || !password_verify($password, $user['password'])) {
            return $this->failUnauthorized('Invalid email or password');
        }

        // Generate JWT token
        $token = $this->generateToken($user, 'admin');

        // Remove password from response
        unset($user['password']);
        
        // Add role to user data
        $user['role'] = 'admin';

        return $this->respond([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => $user,
                'token' => $token
            ]
        ]);
    }

    /**
     * Customer login
     * POST /api/auth/customer/login
     */
    public function customerLogin()
    {
        $rules = [
            'email' => 'required|valid_email',
            'password' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $json = $this->request->getJSON();
        $email = $json->email ?? $this->request->getPost('email');
        $password = $json->password ?? $this->request->getPost('password');

        $customerModel = new CustomerModel();
        $customer = $customerModel->findByEmail($email);

        if (!$customer || !password_verify($password, $customer['password'])) {
            return $this->failUnauthorized('Invalid email or password');
        }

        if (!$customer['is_active']) {
            return $this->failForbidden('Account is inactive. Please contact support.');
        }

        // Generate JWT token
        $token = $this->generateToken($customer, 'customer');

        // Remove password from response
        unset($customer['password']);
        
        // Add role to customer data
        $customer['role'] = 'customer';

        return $this->respond([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => $customer,
                'token' => $token
            ]
        ]);
    }

    /**
     * Customer registration
     * POST /api/auth/customer/register
     */
    public function customerRegister()
    {
        $rules = [
            'email' => 'required|valid_email|is_unique[customers.email]',
            'password' => 'required|min_length[6]',
            'first_name' => 'required|min_length[2]',
            'last_name' => 'required|min_length[2]',
            'phone' => 'permit_empty|min_length[10]'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $json = $this->request->getJSON();
        $data = [
            'email' => $json->email ?? $this->request->getPost('email'),
            'password' => $json->password ?? $this->request->getPost('password'),
            'first_name' => $json->first_name ?? $this->request->getPost('first_name'),
            'last_name' => $json->last_name ?? $this->request->getPost('last_name'),
            'phone' => $json->phone ?? $this->request->getPost('phone'),
            'customer_type' => $json->customer_type ?? $this->request->getPost('customer_type') ?? 'retailer',
            'street' => $json->street ?? $this->request->getPost('street'),
            'city' => $json->city ?? $this->request->getPost('city'),
            'state' => $json->state ?? $this->request->getPost('state'),
            'pincode' => $json->pincode ?? $this->request->getPost('pincode'),
            'country' => $json->country ?? $this->request->getPost('country') ?? 'India',
            'is_active' => true
        ];

        $customerModel = new CustomerModel();
        $customerId = $customerModel->insert($data);

        if (!$customerId) {
            return $this->failServerError('Failed to create customer account');
        }

        $customer = $customerModel->find($customerId);
        unset($customer['password']);

        return $this->respondCreated([
            'success' => true,
            'message' => 'Registration successful',
            'data' => $customer
        ]);
    }

    /**
     * Get current user info
     * GET /api/auth/me
     */
    public function me()
    {
        // This requires auth filter
        $user = $this->request->user ?? null;

        if (!$user) {
            return $this->failUnauthorized('Not authenticated');
        }

        return $this->respond([
            'success' => true,
            'data' => $user
        ]);
    }

    /**
     * Logout
     * POST /api/auth/logout
     */
    public function logout()
    {
        // For JWT, logout is handled client-side by removing the token
        return $this->respond([
            'success' => true,
            'message' => 'Logged out successfully'
        ]);
    }

    /**
     * Generate JWT token
     */
    private function generateToken($user, $role)
    {
        $secretKey = env('JWT_SECRET_KEY');
        $timeToLive = env('JWT_TIME_TO_LIVE', 86400);
        $issuedAt = time();
        $expire = $issuedAt + $timeToLive;

        $payload = [
            'iat' => $issuedAt,
            'exp' => $expire,
            'id' => $user['id'],
            'email' => $user['email'],
            'firstName' => $user['first_name'],
            'lastName' => $user['last_name'],
            'role' => $role
        ];

        return JWT::encode($payload, $secretKey, 'HS256');
    }
}
