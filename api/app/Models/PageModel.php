<?php

namespace App\Models;

use CodeIgniter\Model;

class PageModel extends Model
{
    protected $table = 'pages';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'slug',
        'name',
        'content',
        'created_by',
        'is_active'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'slug' => 'required|is_unique[pages.slug,id,{id}]|alpha_dash',
        'name' => 'required|min_length[3]',
        'content' => 'required',
    ];

    protected $validationMessages = [
        'slug' => [
            'required' => 'Page slug is required',
            'is_unique' => 'This slug already exists',
            'alpha_dash' => 'Slug can only contain letters, numbers, dashes and underscores'
        ],
        'name' => [
            'required' => 'Page name is required',
            'min_length' => 'Page name must be at least 3 characters long'
        ],
        'content' => [
            'required' => 'Page content is required'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Get page by slug
     */
    public function getBySlug($slug)
    {
        $page = $this->where('slug', $slug)
                     ->where('is_active', 1)
                     ->first();
        
        if ($page && isset($page['content']) && is_string($page['content'])) {
            $page['content'] = json_decode($page['content'], true);
        }
        
        return $page;
    }

    /**
     * Get all active pages
     */
    public function getActivePages()
    {
        return $this->where('is_active', 1)->findAll();
    }

    /**
     * Update page content
     */
    public function updatePageContent($slug, $content)
    {
        $page = $this->where('slug', $slug)->first();
        
        if (!$page) {
            return false;
        }

        return $this->update($page['id'], [
            'content' => is_array($content) ? json_encode($content) : $content
        ]);
    }
}
