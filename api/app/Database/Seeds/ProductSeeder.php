<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run()
    {
        // Disable foreign key checks to allow clearing tables
        $this->db->query('SET FOREIGN_KEY_CHECKS = 0;');

        // Clear existing tables
        $this->db->table('product_images')->truncate();
        $this->db->table('nutritional_info')->truncate();
        $this->db->table('products')->truncate();

        // Re-enable foreign key checks
        $this->db->query('SET FOREIGN_KEY_CHECKS = 1;');

        $products = [
            [
                'name' => 'Poha Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add premix to 100ml boiled water, leave for 5 mins. Yield: 380g.',
                'full_description' => 'A delicious and healthy instant Poha premix made with flaked rice and essential nutrients. Perfect for a quick breakfast.',
                'ingredients' => 'Flaked rice, Soy flour, Peanuts, Green chillies, Curry leaves',
                'directions' => json_encode(['Add 100g premix to 100ml boiled water', 'Cover and leave for 5 minutes', 'Stir well and serve hot']),
                'usp' => json_encode(['High Protein', 'No Preservatives', 'Ready in 5 mins']),
                'reconstitution_ratio' => '1:1 (Premix:Water)',
                'allergen_advice' => 'Contains Peanuts and Soy',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '392 kcal',
                    'protein' => '18.8g',
                    'carbohydrate' => '54.5g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '11g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '787.8mg'
                ]
            ],
            [
                'name' => 'Rasam Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add 100g premix to 1100ml water and boil. Yield: 1100ml.',
                'full_description' => 'A traditional South Indian Rasam premix with a perfect blend of tamarind, jaggery, and spices.',
                'ingredients' => 'Tamarind, Jaggery, Black Pepper, Red chillies, Tur dal',
                'directions' => json_encode(['Add 100g premix to 1100ml water', 'Boil for 3-5 minutes', 'Serve hot as soup or with rice']),
                'usp' => json_encode(['Authentic Taste', 'Rich in Spices', 'Quick Preparation']),
                'reconstitution_ratio' => '1:11 (Premix:Water)',
                'allergen_advice' => 'None',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '434 kcal',
                    'protein' => '14.47g',
                    'carbohydrate' => '49.3g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '20g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '5416.45mg'
                ]
            ],
            [
                'name' => 'Sambar Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add 100g premix to 1000ml water and boil. Yield: 1000ml.',
                'full_description' => 'Authentic Sambar premix enriched with soy flour and traditional dals.',
                'ingredients' => 'Soy flour, Tamarind, Tur dal, Chana dal, Curry leaves',
                'directions' => json_encode(['Add 100g premix to 1000ml water', 'Boil and simmer for 5-7 minutes', 'Serve with Idly, Dosa or Rice']),
                'usp' => json_encode(['High Protein', 'Rich in Fiber', 'No Sugars']),
                'reconstitution_ratio' => '1:10 (Premix:Water)',
                'allergen_advice' => 'Contains Soy and Legumes',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '434 kcal',
                    'protein' => '14.47g',
                    'carbohydrate' => '49.3g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '20g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '5416.45mg'
                ]
            ],
            [
                'name' => 'Khichdi Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add premix to 400ml water, cook for 7 mins. Yield: 400ml.',
                'full_description' => 'Comforting Khichdi premix with a blend of rice, moong dal, and dehydrated vegetables.',
                'ingredients' => 'Moong dal, Rice, Potato, Peas, Carrot, Onion',
                'directions' => json_encode(['Add 100g premix to 400ml water', 'Cook for 7 minutes in a pressure cooker or pot', 'Serve hot with ghee']),
                'usp' => json_encode(['Balanced Meal', 'No Preservatives', 'Nutrient Rich']),
                'reconstitution_ratio' => '1:4 (Premix:Water)',
                'allergen_advice' => 'None',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '392 kcal',
                    'protein' => '18.8g',
                    'carbohydrate' => '54.5g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '11g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '787.8mg'
                ]
            ],
            [
                'name' => 'Choley Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add 100g premix to 400ml water and cook. Yield: 400ml.',
                'full_description' => 'Flavorful Choley premix made with quality chickpeas and aromatic spices.',
                'ingredients' => 'Chana, Soy Protein Isolate, Tomato, Chole Masala',
                'directions' => json_encode(['Add 100g premix to 400ml water', 'Cook for 10-15 minutes or until chickpeas are soft', 'Serve with Bhature or Rice']),
                'usp' => json_encode(['High Protein', 'Authentic Masala', 'Zero Added Sugar']),
                'reconstitution_ratio' => '1:4 (Premix:Water)',
                'allergen_advice' => 'Contains Soy',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '392 kcal',
                    'protein' => '18.8g',
                    'carbohydrate' => '54.5g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '11g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '787.8mg'
                ]
            ],
            [
                'name' => 'Rava Idly Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add to 220ml water, steam for 10-12 mins.',
                'full_description' => 'Soft and fluffy Rava Idly premix with cashews and a hint of green chili.',
                'ingredients' => 'Semolina, Soy flour, Cashew nuts, Green Chilli',
                'directions' => json_encode(['Mix 100g premix with 220ml water', 'Rest for 5 minutes', 'Steam in idly molds for 10-12 minutes']),
                'usp' => json_encode(['Fluffy Texture', 'With Cashews', 'Traditional Recipe']),
                'reconstitution_ratio' => '1:2.2 (Premix:Water)',
                'allergen_advice' => 'Contains Wheat (Semolina), Soy and Cashews',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '407 kcal',
                    'protein' => '14.6g',
                    'carbohydrate' => '68.6g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '8.3g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '1051.3mg'
                ]
            ],
            [
                'name' => 'Dosa Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add to 150ml water, spread on hot pan.',
                'full_description' => 'Crispy Dosa premix made with a traditional blend of rice and black gram flour.',
                'ingredients' => 'Rice flour, Black gram, Wheat flour, Fenugreek',
                'directions' => json_encode(['Mix 100g premix with 150ml water', 'Whisk into a smooth batter', 'Spread on hot tawa and cook until crispy']),
                'usp' => json_encode(['Crispy Dosas', 'Traditional Fermentation Taste', 'Easy to Make']),
                'reconstitution_ratio' => '1:1.5 (Premix:Water)',
                'allergen_advice' => 'Contains Wheat',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '396 kcal',
                    'protein' => '13.7g',
                    'carbohydrate' => '70.9g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '6.4g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '1059.8mg'
                ]
            ],
            [
                'name' => 'Pongal Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add 100g premix to 500ml water and cook. Yield: 500ml.',
                'full_description' => 'Venn Pongal premix enriched with ghee and traditional spices for an authentic South Indian breakfast.',
                'ingredients' => 'Rice, Soy flour, Ghee, Green chillies, Tur dal',
                'directions' => json_encode(['Add 100g premix to 500ml water', 'Cook in a pressure cooker or pot until soft', 'Serve with chutney or sambar']),
                'usp' => json_encode(['Made with Ghee', 'Traditional Taste', 'No Preservatives']),
                'reconstitution_ratio' => '1:5 (Premix:Water)',
                'allergen_advice' => 'Contains Dairy (Ghee) and Soy',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '368 kcal',
                    'protein' => '17.7g',
                    'carbohydrate' => '54.4g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '8.8g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '1595.6mg'
                ]
            ],
            [
                'name' => 'Upma Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add 100g premix to 300ml water and cook. Yield: 300ml.',
                'full_description' => 'Classic Upma premix with semolina, cashews, and traditional tempering.',
                'ingredients' => 'Semolina, Soy flour, Urad dal, Cashew nuts',
                'directions' => json_encode(['Add 100g premix to 300ml boiling water', 'Stir well and cook for 3-5 minutes', 'Serve hot']),
                'usp' => json_encode(['Quick Breakfast', 'With Cashews', 'High Protein']),
                'reconstitution_ratio' => '1:3 (Premix:Water)',
                'allergen_advice' => 'Contains Wheat (Semolina), Soy and Cashews',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '392 kcal',
                    'protein' => '18.8g',
                    'carbohydrate' => '54.5g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '11g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '787.8mg'
                ]
            ],
            [
                'name' => 'Vada Premix',
                'category' => 'Instant Premix / Ready to Cook',
                'description' => 'Add to 150ml water, shape and deep fry.',
                'full_description' => 'High protein Vada premix for making crispy and soft Medu Vadas instantly.',
                'ingredients' => 'Urad dal, Soy flour, Rice flour, Asafoetida',
                'directions' => json_encode(['Mix 100g premix with 150ml water', 'Let it rest for 10 minutes', 'Shape into donuts and deep fry until golden brown']),
                'usp' => json_encode(['High Protein', 'Crispy Texture', 'No Fermentation Needed']),
                'reconstitution_ratio' => '1:1.5 (Premix:Water)',
                'allergen_advice' => 'Contains Soy',
                'price' => 0.00,
                'nutrition' => [
                    'energy' => '367 kcal',
                    'protein' => '25.53g',
                    'carbohydrate' => '53.9g',
                    'fiber' => '0g',
                    'sugar' => '0g',
                    'added_sugar' => '0g',
                    'fat' => '6.33g',
                    'saturated_fat' => '0g',
                    'cholesterol' => '0mg',
                    'iron' => '0mg',
                    'sodium' => '1515.45mg'
                ]
            ]
        ];

        foreach ($products as $pData) {
            $nutrition = $pData['nutrition'];
            unset($pData['nutrition']);

            $pData['created_at'] = date('Y-m-d H:i:s');
            $pData['updated_at'] = date('Y-m-d H:i:s');

            $this->db->table('products')->insert($pData);
            $productId = $this->db->insertID();

            $nutrition['product_id'] = $productId;
            $this->db->table('nutritional_info')->insert($nutrition);
        }
    }
}
