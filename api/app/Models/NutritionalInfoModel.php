<?php

namespace App\Models;

use CodeIgniter\Model;

class NutritionalInfoModel extends Model
{
    protected $table = 'nutritional_info';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'product_id',
        'energy',
        'protein',
        'carbohydrate',
        'fiber',
        'sugar',
        'added_sugar',
        'fat',
        'saturated_fat',
        'cholesterol',
        'iron',
        'sodium'
    ];

    // Validation
    protected $validationRules = [
        'product_id' => 'required|integer',
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;
}
