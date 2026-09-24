<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UlasanBuku extends Model
{
    use HasFactory;

    protected $table = 'ulasan_buku';

    protected $fillable = [
        'buku_id',
        'nama_pengulas',
        'rating',
        'komentar',
    ];

    /**
     * Relasi ke Buku Lampung (Belongs-to)
     */
    public function buku()
    {
        return $this->belongsTo(BukuLampung::class, 'buku_id');
    }
}
