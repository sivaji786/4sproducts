<?php

namespace App\Models;

use CodeIgniter\Model;

class ProductImageModel extends Model
{
    protected $table = 'product_images';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $allowedFields = [
        'product_id',
        'image_path'
    ];

    // Dates
    protected $useTimestamps = false; // The table has created_at with DEFAULT CURRENT_TIMESTAMP

    /**
     * Get images for a specific product
     */
    public function getByProductId($productId)
    {
        return $this->where('product_id', $productId)->findAll();
    }
}
