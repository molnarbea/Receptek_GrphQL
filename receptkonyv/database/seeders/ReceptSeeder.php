<?php

namespace Database\Seeders;

use App\Models\Recept;
use Illuminate\Database\Seeder;

class ReceptSeeder extends Seeder
{
    public function run(): void
    {
        Recept::create([
            'nev' => 'Rántott hús',
            'kat_id' => 1,
            'kep_eleresi_ut' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPLlHC_pQwHGUG54NrMcO03WZ_Ibdq81a80R_mwDE4xQ&s=10',
            'leiras' => 'A húst bepanírozzuk és olajban kisütjük.'
        ]);

        Recept::create([
            'nev' => 'Gulyásleves',
            'kat_id' => 2,
            'kep_eleresi_ut' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdg7PMCS2MjJ-Mmr6ewclZcHW642rr_CXvD4mCoJwyKg&s=10',
            'leiras' => 'Hagyományos magyar gulyásleves.'
        ]);

        Recept::create([
            'nev' => 'Palacsinta',
            'kat_id' => 3,
            'kep_eleresi_ut' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIGdqZqSWJzD45ug4XzhqkvJXmosvpcODLXbH7POLhug&s=10',
            'leiras' => 'A hozzávalókból tésztát készítünk és kisütjük.'
        ]);

        Recept::create([
            'nev' => 'Görög saláta',
            'kat_id' => 4,
            'kep_eleresi_ut' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmmhfMLgGSOXL5DJovdVWLam90XS7k52JRmZvIXEf5Fw&s=10',
            'leiras' => 'Zöldségekből és feta sajtból készül.'
        ]);
    }
}
