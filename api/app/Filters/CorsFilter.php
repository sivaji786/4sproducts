<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class CorsFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // Get allowed origins from env or use default for development
        $allowedOrigins = env('CORS_ALLOWED_ORIGINS', 'http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173');
        $origin = $request->getHeaderLine('Origin');
        
        // Check if origin is allowed
        $allowedOriginsArray = explode(',', $allowedOrigins);
        $isAllowed = in_array($origin, $allowedOriginsArray) || $allowedOrigins === '*';
        
        // Handle preflight requests
        if ($request->getMethod() === 'options') {
            $response = service('response');
            $response->setHeader('Access-Control-Allow-Origin', $isAllowed ? $origin : $allowedOriginsArray[0]);
            $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
            $response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
            $response->setHeader('Access-Control-Allow-Credentials', 'true');
            $response->setHeader('Access-Control-Max-Age', '3600');
            $response->setStatusCode(200);
            return $response;
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Get allowed origins from env or use default for development
        $allowedOrigins = env('CORS_ALLOWED_ORIGINS', 'http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173');
        $origin = $request->getHeaderLine('Origin');
        
        // Check if origin is allowed
        $allowedOriginsArray = explode(',', $allowedOrigins);
        $isAllowed = in_array($origin, $allowedOriginsArray) || $allowedOrigins === '*';
        
        // Set CORS headers for all responses
        $response->setHeader('Access-Control-Allow-Origin', $isAllowed ? $origin : $allowedOriginsArray[0]);
        $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        $response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
        $response->setHeader('Access-Control-Allow-Credentials', 'true');
        
        return $response;
    }
}
