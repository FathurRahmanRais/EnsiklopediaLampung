@extends('layouts.app')

@section('title', 'Ensiklopedia Buku Lampung — Katalog & Pustaka Literasi')

@section('content')
    <!-- Lampung Hero Cultural Banner -->
    <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-top: 4px solid #f59e0b; border-radius: 12px; padding: 20px 24px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
        <div style="display: flex; flex-direction: column; gap: 6px; flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 11px; font-weight: 800; color: #b45309; letter-spacing: 1px; text-transform: uppercase; background-color: #fffbeb; padding: 3px 10px; border-radius: 4px; border: 1px solid #fde68a;">
                    KHAZANAH SANG BUMI RUWA JURAI
                </span>
            </div>
            <h2 style="font-size: 20px; font-weight: 800; color: #0f172a; margin: 0; font-family: 'Merriweather', Georgia, serif;">
                Pustaka Sejarah, Kebudayaan & Literatur Lampung
            </h2>
            <p style="font-size: 12.5px; color: #475569; margin: 0; font-style: italic;">
                "Piil Pesenggiri &bull; Nemui Nyimah &bull; Nengah Nyappur &bull; Sakai Sambayan"
            </p>
        </div>

        <div style="background-color: #fffbeb; border: 1px solid #fde68a; padding: 10px 14px; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <svg width="48" height="40" viewBox="0 0 100 80" fill="none">
                <path d="M 5,65 Q 10,40 20,35 Q 25,50 30,30 Q 38,45 42,20 Q 46,40 50,10 Q 54,40 58,20 Q 62,45 70,30 Q 75,50 80,35 Q 90,40 95,65 Q 50,75 5,65 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
                <circle cx="50" cy="30" r="4" fill="#dc2626"/>
            </svg>
        </div>
    </div>

    @if(session('success'))
        <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; padding: 12px 16px; border-radius: 8px; margin-bottom: 16px; font-size: 13px; font-weight: 600;">
            ✓ {{ session('success') }}
        </div>
    @endif

    <!-- Search & Category Filters -->
    <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 14px;">
        <form action="{{ route('home') }}" method="GET" style="display: flex; gap: 12px; width: 100%;">
            <input type="hidden" name="category" value="{{ $selectedCategory }}">
            <div style="position: relative; flex: 1;">
                <ion-icon name="search-outline" style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #d97706; font-size: 20px;"></ion-icon>
                <input 
                    type="text" 
                    name="q" 
                    value="{{ $searchQuery }}" 
                    placeholder="Cari buku Lampung, Radin Intan, Krakatau..." 
                    style="width: 100%; padding: 12px 14px 12px 44px; border-radius: 10px; border: 1px solid #cbd5e1; background-color: #ffffff; color: #0f172a; font-size: 13.5px; outline: none; box-shadow: 0 2px 8px rgba(0,0,0,0.03); transition: all 0.2s ease;"
                >
            </div>
            <button type="submit" style="padding: 12px 20px; border-radius: 10px; border: none; background-color: #1d4ed8; color: #ffffff; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.2s ease;">
                Cari Buku
            </button>
        </form>

        <!-- Category Filter Pills -->
        <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px;">
            @foreach($categories as $cat)
                <a 
                    href="{{ route('home', ['category' => $cat, 'q' => $searchQuery]) }}" 
                    class="category-pill {{ $selectedCategory === $cat ? 'active' : 'inactive' }}"
                >
                    {{ $cat }}
                </a>
            @endforeach
        </div>
    </div>

    <!-- Books List -->
    <div>
        @forelse($books as $book)
            <div class="book-card">
                <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 8px;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                            <span style="font-size: 11px; color: #b45309; font-weight: 800; text-transform: uppercase;">
                                LITERATUR LAMPUNG
                            </span>
                            <span style="font-size: 10.5px; color: #dc2626; font-weight: 700; background-color: #fef2f2; padding: 1px 6px; border-radius: 4px; border: 1px solid #fecaca;">
                                📄 Berkas PDF
                            </span>
                        </div>
                        <a href="{{ route('books.show', ['slug' => $book->slug]) }}" class="book-title">
                            {{ $book->nama }}
                        </a>
                    </div>
                    <span style="font-size: 11.5px; color: #92400e; background-color: #fffbeb; padding: 4px 10px; border-radius: 8px; border: 1px solid #fde68a; font-weight: 700; white-space: nowrap;">
                        {{ $book->periode }}
                    </span>
                </div>

                <div style="font-size: 12.5px; color: #047857; font-weight: 600; margin-bottom: 8px;">
                    Penulis: <span style="color: #334155;">{{ $book->penemu }}</span> &bull; Penerbit: <span style="color: #1d4ed8;">{{ $book->lokasi_fosil }} ({{ $book->hidup }})</span>
                </div>

                <p style="font-size: 13.5px; color: #475569; line-height: 1.65; margin-bottom: 12px;">
                    <strong style="color: #0f172a;">Ringkasan Buku: </strong>{{ $book->deskripsi }}
                </p>

                <!-- PDF Action Bar -->
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-top: 10px; border-top: 1px solid #f1f5f9;">
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <a 
                            href="{{ route('books.downloadPdf', ['id' => $book->id]) }}" 
                            style="padding: 7px 14px; border-radius: 6px; background-color: #dc2626; color: #ffffff; font-size: 12px; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(220, 38, 38, 0.2);"
                        >
                            <ion-icon name="download-outline"></ion-icon>
                            Unduh Naskah PDF
                        </a>

                        <button 
                            onclick="document.getElementById('upload-pdf-form-{{ $book->id }}').style.display = 'flex'"
                            style="padding: 7px 14px; border-radius: 6px; background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;"
                        >
                            <ion-icon name="cloud-upload-outline"></ion-icon>
                            Upload PDF Baru
                        </button>
                    </div>

                    <a 
                        href="{{ route('books.show', ['slug' => $book->slug]) }}" 
                        style="padding: 8px 16px; border-radius: 8px; background-color: #1d4ed8; color: #ffffff; font-size: 12.5px; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 6px;"
                    >
                        <ion-icon name="document-text-outline"></ion-icon>
                        BACA BUKU LENGKAP
                    </a>
                </div>

                <!-- Hidden PDF Upload Form -->
                <form 
                    id="upload-pdf-form-{{ $book->id }}" 
                    action="{{ route('books.uploadPdf', ['id' => $book->id]) }}" 
                    method="POST" 
                    enctype="multipart/form-data" 
                    style="display: none; margin-top: 10px; background-color: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #cbd5e1; gap: 10px; flex-direction: column;"
                >
                    @csrf
                    <strong style="font-size: 12px; color: #0f172a;">Upload File PDF Baru untuk: {{ $book->nama }}</strong>
                    <input type="file" name="pdf_file" accept="application/pdf" required style="font-size: 12px; background: #fff; padding: 6px; border-radius: 6px; border: 1px solid #cbd5e1;">
                    <div style="display: flex; gap: 8px;">
                        <button type="submit" style="padding: 6px 12px; background-color: #047857; color: #fff; border: none; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                            Simpan PDF
                        </button>
                        <button type="button" onclick="document.getElementById('upload-pdf-form-{{ $book->id }}').style.display = 'none'" style="padding: 6px 12px; background: #cbd5e1; color: #334155; border: none; border-radius: 6px; font-size: 12px; cursor: pointer;">
                            Batal
                        </button>
                    </div>
                </form>
            </div>
        @empty
            <div style="text-align: center; padding: 50px 20px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
                <ion-icon name="book-outline" style="font-size: 54px; color: #cbd5e1; margin-bottom: 12px;"></ion-icon>
                <p style="font-size: 15px; font-weight: 600; color: #334155;">Tidak ada buku Lampung yang sesuai dengan pencarian Anda.</p>
                <a href="{{ route('home') }}" style="display: inline-block; margin-top: 14px; padding: 8px 18px; border-radius: 8px; background-color: #1d4ed8; color: #ffffff; font-size: 13px; font-weight: 600; text-decoration: none;">
                    Reset Pencarian
                </a>
            </div>
        @endforelse
    </div>

    <!-- Laravel Pagination Links -->
    @if(method_exists($books, 'links'))
        <div style="margin-top: 24px; display: flex; justify-content: center;">
            {{ $books->links() }}
        </div>
    @endif
@endsection
