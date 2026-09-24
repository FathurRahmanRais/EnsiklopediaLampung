<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;

/*
|--------------------------------------------------------------------------
| Web Routes - Ensiklopedia Lampung
|--------------------------------------------------------------------------
*/

Route::get('/', [BookController::class, 'index'])->name('home');
Route::get('/ensiklopedia-lampung', [BookController::class, 'index']);
Route::get('/ensiklopedia-lampung/pages/{page?}', [BookController::class, 'index'])->name('books.index');
Route::get('/ensiklopedia-lampung/details/{slug}', [BookController::class, 'show'])->name('books.show');

// Legacy & Alias Routes
Route::get('/home/dinosaurus/pages/{page?}', [BookController::class, 'index']);
Route::get('/home/dinosaurus/details/{slug}', [BookController::class, 'show']);
Route::get('/buku', [BookController::class, 'index']);
Route::get('/buku/acak', [BookController::class, 'random'])->name('books.random');
Route::get('/buku/{slug}', [BookController::class, 'show']);

// PDF Upload & Download Routes
Route::post('/buku/{id}/upload-pdf', [BookController::class, 'uploadPdf'])->name('books.uploadPdf');
Route::get('/buku/{id}/download-pdf', [BookController::class, 'downloadPdf'])->name('books.downloadPdf');
