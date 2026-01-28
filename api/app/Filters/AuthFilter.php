<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $authHeader = $request->getHeaderLine('Authorization');
        
        if (!$authHeader) {
            return service('response')
                ->setJSON(['error' => 'No authorization token provided'])
                ->setStatusCode(401);
        }

        try {
            // Extract token from "Bearer <token>"
            $token = null;
            if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
                $token = $matches[1];
            }

            if (!$token) {
                return service('response')
                    ->setJSON(['error' => 'Invalid authorization format'])
                    ->setStatusCode(401);
            }

            // Decode and verify JWT token
            $secretKey = env('JWT_SECRET_KEY');
            $decoded = JWT::decode($token, new Key($secretKey, 'HS256'));

            // Store user data in request for use in controllers
            $request->user = $decoded;

        } catch (Exception $e) {
            return service('response')
                ->setJSON(['error' => 'Invalid or expired token: ' . $e->getMessage()])
                ->setStatusCode(401);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Nothing to do after
    }
}
