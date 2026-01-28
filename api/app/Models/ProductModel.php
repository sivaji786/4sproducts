<?php

namespace App\Models;

use CodeIgniter\Model;

class ProductModel extends Model
{
    protected $table = 'products';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'name',
        'category',
        'image',
        'description',
        'full_description',
        'ingredients',
        'directions',
        'usp',
        'reconstitution_ratio',
        'allergen_advice',
        'price'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'name' => 'required|min_length[3]',
        'category' => 'required',
        'price' => 'required|decimal',
    ];

    protected $validationMessages = [
        'name' => [
            'required' => 'Product name is required',
            'min_length' => 'Product name must be at least 3 characters long'
        ],
        'category' => [
            'required' => 'Product category is required'
        ],
        'price' => [
            'required' => 'Product price is required',
            'decimal' => 'Price must be a valid number'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Get product with nutritional info
     */
    public function getProductWithNutrition($id)
    {
        $product = $this->find($id);
        
        if (!$product) {
            return null;
        }

        // Get nutritional info
        $nutritionModel = new NutritionalInfoModel();
        $nutrition = $nutritionModel->where('product_id', $id)->first();
        
        if ($nutrition) {
            $product['nutritionalInfo'] = $nutrition;
        }

        // Decode JSON fields
        if (isset($product['directions']) && is_string($product['directions'])) {
            $product['directions'] = json_decode($product['directions'], true);
        }
        if (isset($product['usp']) && is_string($product['usp'])) {
            $product['usp'] = json_decode($product['usp'], true);
        }

        // Get gallery images
        $imageModel = new ProductImageModel();
        $product['gallery'] = $imageModel->where('product_id', $id)->findAll();

        return $product;
    }

    /**
     * Get all products with nutritional info
     */
    public function getAllProductsWithNutrition()
    {
        $products = $this->findAll();
        $nutritionModel = new NutritionalInfoModel();

        foreach ($products as &$product) {
            $nutrition = $nutritionModel->where('product_id', $product['id'])->first();
            if ($nutrition) {
                $product['nutritionalInfo'] = $nutrition;
            }

            // Decode JSON fields
            if (isset($product['directions']) && is_string($product['directions'])) {
                $product['directions'] = json_decode($product['directions'], true);
            }
            if (isset($product['usp']) && is_string($product['usp'])) {
                $product['usp'] = json_decode($product['usp'], true);
            }

            // Get gallery images
            $imageModel = new ProductImageModel();
            $product['gallery'] = $imageModel->where('product_id', $product['id'])->findAll();
        }

        return $products;
    }

    /**
     * Get products by category
     */
    public function getByCategory($category)
    {
        return $this->where('category', $category)->findAll();
    }
}
