<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Penulis extends Model
{
    use HasFactory;

    protected $table = 'penulis';

    protected $fillable = [
        'nama_penulis',
        'gelar',
        'institusi',
        'biografi',
        'foto_penulis',
    ];

    /**
     * Relasi ke Buku Lampung (One-to-Many)
     */
    public function buku()
    {
        return $this->hasMany(BukuLampung::class, 'penulis_id');
    }
}
