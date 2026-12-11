<?php

namespace App\Http\Controllers;

use App\Models\Recept;
use Illuminate\Http\Request;

class ReceptController extends Controller
{
    public function index(){
        return Recept::with('kategoria')->get();
    }

    public function szures($kat_id){
        return response()->json(
            Recept::with('kategoria')
                ->where('kat_id', $kat_id)
                ->get()
        );
    }

     public function store(Request $request){
        $adatok = $request->validate([
            'nev' => 'required|string|max:255',
            'kat_id' => 'required|exists:kategoriak,id',
            'kep_eleresi_ut' => 'required|string|max:255',
            'leiras' => 'required|string',
            'datum' => 'nullable|date'
        ]);

        if (empty($adatok['datum'])) {
            $adatok['datum'] = now()->toDateString();
        }

        $recept = Recept::create($adatok);

        return response()->json(
            $recept->load('kategoria'),
            201
        );
    }

    public function destroy($id){
        $recept = Recept::findOrFail($id);

        $recept->delete();

        return response()->json([
            'message' => 'Recept sikeresen törölve!'
        ]);
    }
}
