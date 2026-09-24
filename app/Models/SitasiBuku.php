<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SitasiBuku extends Model
{
    use HasFactory;

    protected $table = 'sitasi_buku';

    protected $fillable = [
        'buku_id',
        'format_apa',
        'format_mla',
        'format_bibtex',
    ];

    /**
     * Relasi ke Buku Lampung (Belongs-to)
     */
    public function buku()
    {
        return $this->belongsTo(BukuLampung::class, 'buku_id');
    }
}
