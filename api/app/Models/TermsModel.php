<?php

namespace App\Models;

use CodeIgniter\Model;

class TermsModel extends Model
{
    protected $table = 'terms_conditions';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'content',
        'last_updated'
    ];

    // Validation
    protected $validationRules = [
        'content' => 'required',
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Get current terms and conditions
     */
    public function getCurrentTerms()
    {
        $terms = $this->orderBy('last_updated', 'DESC')->first();
        
        if ($terms && isset($terms['content']) && is_string($terms['content'])) {
            $terms['content'] = json_decode($terms['content'], true);
        }
        
        return $terms;
    }

    /**
     * Update terms and conditions
     */
    public function updateTerms($content)
    {
        // Check if terms exist
        $existing = $this->first();
        
        $data = [
            'content' => json_encode($content),
            'last_updated' => date('Y-m-d H:i:s')
        ];
        
        if ($existing) {
            return $this->update($existing['id'], $data);
        } else {
            return $this->insert($data);
        }
    }
}
