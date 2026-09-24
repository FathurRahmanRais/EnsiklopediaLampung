<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations for Ensiklopedia Buku Lampung database schema
     */
    public function up(): void
    {
        // 1. Tabel Kategori Buku
        Schema::create('kategori_buku', function (Blueprint $table) {
            $table->id();
            $table->string('nama_kategori');
            $table->string('slug')->unique();
            $table->text('deskripsi')->nullable();
            $table->string('warna_label')->default('#1d4ed8');
            $table->timestamps();
        });

        // 2. Tabel Penulis / Peneliti Buku
        Schema::create('penulis', function (Blueprint $table) {
            $table->id();
            $table->string('nama_penulis');
            $table->string('gelar')->nullable();
            $table->string('institusi')->nullable();
            $table->text('biografi')->nullable();
            $table->string('foto_penulis')->nullable();
            $table->timestamps();
        });

        // 3. Tabel Penerbit Buku
        Schema::create('penerbit', function (Blueprint $table) {
            $table->id();
            $table->string('nama_penerbit');
            $table->string('kota')->default('Bandar Lampung');
            $table->string('website')->nullable();
            $table->timestamps();
        });

        // 4. Tabel utama Buku Lampung
        Schema::create('buku_lampung', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kategori_id')->nullable()->constrained('kategori_buku')->nullOnDelete();
            $table->foreignId('penulis_id')->nullable()->constrained('penulis')->nullOnDelete();
            $table->foreignId('penerbit_id')->nullable()->constrained('penerbit')->nullOnDelete();
            $table->string('judul_buku');
            $table->string('slug')->unique();
            $table->integer('tahun_terbit')->default(2024);
            $table->string('isbn')->nullable();
            $table->string('jumlah_halaman')->default('200 Halaman');
            $table->string('bahasa_naskah')->default('Bahasa Indonesia & Aksara Lampung');
            $table->string('wilayah_lampung')->default('Provinsi Lampung');
            $table->string('aksara_lampung')->default('ꤰꤱꤲꤳ (KaGaNga)');
            $table->text('abstrak')->nullable();
            $table->longText('isi_naskah')->nullable();
            $table->json('poin_keunggulan')->nullable();
            $table->string('gambar_sampul')->nullable();
            $table->unsignedBigInteger('jumlah_dibaca')->default(0);
            $table->boolean('is_bestseller')->default(false);
            $table->timestamps();
        });

        // 5. Tabel Sitasi Akademis
        Schema::create('sitasi_buku', function (Blueprint $table) {
            $table->id();
            $table->foreignId('buku_id')->constrained('buku_lampung')->onDelete('cascade');
            $table->text('format_apa');
            $table->text('format_mla');
            $table->text('format_bibtex');
            $table->timestamps();
        });

        // 6. Tabel Ulasan & Feedback Pembaca
        Schema::create('ulasan_buku', function (Blueprint $table) {
            $table->id();
            $table->foreignId('buku_id')->constrained('buku_lampung')->onDelete('cascade');
            $table->string('nama_pengulas');
            $table->tinyInteger('rating')->default(5);
            $table->text('komentar');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ulasan_buku');
        Schema::dropIfExists('sitasi_buku');
        Schema::dropIfExists('buku_lampung');
        Schema::dropIfExists('penerbit');
        Schema::dropIfExists('penulis');
        Schema::dropIfExists('kategori_buku');
    }
};
