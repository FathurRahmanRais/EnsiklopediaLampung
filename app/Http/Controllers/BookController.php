<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BookController extends Controller
{
    /**
     * Display catalog list of Lampung Books with search and category filters
     */
    public function index(Request $request)
    {
        $searchQuery = $request->input('q', '');
        $selectedCategory = $request->input('category', 'Semua');

        $categories = [
            'Semua',
            'Sejarah & Perjuangan',
            'Bahasa & Sastra Daerah',
            'Folklor & Tradisi Lisan',
            'Antropologi & Adat Istiadat',
            'Sains & Geografi'
        ];

        // Fetch filtered books or fallback to JSON dataset if DB is empty
        $booksQuery = Book::search($searchQuery)->category($selectedCategory);
        $books = $booksQuery->paginate(4)->withQueryString();

        if ($books->isEmpty() && empty($searchQuery) && $selectedCategory === 'Semua') {
            // Seed / Fallback from JSON dataset if DB table is empty
            $jsonPath = public_path('API/books.json');
            if (file_exists($jsonPath)) {
                $jsonData = json_decode(file_get_contents($jsonPath), true);
                if (isset($jsonData['dinosaurs'])) {
                    foreach ($jsonData['dinosaurs'] as $item) {
                        Book::updateOrCreate(
                            ['nama' => $item['nama']],
                            [
                                'slug' => Str::slug($item['nama']),
                                'periode' => $item['periode'] ?? 'Umum',
                                'penemu' => $item['penemu'] ?? 'Anonim',
                                'lokasi_fosil' => $item['lokasi_fosil'] ?? 'Perpustakaan Lampung',
                                'hidup' => $item['hidup'] ?? '2024',
                                'panjang' => $item['panjang'] ?? '200 Halaman',
                                'tinggi' => $item['tinggi'] ?? 'Bahasa Indonesia',
                                'berat' => $item['berat'] ?? 'ISBN 978-602-000',
                                'fosil_ditemukan_di' => $item['fosil_ditemukan_di'] ?? 'Lampung',
                                'deskripsi' => $item['deskripsi'] ?? '',
                                'ciri_khusus' => $item['ciri_khusus'] ?? [],
                                'article' => $item['article'] ?? '',
                            ]
                        );
                    }
                    $books = Book::search($searchQuery)->category($selectedCategory)->paginate(4)->withQueryString();
                }
            }
        }

        return view('books.index', compact('books', 'categories', 'selectedCategory', 'searchQuery'));
    }

    /**
     * Display detailed article of a Lampung Book
     */
    public function show($slug)
    {
        // Try finding by exact slug or formatted species name
        $book = Book::where('slug', $slug)->first();

        if (!$book) {
            // Search by normalized name (without spaces)
            $allBooks = Book::all();
            $book = $allBooks->first(function ($b) use ($slug) {
                return Str::slug($b->nama) === $slug || 
                       strtolower(str_replace(' ', '', $b->nama)) === strtolower($slug);
            });
        }

        if (!$book) {
            abort(404, 'Buku Lampung tidak ditemukan.');
        }

        return view('books.show', compact('book'));
    }

    /**
     * Redirect to a random book detail page
     */
    public function random()
    {
        $book = Book::inRandomOrder()->first();

        if (!$book) {
            return redirect()->route('books.index');
        }

        return redirect()->route('books.show', ['slug' => $book->slug]);
    }

    /**
     * Handle PDF Upload for a Book
     */
    public function uploadPdf(Request $request, $id)
    {
        $request->validate([
            'pdf_file' => 'required|mimes:pdf|max:10240', // Max 10MB
        ]);

        $book = Book::findOrFail($id);

        if ($request->hasFile('pdf_file')) {
            $file = $request->file('pdf_file');
            $fileName = time() . '_' . Str::slug($book->nama) . '.pdf';
            $file->move(public_path('pdf'), $fileName);

            return back()->with('success', 'Berkas PDF untuk "' . $book->nama . '" berhasil diunggah!');
        }

        return back()->with('error', 'Gagal mengunggah berkas PDF.');
    }

    /**
     * Handle PDF Download for a Book
     */
    public function downloadPdf($id)
    {
        $book = Book::find($id);
        $title = $book ? strtolower($book->nama) : '';

        if (str_contains($title, 'radin intan')) {
            $pdfFileName = 'radin_intan_ii.pdf';
        } elseif (str_contains($title, 'aksara') || str_contains($title, 'kaganga')) {
            $pdfFileName = 'aksara_lampung_kaganga.pdf';
        } elseif (str_contains($title, 'cerita rakyat') || str_contains($title, 'legenda')) {
            $pdfFileName = 'cerita_rakyat_lampung.pdf';
        } elseif (str_contains($title, 'adat') || str_contains($title, 'saibatin')) {
            $pdfFileName = 'adat_kebudayaan_lampung.pdf';
        } elseif (str_contains($title, 'krakatau') || str_contains($title, 'geologi')) {
            $pdfFileName = 'krakatau_geologi_lampung.pdf';
        } else {
            $pdfFileName = 'radin_intan_ii.pdf';
        }

        $pdfPath = public_path('pdf/' . $pdfFileName);
        $downloadName = ($book ? $book->nama : 'Naskah_Buku_Lampung') . '.pdf';

        return response()->download($pdfPath, $downloadName, [
            'Content-Type' => 'application/pdf',
        ]);
    }
}
