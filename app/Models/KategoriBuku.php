<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KategoriBuku extends Model
{
    use HasFactory;

    protected $table = 'kategori_buku';

    protected $fillable = [
        'nama_kategori',
        'slug',
        'deskripsi',
        'warna_label',
    ];

    /**
     * Relasi ke Buku Lampung (One-to-Many)
     */
    public function buku()
    {
        return $this->hasMany(BukuLampung::class, 'kategori_id');
    }
}
