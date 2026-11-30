<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BukuLampung extends Model
{
    use HasFactory;

    protected $table = 'artikel_pengetahuan';

    protected $fillable = [
        'kategori_id',
        'penulis_id',
        'penerbit_id',
        'judul_buku',
        'slug',
        'tahun_terbit',
        'isbn',
        'jumlah_halaman',
        'bahasa_naskah',
        'wilayah_lampung',
        'aksara_lampung',
        'abstrak',
        'isi_naskah',
        'poin_keunggulan',
        'gambar_sampul',
        'jumlah_dibaca',
        'is_bestseller',
    ];

    protected $casts = [
        'poin_keunggulan' => 'array',
        'is_bestseller' => 'boolean',
    ];

    /**
     * Relasi ke Kategori Buku (Many-to-One)
     */
    public function kategori()
    {
        return $this->belongsTo(KategoriBuku::class, 'kategori_id');
    }

    /**
     * Relasi ke Penulis (Many-to-One)
     */
    public function penulis()
    {
        return $this->belongsTo(Penulis::class, 'penulis_id');
    }

    /**
     * Relasi ke Penerbit (Many-to-One)
     */
    public function penerbit()
    {
        return $this->belongsTo(Penerbit::class, 'penerbit_id');
    }

    /**
     * Relasi ke Sitasi Akademis (One-to-One)
     */
    public function sitasi()
    {
        return $this->hasOne(SitasiBuku::class, 'buku_id');
    }

    /**
     * Relasi ke Ulasan Pembaca (One-to-Many)
     */
    public function ulasan()
    {
        return $this->hasMany(UlasanBuku::class, 'buku_id');
    }
}
