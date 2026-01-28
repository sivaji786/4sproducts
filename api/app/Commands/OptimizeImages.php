<?php

namespace App\Commands;

use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;
use App\Models\ProductModel;
use App\Models\ProductImageModel;
use App\Libraries\ImageLibrary;

class OptimizeImages extends BaseCommand
{
    protected $group       = 'Maintenance';
    protected $name        = 'optimize:images';
    protected $description = 'Generates Thumb, Medium, and Large sizes for all existing product and gallery images.';

    public function run(array $params)
    {
        $productModel = new ProductModel();
        $galleryModel = new ProductImageModel();
        $imageLib     = new ImageLibrary();

        CLI::write('Starting Image Optimization...', 'yellow');

        // Process Products
        $products = $productModel->findAll();
        CLI::write('Processing ' . count($products) . ' products...', 'cyan');
        
        foreach ($products as $product) {
            if (!empty($product['image'])) {
                CLI::print('Optimizing: ' . $product['name'] . ' (Root Image)... ');
                if ($imageLib->generateSizes($product['image'])) {
                    CLI::write('DONE', 'green');
                } else {
                    CLI::write('FAILED (File not found)', 'red');
                }
            }
        }

        // Process Gallery
        $galleryItems = $galleryModel->findAll();
        CLI::write('Processing ' . count($galleryItems) . ' gallery images...', 'cyan');

        foreach ($galleryItems as $item) {
            if (!empty($item['image_path'])) {
                CLI::print('Optimizing Gallery Item ID ' . $item['id'] . '... ');
                if ($imageLib->generateSizes($item['image_path'])) {
                    CLI::write('DONE', 'green');
                } else {
                    CLI::write('FAILED (File not found)', 'red');
                }
            }
        }

        CLI::write('Image Optimization Complete!', 'green');
    }
}
