<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\User::updateOrCreate(
            ['email' => 'zawchithlaing@gmail.com'],
            [
                'name' => 'Zaw Chit Hlaing',
                'password' => bcrypt('Z@wchit'),
                'email_verified_at' => now(),
            ]
        );
    }
}
