<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class AdminFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // Check if user is authenticated and has admin role
        if (!isset($request->user)) {
            return service('response')
                ->setJSON(['error' => 'Authentication required'])
                ->setStatusCode(401);
        }

        if (!isset($request->user->role) || $request->user->role !== 'admin') {
            return service('response')
                ->setJSON(['error' => 'Admin access required'])
                ->setStatusCode(403);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Nothing to do after
    }
}
