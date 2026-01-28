<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;
use App\Models\UserModel;

class UpdateAdminPassword extends Seeder
{
    public function run()
    {
        $email = 'admin@startrading.com';
        $password = 'admin123';
        
        $userModel = new UserModel();
        $user = $userModel->findByEmail($email);
        
        if ($user) {
            $data = [
                'id' => $user['id'],
                'password' => $password
            ];
            
            // Model's beforeUpdate callback will hash the password
            $userModel->save($data);
            
            // Verify
            $updatedUser = $userModel->find($user['id']);
            if (password_verify($password, $updatedUser['password'])) {
                echo "SUCCESS: Password for $email reset to $password\n";
            } else {
                echo "ERROR: Password update failed validation\n";
            }
        } else {
            echo "ERROR: User $email not found\n";
        }
    }
}
