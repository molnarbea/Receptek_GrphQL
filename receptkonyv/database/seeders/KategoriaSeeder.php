<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class KategoriaSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('kategoriak')->insert([
            ['id' => 1, 'nev' => 'főétel'],
            ['id' => 2, 'nev' => 'leves'],
            ['id' => 3, 'nev' => 'édesség'],
            ['id' => 4, 'nev' => 'saláta'],
        ]);
    }
}
