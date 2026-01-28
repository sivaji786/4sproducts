<?php

namespace App\Models;

use CodeIgniter\Model;

class QuotationItemModel extends Model
{
    protected $table = 'quotation_items';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'quotation_id',
        'product_id',
        'product_name',
        'quantity',
        'unit_price',
        'notes'
    ];

    protected $useTimestamps = false;

    protected $validationRules = [
        'quotation_id' => 'required|integer',
        'product_id' => 'required|integer',
        'product_name' => 'required|min_length[2]',
        'quantity' => 'required|integer|greater_than[0]'
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Get items with product details
     */
    public function getItemsWithProducts($quotationId)
    {
        return $this->db->table($this->table)
            ->select('quotation_items.*, products.image, products.category, products.description')
            ->join('products', 'products.id = quotation_items.product_id', 'left')
            ->where('quotation_items.quotation_id', $quotationId)
            ->get()
            ->getResultArray();
    }
}
