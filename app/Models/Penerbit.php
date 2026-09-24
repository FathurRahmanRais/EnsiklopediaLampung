<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Penerbit extends Model
{
    use HasFactory;

    protected $table = 'penerbit';

    protected $fillable = [
        'nama_penerbit',
        'kota',
        'website',
    ];

    /**
     * Relasi ke Buku Lampung (One-to-Many)
     */
    public function buku()
    {
        return $this->hasMany(BukuLampung::class, 'penerbit_id');
    }
}
