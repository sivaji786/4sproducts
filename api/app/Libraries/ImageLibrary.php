<?php

namespace App\Libraries;

use Config\Services;

class ImageLibrary
{
    /**
     * Generate thumb, medium, and large versions of an image
     * 
     * @param string $sourcePath Path relative to public/ e.g. 'uploads/products/image.jpg'
     * @return bool
     */
    public function generateSizes(string $sourcePath): bool
    {
        $fullSourcePath = ROOTPATH . 'public/' . $sourcePath;
        
        if (!file_exists($fullSourcePath)) {
            return false;
        }

        $pathInfo = pathinfo($fullSourcePath);
        $extension = $pathInfo['extension'];
        $baseName = $pathInfo['dirname'] . '/' . $pathInfo['filename'];

        $sizes = [
            'thumb'  => 150,
            'medium' => 400,
            'large'  => 800
        ];

        $imageService = Services::image();

        foreach ($sizes as $suffix => $size) {
            $targetPath = $baseName . '_' . $suffix . '.' . $extension;
            
            try {
                $imageService->withFile($fullSourcePath)
                    ->resize($size, $size, true, 'height') // Maintain aspect ratio based on height
                    ->save($targetPath);
            } catch (\Exception $e) {
                log_message('error', "Image resizing failed for $suffix: " . $e->getMessage());
                continue;
            }
        }

        return true;
    }

    /**
     * Delete all resized versions of an image
     * 
     * @param string $sourcePath Path relative to public/
     */
    public function deleteSizes(string $sourcePath): void
    {
        $fullSourcePath = ROOTPATH . 'public/' . $sourcePath;
        $pathInfo = pathinfo($fullSourcePath);
        $baseName = $pathInfo['dirname'] . '/' . $pathInfo['filename'];
        $extension = $pathInfo['extension'];

        $suffixes = ['thumb', 'medium', 'large'];

        foreach ($suffixes as $suffix) {
            $resizedPath = $baseName . '_' . $suffix . '.' . $extension;
            if (file_exists($resizedPath)) {
                unlink($resizedPath);
            }
        }
    }
}
