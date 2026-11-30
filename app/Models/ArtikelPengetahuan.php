<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ArtikelPengetahuan extends Model
{
    use HasFactory;

    protected $table = 'artikel_pengetahuan';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'judul',
        'judul_buku',
        'slug',
        'kategori',
        'wilayah',
        'wilayah_lampung',
        'penulis',
        'tanggal',
        'status',
        'gambar',
        'gambar_sampul',
        'ringkasan',
        'abstrak',
        'konten',
        'isi_naskah',
        'referensi',
        'poin_keunggulan',
        'jumlah_dibaca',
        'is_bestseller',
    ];

    protected $casts = [
        'poin_keunggulan' => 'array',
        'is_bestseller' => 'boolean',
    ];
}
