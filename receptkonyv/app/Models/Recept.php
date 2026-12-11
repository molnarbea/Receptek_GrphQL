<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recept extends Model
{
    protected $table = 'receptek';
    protected $fillable = ['nev','kat_id','kep_eleresi_ut','leiras','datum'];
    protected $casts = ['datum' => 'date:Y-m-d'];

    public function kategoria(){
        return $this->belongsTo(Kategoria::class, 'kat_id');
    }
}
