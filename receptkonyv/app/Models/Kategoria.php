<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kategoria extends Model
{
    protected $table = 'kategoriak';
    protected $fillable = ['nev'];

    public function receptek(){
        return $this->hasMany(Recept::class, 'kat_id');
    }
}
