<?php

namespace App\Controllers;

use App\Models\PageModel;
use CodeIgniter\RESTful\ResourceController;

class TermsController extends ResourceController
{
    protected $format = 'json';

    /**
     * Get terms and conditions (Public)
     * GET /api/terms
     */
    public function index()
    {
        $pageModel = new PageModel();
        $page = $pageModel->getBySlug('terms-and-conditions');

        if (!$page) {
            return $this->failNotFound('Terms and conditions not found');
        }

        return $this->respond([
            'success' => true,
            'data' => $page
        ]);
    }

    /**
     * Update terms and conditions (Admin only)
     * PUT /api/terms
     */
    public function updateTerms()
    {
        $pageModel = new PageModel();
        $content = $this->request->getJSON(true);

        if (!$content) {
            return $this->failValidationError('Invalid terms content');
        }

        if (!$pageModel->updatePageContent('terms-and-conditions', $content)) {
            return $this->failServerError('Failed to update terms and conditions');
        }

        $page = $pageModel->getBySlug('terms-and-conditions');

        return $this->respond([
            'success' => true,
            'message' => 'Terms and conditions updated successfully',
            'data' => $page
        ]);
    }
}

