<?php

namespace App\Models;

use CodeIgniter\Model;

class QuotationModel extends Model
{
    protected $table = 'quotation_requests';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'quote_number',
        'customer_id',
        'status',
        'message',
        'admin_response',
        'quoted_amount',
        'quoted_at'
    ];

    protected $useTimestamps = true;
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    protected $validationRules = [
        'customer_id' => 'required|integer',
        'message' => 'permit_empty|string',
        'status' => 'permit_empty|in_list[pending,reviewed,quoted,accepted,rejected,cancelled]'
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    /**
     * Generate unique quote number
     */
    public function generateQuoteNumber()
    {
        $date = date('Ymd');
        $lastQuote = $this->where('quote_number LIKE', "QT-{$date}-%")
            ->orderBy('id', 'DESC')
            ->first();

        if ($lastQuote) {
            $lastNumber = (int) substr($lastQuote['quote_number'], -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return "QT-{$date}-{$newNumber}";
    }

    /**
     * Get quotations with customer details
     */
    public function getQuotationsWithCustomer($customerId = null)
    {
        $builder = $this->db->table($this->table)
            ->select('quotation_requests.*, customers.first_name, customers.last_name, customers.email, customers.customer_type')
            ->join('customers', 'customers.id = quotation_requests.customer_id');

        if ($customerId) {
            $builder->where('quotation_requests.customer_id', $customerId);
        }

        return $builder->orderBy('quotation_requests.created_at', 'DESC')->get()->getResultArray();
    }

    /**
     * Get quotation with items
     */
    public function getQuotationWithItems($quotationId)
    {
        $quotation = $this->find($quotationId);
        
        if (!$quotation) {
            return null;
        }

        // Get quotation items
        $quotationItemModel = new \App\Models\QuotationItemModel();
        $quotation['items'] = $quotationItemModel->getItemsWithProducts($quotationId);

        // Get customer info
        $customerModel = new \App\Models\CustomerModel();
        $customer = $customerModel->find($quotation['customer_id']);
        if ($customer) {
            unset($customer['password']);
            $quotation['customer'] = $customer;
        }

        return $quotation;
    }
}
