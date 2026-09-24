<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama',
        'slug',
        'periode',
        'penemu',
        'lokasi_fosil',
        'hidup',
        'panjang',
        'tinggi',
        'berat',
        'fosil_ditemukan_di',
        'deskripsi',
        'ciri_khusus',
        'article',
    ];

    protected $casts = [
        'ciri_khusus' => 'array',
    ];

    /**
     * Auto generate slug on creation
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($book) {
            if (empty($book->slug)) {
                $book->slug = Str::slug($book->nama);
            }
        });
    }

    /**
     * Scope for searching books
     */
    public function scopeSearch($query, $search)
    {
        if ($search) {
            return $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                  ->orWhere('penemu', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%")
                  ->orWhere('fosil_ditemukan_di', 'like', "%{$search}%");
            });
        }
        return $query;
    }

    /**
     * Scope for filtering by category
     */
    public function scopeCategory($query, $category)
    {
        if ($category && $category !== 'Semua') {
            return $query->where('periode', 'like', "%{$category}%");
        }
        return $query;
    }

    /**
     * Format APA Citation
     */
    public function getApaCitationAttribute()
    {
        return "{$this->penemu}. ({$this->hidup}). {$this->nama}. {$this->lokasi_fosil}. ISBN: {$this->berat}.";
    }

    /**
     * Format MLA Citation
     */
    public function getMlaCitationAttribute()
    {
        return "{$this->penemu}. \"{$this->nama}.\" {$this->lokasi_fosil}, {$this->hidup}. {$this->panjang}.";
    }
}
