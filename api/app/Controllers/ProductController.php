<?php

namespace App\Controllers;

use App\Models\ProductModel;
use App\Models\NutritionalInfoModel;
use CodeIgniter\RESTful\ResourceController;
use App\Libraries\ImageLibrary;

class ProductController extends ResourceController
{
    protected $format = 'json';
    protected $modelName = 'App\Models\ProductModel';

    /**
     * Get all products
     * GET /api/products
     */
    public function index()
    {
        $productModel = new ProductModel();
        $products = $productModel->getAllProductsWithNutrition();

        return $this->respond([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get single product
     * GET /api/products/:id
     */
    public function show($id = null)
    {
        $productModel = new ProductModel();
        $product = $productModel->getProductWithNutrition($id);

        if (!$product) {
            return $this->failNotFound('Product not found');
        }

        return $this->respond([
            'success' => true,
            'data' => $product
        ]);
    }

    /**
     * Create product (Admin only)
     * POST /api/products
     */
    public function create()
    {
        $productModel = new ProductModel();
        $nutritionModel = new NutritionalInfoModel();

        $imagePath = null;
        $img = $this->request->getFile('image');
        if ($img && $img->isValid() && !$img->hasMoved()) {
            $newName = $img->getRandomName();
            $img->move(ROOTPATH . '../api/public/uploads/products', $newName);
            $imagePath = 'uploads/products/' . $newName;
            
            // Generate optimized sizes
            $imageLib = new ImageLibrary();
            $imageLib->generateSizes($imagePath);
        }

        // Handle Gallery Images (Multi-upload)
        $galleryImages = [];
        $files = $this->request->getFiles();
        if (isset($files['gallery'])) {
            foreach ($files['gallery'] as $imgFile) {
                if ($imgFile && $imgFile->isValid() && !$imgFile->hasMoved()) {
                    $newName = $imgFile->getRandomName();
                    $imgFile->move(ROOTPATH . '../api/public/uploads/products', $newName);
                    $path = 'uploads/products/' . $newName;
                    $galleryImages[] = $path;
                    
                    // Generate optimized sizes for gallery
                    $imageLib = new ImageLibrary();
                    $imageLib->generateSizes($path);
                }
            }
        }

        $data = [
            'name' => $this->request->getPost('name'),
            'category' => $this->request->getPost('category'),
            'image' => $imagePath,
            'description' => $this->request->getPost('description'),
            'full_description' => $this->request->getPost('fullDescription'),
            'ingredients' => $this->request->getPost('ingredients'),
            'directions' => $this->request->getPost('directions'), // CI4 handles array to JSON if cast in model
            'usp' => $this->request->getPost('usp'),
            'reconstitution_ratio' => $this->request->getPost('reconstitutionRatio'),
            'allergen_advice' => $this->request->getPost('allergenAdvice'),
            'price' => $this->request->getPost('price')
        ];

        // Directions and USP might come as JSON strings or arrays depending on how FormData is sent
        if (is_string($data['directions'])) {
            $data['directions'] = json_decode($data['directions'], true);
        }
        if (is_string($data['usp'])) {
            $data['usp'] = json_decode($data['usp'], true);
        }

        // CI4 Model handles encoding to JSON if we specify it in the model
        $data['directions'] = json_encode($data['directions']);
        $data['usp'] = json_encode($data['usp']);

        $productId = $productModel->insert($data);

        if (!$productId) {
            return $this->failValidationErrors($productModel->errors());
        }

        // Insert nutritional info if provided
        $nutritionalInfo = $this->request->getPost('nutritionalInfo');
        if (is_string($nutritionalInfo)) {
            $nutritionalInfo = json_decode($nutritionalInfo, true);
        }

        if ($nutritionalInfo) {
            $nutritionData = array_merge($nutritionalInfo, ['product_id' => $productId]);
            $nutritionModel->insert($nutritionData);
        }

        // Save gallery images
        if (!empty($galleryImages)) {
            $productImageModel = new \App\Models\ProductImageModel();
            foreach ($galleryImages as $path) {
                $productImageModel->insert([
                    'product_id' => $productId,
                    'image_path' => $path
                ]);
            }
        }

        $product = $productModel->getProductWithNutrition($productId);

        return $this->respondCreated([
            'success' => true,
            'message' => 'Product created successfully',
            'data' => $product
        ]);
    }

    /**
     * Update product (Admin only)
     * PUT /api/products/:id
     */
    public function update($id = null)
    {
        $productModel = new ProductModel();
        $nutritionModel = new NutritionalInfoModel();

        $existingProduct = $productModel->find($id);
        if (!$existingProduct) {
            return $this->failNotFound('Product not found');
        }

        $data = [
            'name' => $this->request->getVar('name'),
            'category' => $this->request->getVar('category'),
            'description' => $this->request->getVar('description'),
            'full_description' => $this->request->getVar('fullDescription'),
            'ingredients' => $this->request->getVar('ingredients'),
            'directions' => $this->request->getVar('directions'),
            'usp' => $this->request->getVar('usp'),
            'reconstitution_ratio' => $this->request->getVar('reconstitutionRatio'),
            'allergen_advice' => $this->request->getVar('allergenAdvice'),
            'price' => $this->request->getVar('price')
        ];

        // Handle Primary Image Upload
        $img = $this->request->getFile('image');
        if ($img && $img->isValid() && !$img->hasMoved()) {
            $newName = $img->getRandomName();
            $img->move(ROOTPATH . '../api/public/uploads/products', $newName);
            $data['image'] = 'uploads/products/' . $newName;
            
            // Generate optimized sizes
            $imageLib = new ImageLibrary();
            $imageLib->generateSizes($data['image']);
            
            if (!empty($existingProduct['image']) && strpos($existingProduct['image'], 'uploads/') === 0) {
                $oldPath = ROOTPATH . '../api/public/' . $existingProduct['image'];
                if (file_exists($oldPath)) {
                    unlink($oldPath);
                    $imageLib->deleteSizes($existingProduct['image']);
                }
            }
        }

        // Handle New Gallery Images
        $files = $this->request->getFiles();
        $newGalleryPaths = [];
        if (isset($files['new_gallery'])) {
            foreach ($files['new_gallery'] as $imgFile) {
                if ($imgFile && $imgFile->isValid() && !$imgFile->hasMoved()) {
                    $newName = $imgFile->getRandomName();
                    $imgFile->move(ROOTPATH . '../api/public/uploads/products', $newName);
                    $path = 'uploads/products/' . $newName;
                    $newGalleryPaths[] = $path;

                    // Generate optimized sizes for gallery
                    $imageLib = new ImageLibrary();
                    $imageLib->generateSizes($path);
                }
            }
        }

        // Handle Removing Gallery Images
        $removeImageIds = $this->request->getVar('remove_gallery_ids');
        if ($removeImageIds) {
            if (is_string($removeImageIds)) {
                $removeImageIds = json_decode($removeImageIds, true);
            }
            $productImageModel = new \App\Models\ProductImageModel();
            foreach ($removeImageIds as $imgId) {
                $img = $productImageModel->find($imgId);
                if ($img && $img['product_id'] == $id) {
                    $filePath = ROOTPATH . '../api/public/' . $img['image_path'];
                    if (file_exists($filePath)) {
                        unlink($filePath);
                        $imageLib = new ImageLibrary();
                        $imageLib->deleteSizes($img['image_path']);
                    }
                    $productImageModel->delete($imgId);
                }
            }
        }

        if (is_string($data['directions'])) {
            $data['directions'] = json_decode($data['directions'], true);
        }
        if (is_string($data['usp'])) {
            $data['usp'] = json_decode($data['usp'], true);
        }

        $data['directions'] = json_encode($data['directions']);
        $data['usp'] = json_encode($data['usp']);

        if (!$productModel->update($id, $data)) {
            return $this->failValidationErrors($productModel->errors());
        }

        // Update nutritional info
        $nutritionalInfo = $this->request->getVar('nutritionalInfo');
        if (is_string($nutritionalInfo)) {
            $nutritionalInfo = json_decode($nutritionalInfo, true);
        }

        if ($nutritionalInfo) {
            $existing = $nutritionModel->where('product_id', $id)->first();
            if ($existing) {
                $nutritionModel->update($existing['id'], $nutritionalInfo);
            } else {
                $nutritionData = array_merge($nutritionalInfo, ['product_id' => $id]);
                $nutritionModel->insert($nutritionData);
            }
        }

        // Save new gallery images
        if (!empty($newGalleryPaths)) {
            $productImageModel = new \App\Models\ProductImageModel();
            foreach ($newGalleryPaths as $path) {
                $productImageModel->insert([
                    'product_id' => $id,
                    'image_path' => $path
                ]);
            }
        }

        $product = $productModel->getProductWithNutrition($id);

        return $this->respond([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => $product
        ]);
    }

    /**
     * Delete product (Admin only)
     * DELETE /api/products/:id
     */
    public function delete($id = null)
    {
        $productModel = new ProductModel();

        if (!$productModel->find($id)) {
            return $this->failNotFound('Product not found');
        }

        // Cleanup images
        if (!empty($existingProduct['image'])) {
            $imageLib = new ImageLibrary();
            $imageLib->deleteSizes($existingProduct['image']);
            // Original image delete is usually handled in model or by separate unlink if not using SoftDeletes
            // Assuming we want to delete original too as per the code above
            $origPath = ROOTPATH . 'public/' . $existingProduct['image'];
            if (file_exists($origPath)) unlink($origPath);
        }

        if (!$productModel->delete($id)) {
            return $this->failServerError('Failed to delete product');
        }

        return $this->respondDeleted([
            'success' => true,
            'message' => 'Product deleted successfully'
        ]);
    }
}
